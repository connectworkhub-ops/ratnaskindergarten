"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export default function TurnstileWidget({ onToken, resetKey = 0 }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [error, setError] = useState("");

  const handleReady = useCallback(() => setScriptReady(true), []);
  const handleScriptError = useCallback(() => {
    setError("Secure verification could not load. Please refresh the page and try again.");
    onToken("");
  }, [onToken]);

  useEffect(() => {
    if (!siteKey || !scriptReady || !containerRef.current || !window.turnstile) return;

    try {
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        action: "submit_enquiry",
        theme: "light",
        callback: (token) => {
          setError("");
          onToken(token);
        },
        "expired-callback": () => {
          onToken("");
          setError("Verification expired. Please complete it again.");

          if (widgetIdRef.current !== null && window.turnstile) {
            window.turnstile.reset(widgetIdRef.current);
          }
        },
        "error-callback": () => {
          onToken("");
          setError("Verification failed. Please try again.");
        },
      });
    } catch {
      setError("Secure verification could not start. Please refresh the page.");
      onToken("");
    }

    return () => {
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, scriptReady, onToken, resetKey]);

  if (!siteKey) {
    return (
      <p className="form-verification-message" role="status">
        Secure verification is not configured yet. Enquiry submission will be enabled after setup.
      </p>
    );
  }

  return (
    <div className="form-verification">
      <Script
        src={SCRIPT_URL}
        strategy="afterInteractive"
        onReady={handleReady}
        onError={handleScriptError}
      />
      <div ref={containerRef} />
      {error ? <p className="form-verification-message" role="alert">{error}</p> : null}
    </div>
  );
}
