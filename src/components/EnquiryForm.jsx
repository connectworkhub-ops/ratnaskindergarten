"use client";

import { useCallback, useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import CaptchaWidget from "./CaptchaWidget";

export default function EnquiryForm({ compact = false, contact = false }) {
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleCaptchaToken = useCallback((token) => {
    setCaptchaToken(token);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    if (!captchaToken) {
      setStatus({ type: "error", message: "Please complete the secure verification before submitting." });
      return;
    }

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.enquiryType = contact ? "contact" : "admission";
    payload.captchaToken = captchaToken;

    setSubmitting(true);
    setStatus({ type: "loading", message: "Sending your enquiry…" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.ok !== true) {
        throw new Error("Enquiry submission failed.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Thank you. Your enquiry has been submitted successfully. The school team will get in touch.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "We could not submit your enquiry. Please try again or contact the school by phone.",
      });
    } finally {
      setSubmitting(false);
      setCaptchaToken("");
      setCaptchaResetKey((value) => value + 1);
    }
  }

  return (
    <form
      className={`enquiry-form${compact ? " is-compact" : ""}`}
      onSubmit={handleSubmit}
    >
      <span className="form-kicker">{contact ? "SEND AN ENQUIRY" : "ADMISSIONS 2027–2028"}</span>
      <h3>{contact ? "How can we help?" : "Take the first step"}</h3>
      <p className="form-intro">
        {contact
          ? "Share your question and the school team can follow up with you."
          : "Tell us a little about your child and the programme you are interested in."}
      </p>

      <div className="form-grid">
        <label>
          Parent / Guardian Name
          <input name="parentName" type="text" autoComplete="name" maxLength={100} placeholder="Enter your name" required />
        </label>

        <label>
          Child Name
          <input
            name="childName"
            type="text"
            maxLength={100}
            placeholder="Enter child's name"
            required={!contact}
          />
        </label>

        <label>
          Phone Number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            placeholder="Enter phone number"
            required
          />
        </label>

        {!contact ? (
          <label>
            Email Address
            <input name="email" type="email" autoComplete="email" maxLength={254} placeholder="Enter email address" required />
          </label>
        ) : null}

        <label>
          Programme
          <select name="programme" defaultValue="" required>
            <option value="" disabled>Select a programme</option>
            <option>Playgroup</option>
            <option>Nursery</option>
            <option>Junior KG</option>
            <option>Senior KG</option>
          </select>
        </label>

        {!contact ? (
          <label>
            Child's Age
            <select name="childAge" defaultValue="" required>
              <option value="" disabled>Select age range</option>
              <option>2–3 years</option>
              <option>3–4 years</option>
              <option>4–5 years</option>
              <option>5–6 years</option>
            </select>
          </label>
        ) : (
          <label className="form-span">
            Message
            <textarea name="message" rows={4} maxLength={2000} placeholder="Please tell us how we can help..." required />
          </label>
        )}
      </div>

      <CaptchaWidget
		  key={captchaResetKey}
		  onToken={handleCaptchaToken}
		  resetKey={captchaResetKey}
		/>

      <button className="button form-submit" type="submit" disabled={!captchaToken || submitting}>
        {submitting ? "Submitting…" : contact ? "Send Enquiry" : "Request Admission"}
        <ArrowRight size={17} />
      </button>

      <p className="form-disclaimer">
        <Info size={14} />
        Only the details needed to respond to your enquiry are collected. Please do not include sensitive personal information.
      </p>

      {status.message ? (
        <p
          className={`form-notice form-notice-${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
