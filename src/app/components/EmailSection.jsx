"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, XMarkIcon } from "@heroicons/react/24/outline";

export default function EmailSection() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";
  const dialog = useRef(null);

  useEffect(() => {
    const contact = dialog.current;
    function syncWithHash() {
      if (location.hash === "#contact") {
        if (!contact.open) contact.showModal();
      } else {
        contact.close();
      }
    }
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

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
    <>
      <a className="contact" href="#contact">Get in touch <ArrowRightIcon aria-hidden="true" /></a>
      <dialog ref={dialog} id="contact" aria-labelledby="contact-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onClose={() => {
          if (location.hash === "#contact") {
            history.replaceState(history.state, "", location.pathname + location.search);
          }
        }}>
        <div className="contact-body">
          <button type="button" className="close" aria-label="Close contact form"
            onClick={() => dialog.current.close()}>
            <XMarkIcon aria-hidden="true" />
          </button>
          <h2 id="contact-heading">Get in touch</h2>
          <form method="post" onSubmit={send} onChange={() => !sending && setStatus("idle")}>
            <label>
              Your email
              <input type="email" name="email" autoComplete="email" readOnly={sending} required />
            </label>
            <label>
              Subject
              <input name="subject" readOnly={sending} required />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} readOnly={sending} required />
            </label>
            <div>
              <button type="submit" className="send" disabled={sending}>
                {sending ? "Sending…" : "Send message"} <ArrowRightIcon aria-hidden="true" />
              </button>
              <p role="status">
                {status === "sent" && "Message sent."}
                {status === "error" && (
                  <>
                    Message failed. Please try again or use{" "}
                    <a href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/">LinkedIn</a>.
                  </>
                )}
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
