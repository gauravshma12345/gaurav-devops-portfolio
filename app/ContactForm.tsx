"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Form ko pehle variable me save kar rahe hain
    const formElement = e.currentTarget;

    setSending(true);
    setStatus("TRANSMITTING_MESSAGE...");

    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Send failed");
      }

      // Email successfully send ho gayi
      setStatus("✓ MESSAGE_SENT_SUCCESSFULLY");

      // Form fields clear karo
      formElement.reset();

    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("✗ SEND_FAILED — PLEASE_TRY_AGAIN");

    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <small># CONTACT.YAML</small>

      <div className="formrow">
        <label>
          NAME:
          <input
            required
            name="name"
            placeholder="Your name"
          />
        </label>

        <label>
          EMAIL:
          <input
            required
            type="email"
            name="email"
            placeholder="you@domain.com"
          />
        </label>
      </div>

      <label>
        SUBJECT:
        <input
          required
          name="subject"
          placeholder="devops opportunity / collaboration"
        />
      </label>

      <label>
        MESSAGE:
        <textarea
          required
          name="message"
          placeholder="| write your message here..."
        />
      </label>

      <button disabled={sending} type="submit">
        {sending
          ? "⏳ [ TRANSMITTING ]"
          : "✈ [ EXECUTE_SEND ]"}
      </button>

      {status && (
        <p className="formstatus">
          {status}
        </p>
      )}
    </form>
  );
}
