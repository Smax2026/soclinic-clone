// Replaces the Bookly booking widget (a WordPress plugin that can't run here) with Calendly.
const CALENDLY_URL = "https://calendly.com/shanysnutrition/30-minute-discovery-call";

export default function CalendlyEmbed() {
  return (
    <div className="calendly-embed" style={{ width: "100%" }}>
      <iframe
        title="Book a free 15-minute discovery call"
        src={`${CALENDLY_URL}?hide_gdpr_banner=1`}
        width="100%"
        height="780"
        style={{ border: 0, minWidth: 320, display: "block" }}
        loading="lazy"
      />
      <p style={{ textAlign: "center", margin: "12px 0 0", fontSize: 14 }}>
        Can&apos;t see the calendar?{" "}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          Book here
        </a>
        .
      </p>
    </div>
  );
}
