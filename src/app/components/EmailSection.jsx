"use client";

import { useState } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function EmailSection() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  async function send(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Message delivery failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div>
        <h2 id="contact-heading">Get in touch</h2>
        <p>
          You can reach me here or on{" "}
          <a href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/">LinkedIn</a>.
        </p>
      </div>
      <form method="post" onSubmit={send} onChange={() => !sending && setStatus("idle")}>
        <label>
          Your email
          <input type="email" name="email" autoComplete="email" readOnly={sending} required />
        </label>
        <label>
          Subject
          <input name="subject" readOnly={sending} required />
        </label>
        <label className="message-field">
          Message
          <textarea name="message" rows={4} readOnly={sending} required />
        </label>
        <div className="form-actions">
          <button type="submit" className="send" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <ArrowRightIcon />
          </button>
          <p role="status">
            {status === "sent" && "Thanks for getting in touch. Your message was sent."}
            {status === "error" && (
              <>
                Your message couldn’t be sent. Please try again or contact me on{" "}
                <a href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/">LinkedIn</a>.
              </>
            )}
          </p>
        </div>
      </form>
    </section>
  );
}
