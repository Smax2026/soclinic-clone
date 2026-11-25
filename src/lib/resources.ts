// Free downloads on /resources, in the same order as the "Download Now" buttons on the page.
// Once Shany sends a PDF, put it in public/downloads/ and set `file` (e.g. "/downloads/constipation-manual.pdf").
// While `file` is null the form still collects the email and tells the visitor the guide will be sent.
export type Resource = { slug: string; title: string; file: string | null };

export const RESOURCES: Resource[] = [
  { slug: "constipation-manual", title: "Constipation manual", file: null },
  { slug: "acne-clearing-meal-plan", title: "7-Day Acne-Clearing Meal Plan", file: null },
  { slug: "antibiotics-guide", title: "Antibiotics Guide", file: null },
];
