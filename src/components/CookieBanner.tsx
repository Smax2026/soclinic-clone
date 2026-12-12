"use client";

import { useEffect, useSyncExternalStore } from "react";
import { CONSENT_KEY, CONSENT_MAX_AGE_MS } from "@/lib/cookie-consent";

type Choice = "accepted" | "rejected";

declare global {
  interface Window {
    soLoadAnalytics?: () => void;
    soAnalyticsLoaded?: boolean;
  }
}

const listeners = new Set<() => void>();
let reopened = false;
// Keeps the banner closed for this page view when the browser blocks localStorage.
let unsavedChoice: Choice | null = null;

const notify = () => listeners.forEach((l) => l());

function storedChoice(): Choice | null {
  if (unsavedChoice) return unsavedChoice;
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    if (saved && Date.now() - saved.at < CONSENT_MAX_AGE_MS) return saved.choice;
  } catch {}
  return null;
}

function saveChoice(choice: Choice) {
  unsavedChoice = choice;
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {}
}

// Removes Google Analytics cookies (_ga, _ga_*) from this host and its parent domains.
function clearAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join(".")}`);
  document.cookie.split("; ").forEach((c) => {
    const name = c.split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      domains.forEach((d) => (document.cookie = `${name}=; Max-Age=0; path=/${d}`));
    }
  });
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export default function CookieBanner() {
  const open = useSyncExternalStore(subscribe, () => reopened || storedChoice() === null, () => false);

  // The footer's "Cookie settings" link lives in generated markup, so it is handled by delegation.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-cookie-settings]")) {
        reopened = true;
        notify();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const choose = (choice: Choice) => {
    saveChoice(choice);
    reopened = false;
    if (choice === "accepted") {
      window.soLoadAnalytics?.();
    } else {
      clearAnalyticsCookies();
      // A tag that is already running can only be stopped by reloading the page.
      if (window.soAnalyticsLoaded) {
        location.reload();
        return;
      }
    }
    notify();
  };

  if (!open) return null;

  return (
    <section className="so-cookie" aria-label="Cookie choices">
      <p className="so-cookie__text">
        I&rsquo;d like to use Google Analytics cookies to understand how people use this website. They&rsquo;re only
        set if you accept, and you can change your mind any time using &ldquo;Cookie settings&rdquo; at the bottom of
        the page. <a href="/privacy-policy/">Privacy Policy</a>
      </p>
      <div className="so-cookie__actions">
        <button type="button" className="so-cookie__btn" onClick={() => choose("rejected")}>
          Reject
        </button>
        <button type="button" className="so-cookie__btn" onClick={() => choose("accepted")}>
          Accept
        </button>
      </div>
    </section>
  );
}
