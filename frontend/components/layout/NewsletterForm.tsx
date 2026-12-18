"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_ID = "newsletter-message";

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const honeypot = String(data.get("website") ?? "");

    // Champ piège rempli => robot : on s'arrête sans rien dire.
    if (honeypot) return;

    if (!EMAIL_RE.test(email) || email.length > 254) {
      setStatus("error");
      setMessage("Merci de saisir une adresse email valide.");
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setStatus("success");
      setMessage("Merci, votre inscription est bien enregistrée.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Service momentanément indisponible. Merci de réessayer plus tard.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-[0.5rem] w-full max-w-[28.59375rem]" noValidate>
      <div className="flex h-[3.3625rem] w-full items-center overflow-hidden rounded-[0.5rem] bg-white/5 focus-within:ring-2 focus-within:ring-white/40">
        <label htmlFor="newsletter-email" className="sr-only">
          Votre email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Votre email"
          disabled={status === "sending"}
          aria-invalid={status === "error" || undefined}
          aria-describedby={status === "error" ? MESSAGE_ID : undefined}
          className="h-full min-w-0 flex-1 bg-transparent pl-[0.9375rem] pr-3 text-[0.875rem] leading-none text-white placeholder:text-footer-muted focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label="S'inscrire à la newsletter"
          className="flex h-full w-[3.50125rem] shrink-0 items-center justify-center bg-gradient-to-r from-[#4f46e5] to-[#818cf8] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          <svg
            width="15"
            height="10"
            viewBox="0 0 14 9"
            fill="none"
            aria-hidden="true"
            className="h-[0.625rem] w-[0.9375rem]"
          >
            <path
              d="M0.5 4.465h12.5M9 0.5l4 3.965-4 3.965"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="newsletter-website">Ne pas remplir ce champ</label>
        <input
          id="newsletter-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="mt-[1rem] text-micro text-footer-muted">
        En vous inscrivant, vous acceptez nos conditions d&apos;utilisation.
      </p>

      {message && (
        <p
          id={MESSAGE_ID}
          role="status"
          className={
            status === "success"
              ? "mt-1 text-meta text-[#86efac]"
              : "mt-1 text-meta text-[#fca5a5]"
          }
        >
          {message}
        </p>
      )}
    </form>
  );
}
