"use client";

import { useEffect, useRef, useState } from "react";
import { RESOURCES, type Resource } from "@/lib/resources";

type Status = "idle" | "sending" | "done" | "error";

// The original Elementor popups never ran in the clone. This opens one email popup for whichever
// "Download Now" button was clicked (matched by order against RESOURCES) and posts to /api/subscribe.
export default function ResourceDownloads() {
  const [resource, setResource] = useState<Resource | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [file, setFile] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setResource(null);
    setStatus("idle");
    setError("");
    setFile(null);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#elementor-action"]');
      if (!a || !decodeURIComponent(a.getAttribute("href") || "").includes("popup:open")) return;
      e.preventDefault();
      const all = [...document.querySelectorAll('a[href^="#elementor-action"]')];
      const r = RESOURCES[all.indexOf(a)];
      if (r) setResource(r);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!resource) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    emailRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [resource]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!resource || status === "sending") return;
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          resource: resource.slug,
          consent: form.get("consent") === "on",
          website: form.get("website"),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      setFile(body.file ?? null);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (!resource) return null;

  return (
    <div className="sc-modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="sc-modal" role="dialog" aria-modal="true" aria-labelledby="sc-modal-title">
        <button type="button" className="sc-modal-close" onClick={close} aria-label="Close">
          ×
        </button>
        {status === "done" ? (
          <>
            <h2 id="sc-modal-title">Thank you!</h2>
            {file ? (
              <>
                <p>Your copy of “{resource.title}” is ready.</p>
                <a className="sc-modal-button" href={file} download>
                  Download now
                </a>
              </>
            ) : (
              <p>We’ve received your email and will send your copy of “{resource.title}” to you shortly.</p>
            )}
          </>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <h2 id="sc-modal-title">Enter your email to download</h2>
            <p className="sc-modal-sub">{resource.title}</p>
            <label htmlFor="sc-email" className="sc-sr-only">
              Email
            </label>
            <input
              ref={emailRef}
              id="sc-email"
              name="email"
              type="email"
              placeholder="Enter email"
              autoComplete="email"
              required
              className="sc-modal-input"
            />
            {/* Honeypot: hidden from people, filled by bots. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sc-hp" />
            <label className="sc-modal-consent">
              <input name="consent" type="checkbox" required />
              <span>
                I agree to SO Clinic storing my email address to send me this resource. See the{" "}
                <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>
                .
              </span>
            </label>
            {status === "error" && (
              <p role="alert" className="sc-modal-error">
                {error}
              </p>
            )}
            <button type="submit" className="sc-modal-button" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
