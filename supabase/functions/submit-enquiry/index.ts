const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_BODY_BYTES = 8 * 1024;
const PROGRAMMES = new Set(["Playgroup", "Nursery", "Junior KG", "Senior KG"]);
const AGES = new Set(["2–3 years", "3–4 years", "4–5 years", "5–6 years"]);

function json(data: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function constantTimeEqual(left: string, right: string) {
  if (!left || !right || left.length !== right.length) return false;
  let mismatch = 0;
  for (let index = 0; index < left.length; index += 1) {
    mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return mismatch === 0;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";

  return value
    .normalize("NFKC")
    // deno-lint-ignore no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function getDatabaseCredentials() {
  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (secretKeysRaw) {
    try {
      const secretKeys = JSON.parse(secretKeysRaw);
      if (secretKeys && typeof secretKeys.default === "string") {
        return { key: secretKeys.default, modern: true };
      }
    } catch {
      // Fall through to the legacy service-role key if configured.
    }
  }
  const legacyKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  return legacyKey ? { key: legacyKey, modern: false } : null;
}

type CaptchaVerificationResult = {
  ok: boolean;
  configurationError: boolean;
  serviceError: boolean;
};

function getAllowedCaptchaHostnames() {
  return (Deno.env.get("CAPTCHA_ALLOWED_HOSTNAMES") || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

async function verifyTurnstile(
  token: string
): Promise<CaptchaVerificationResult> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY") || "";
  const hostnames = getAllowedCaptchaHostnames();

  if (!secret || hostnames.length === 0) {
    return {
      ok: false,
      configurationError: true,
      serviceError: false,
    };
  }

  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      secret,
      response: token,
    }).toString(),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    return {
      ok: false,
      configurationError: false,
      serviceError: true,
    };
  }

  const result = await response.json();

  const hostname =
    typeof result.hostname === "string"
      ? result.hostname.toLowerCase()
      : "";

  const valid =
    result.success === true &&
    result.action === "submit_enquiry" &&
    hostnames.includes(hostname);

  return {
    ok: valid,
    configurationError: false,
    serviceError: false,
  };
}

function verifyCaptcha(
  token: string
): Promise<CaptchaVerificationResult> {
  const provider = (
    Deno.env.get("CAPTCHA_PROVIDER") || "turnstile"
  ).trim().toLowerCase();

  switch (provider) {
    case "turnstile":
      return verifyTurnstile(token);

    default:
      return Promise.resolve({
        ok: false,
        configurationError: true,
        serviceError: false,
      });
  }
}

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405);
  }

  const expectedProxySecret = Deno.env.get("ENQUIRY_PROXY_SECRET") || "";
  const suppliedProxySecret = request.headers.get("x-enquiry-proxy-secret") || "";
  if (!constantTimeEqual(suppliedProxySecret, expectedProxySecret)) {
    return json({ ok: false, error: "Not authorized." }, 401);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, error: "A JSON request body is required." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request too large." }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request too large." }, 413);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  const body = parsedBody as Record<string, unknown>;

  const enquiryType = body.enquiryType;
  if (enquiryType !== "admission" && enquiryType !== "contact") {
    return json({ ok: false, error: "Invalid enquiry type." }, 400);
  }

  const parentName = cleanText(body.parentName, 100);
  const childName = cleanText(body.childName, 100);
  const phone = cleanText(body.phone, 30);
  const phoneDigits = phone.replace(/\D/g, "");
  const email = cleanText(body.email, 254).toLowerCase();
  const programme = cleanText(body.programme, 30);
  const childAge = cleanText(body.childAge, 20);
  const message = cleanText(body.message, 2000);
  const captchaToken = cleanText(body.captchaToken, 2048);

  if (parentName.length < 2 || !phone || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return json({ ok: false, error: "Please check the required contact details." }, 400);
  }
  if (!PROGRAMMES.has(programme)) {
    return json({ ok: false, error: "Please select a valid programme." }, 400);
  }
  if (enquiryType === "admission") {
    if (!childName || !AGES.has(childAge) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: "Please check the admission details." }, 400);
    }
  }
  if (enquiryType === "contact" && message.length < 3) {
    return json({ ok: false, error: "Please enter a message." }, 400);
  }
  if (!captchaToken) {
    return json(
      { ok: false, error: "Secure verification is required." },
      400
    );
  }

  let captcha;
  try {
    captcha = await verifyCaptcha(captchaToken);
  } catch {
    return json({ ok: false, error: "Secure verification is temporarily unavailable." }, 503);
  }
  if (captcha.configurationError || captcha.serviceError) {
    return json({ ok: false, error: "Secure verification is not available." }, 503);
  }
  if (!captcha.ok) {
    return json({ ok: false, error: "Secure verification failed. Please try again." }, 400);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const databaseCredentials = getDatabaseCredentials();
  if (!supabaseUrl || !databaseCredentials) {
    return json({ ok: false, error: "The enquiry database is not configured." }, 503);
  }

  const row = {
    enquiry_type: enquiryType,
    parent_name: parentName,
    child_name: childName || null,
    phone,
    email: email || null,
    programme,
    child_age: childAge || null,
    message: message || null,
  };

  try {
    const insertResponse = await fetch(new URL("/rest/v1/enquiries", supabaseUrl), {
      method: "POST",
      headers: {
        apikey: databaseCredentials.key,
        ...(databaseCredentials.modern ? {} : { authorization: `Bearer ${databaseCredentials.key}` }),
        "content-type": "application/json",
        prefer: "return=minimal",
      },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(10000),
    });

    if (!insertResponse.ok) {
      console.error("Enquiry insert failed with HTTP status:", insertResponse.status);
      return json({ ok: false, error: "The enquiry could not be saved." }, 502);
    }
  } catch {
    return json({ ok: false, error: "The enquiry database is temporarily unavailable." }, 503);
  }

  return json({ ok: true }, 200);
});
