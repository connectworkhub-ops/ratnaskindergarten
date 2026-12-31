import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8 * 1024;

function jsonError(message, status) {
  return NextResponse.json(
    { ok: false, error: message },
    { status, headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  const allowedOrigins = (process.env.ENQUIRY_ALLOWED_ORIGINS || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  if (!origin || !allowedOrigins.includes(origin)) {
    return jsonError("This request origin is not allowed.", 403);
  }

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return jsonError("Cross-site form submissions are not accepted.", 403);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonError("A JSON request body is required.", 415);
  }

  const contentLengthHeader = request.headers.get("content-length");
  const declaredLength = contentLengthHeader ? Number(contentLengthHeader) : 0;
  if (!Number.isFinite(declaredLength) || declaredLength < 0 || declaredLength > MAX_BODY_BYTES) {
    return jsonError("The enquiry is too large.", 413);
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError("The enquiry could not be read.", 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonError("The enquiry is too large.", 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonError("The enquiry format is invalid.", 400);
  }

  const functionUrl = process.env.SUPABASE_FUNCTION_URL;
  const proxySecret = process.env.ENQUIRY_PROXY_SECRET;

  if (!functionUrl || !proxySecret) {
    return jsonError("Enquiry submission is not configured yet.", 503);
  }

  try {
    const upstream = await fetch(functionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-enquiry-proxy-secret": proxySecret,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (upstream.ok) {
      return NextResponse.json(
        { ok: true },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (upstream.status === 429) {
      return jsonError("Too many attempts. Please wait a little and try again.", 429);
    }

    if (upstream.status === 503 || upstream.status >= 500) {
      return jsonError("The enquiry service is temporarily unavailable. Please try again later.", 503);
    }

    return jsonError("We could not verify or accept this enquiry. Please try again.", 400);
  } catch {
    return jsonError("The enquiry service is temporarily unavailable. Please try again later.", 503);
  }
}
