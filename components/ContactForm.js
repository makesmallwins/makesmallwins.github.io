"use client";

import { useState } from "react";

// Create a free form at https://formspree.io and set NEXT_PUBLIC_FORMSPREE_ID
// (the part after /f/ in the endpoint URL) as a repository variable.
// Without it, the form falls back to opening the visitor's email app.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const FALLBACK_EMAIL = "tmillsdev@gmail.com";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!FORMSPREE_ID) {
      const data = new FormData(form);
      const subject = `Make Small Wins inquiry from ${data.get("name")}`;
      const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
      window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        What&apos;s eating your time?
        <textarea name="message" rows={5} required />
      </label>
      {/* Honeypot field: real visitors never see or fill this in */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="honeypot"
        aria-hidden="true"
      />
      <button
        type="submit"
        className="button button-light"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <span aria-hidden="true">→</span>
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status === "success" && "Thanks! Your message is on its way. I'll reply soon."}
        {status === "error" &&
          "Something went wrong. Please try again or email me directly."}
        {status === "mailto" &&
          "Opening your email app with your message ready to send. If nothing opens, email me directly at tmillsdev@gmail.com."}
      </p>
    </form>
  );
}
