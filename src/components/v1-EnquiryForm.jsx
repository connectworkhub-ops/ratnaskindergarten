"use client";

import { useState } from "react";
import { ArrowRight, Info } from "lucide-react";

export default function EnquiryForm({ compact = false, contact = false }) {
  const [showNotice, setShowNotice] = useState(false);
  return (
    <form
      className={`enquiry-form${compact ? " is-compact" : ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        setShowNotice(true);
      }}
    >
      <span className="form-kicker">{contact ? "SEND AN ENQUIRY" : "ADMISSIONS 2027–2028"}</span>
      <h3>{contact ? "How can we help?" : "Take the first step"}</h3>
      <p className="form-intro">{contact ? "Share your question and the school team can follow up once the form is connected." : "Tell us a little about your child and the programme you are interested in."}</p>
      <div className="form-grid">
        <label>
          Parent / Guardian Name
          <input name="parentName" type="text" autoComplete="name" placeholder="Enter your name" required />
        </label>
        {contact ? (
          <label>
            Child Name
            <input name="childName" type="text" placeholder="Enter child's name" />
          </label>
        ) : (
          <label>
            Child Name
            <input name="childName" type="text" placeholder="Enter child's name" required />
          </label>
        )}
        <label>
          Phone Number
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Enter phone number" required />
        </label>
        {!contact ? (
          <label>
            Email Address
            <input name="email" type="email" autoComplete="email" placeholder="Enter email address" required />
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
        ) : null}
        {contact ? (
          <label className="form-span">
            Message
            <textarea name="message" rows={4} placeholder="Please tell us how we can help..." required />
          </label>
        ) : (
          <label>
            Gender (optional)
            <select name="gender" defaultValue="">
              <option value="">Prefer not to say</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>
        )}
      </div>
      <button className="button form-submit" type="submit">
        {contact ? "Send Enquiry" : "Request Admission"} <ArrowRight size={17} />
      </button>
      <p className="form-disclaimer"><Info size={14} /> This form is currently a design preview and is not connected to a submission service. Please call or email the school for enquiries.</p>
      {showNotice ? <p className="form-notice" role="status">The form is not connected yet. Please contact the school by phone or email to submit your enquiry.</p> : null}
    </form>
  );
}
