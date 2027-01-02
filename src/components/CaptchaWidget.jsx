"use client";

import TurnstileWidget from "./TurnstileWidget";

const CAPTCHA_PROVIDER = (
  process.env.NEXT_PUBLIC_CAPTCHA_PROVIDER || "turnstile"
).trim().toLowerCase();

const CAPTCHA_PROVIDERS = {
  turnstile: TurnstileWidget,
};

export default function CaptchaWidget(props) {
  const Provider = CAPTCHA_PROVIDERS[CAPTCHA_PROVIDER];

  if (!Provider) {
    return (
      <p className="form-verification-message" role="alert">
        Secure verification is currently unavailable.
        Please try again later.
      </p>
    );
  }

  return <Provider {...props} />;
}