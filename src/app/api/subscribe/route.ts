import { RESOURCES } from "@/lib/resources";

// Receives the "Enter your email to download" form from /resources and forwards it to
// SUBSCRIBE_WEBHOOK_URL (an n8n webhook, Google Apps Script, Zapier hook ... anything that accepts JSON).
// Set that variable in Vercel -> Project -> Settings -> Environment Variables.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONSENT_TEXT = "I agree to SO Clinic storing my email address to send me this resource.";

const json = (body: Record<string, unknown>, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof data.website === "string" && data.website.trim() !== "") return json({ ok: true });

  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  const resource = RESOURCES.find((r) => r.slug === data.resource);
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }
  if (!resource) return json({ ok: false, error: "Unknown resource." }, 400);
  if (data.consent !== true) {
    return json({ ok: false, error: "Please tick the box to continue." }, 400);
  }

  const hook = process.env.SUBSCRIBE_WEBHOOK_URL;
  if (!hook) {
    console.error("SUBSCRIBE_WEBHOOK_URL is not set; email not stored:", resource.slug);
    return json({ ok: false, error: "Sorry, this form is not available right now. Please try again later." }, 503);
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        resource: resource.slug,
        resourceTitle: resource.title,
        consent: true,
        consentText: CONSENT_TEXT,
        submittedAt: new Date().toISOString(),
        page: "/resources",
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error("subscribe webhook failed:", err);
    return json({ ok: false, error: "Something went wrong. Please try again in a moment." }, 502);
  }

  return json({ ok: true, file: resource.file });
}
