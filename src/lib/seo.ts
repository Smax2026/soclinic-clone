import type { Metadata } from "next";

export const SITE_URL = "https://www.soclinic.uk";

// Search titles and descriptions for every page, in one place so they can be reviewed together.
// Keep titles under ~60 characters and descriptions under ~155 so Google shows them in full,
// and keep the wording within the ASA/CAP rules (no "cure", "heal", "fix", "detox" or results promises).
const PAGES: Record<string, { title: string; description: string; index?: false }> = {
  "/": {
    title: "Skin Nutritionist UK, Online Nutritional Therapy | SO Clinic",
    description:
      "Online nutritional therapy for acne, eczema and psoriasis with registered nutritional therapist Shany Maksudova. Book a free 15-minute discovery call.",
  },
  "/about-us": {
    title: "About SO Clinic | Online Nutritional Therapist, UK",
    description:
      "SO Clinic is an online nutritional therapy practice for clients across the UK and Europe, run by Shany Maksudova and specialising in skin health.",
  },
  "/services": {
    title: "Acne, Eczema & Psoriasis Nutritionist + More | SO Clinic",
    description:
      "Nutritional therapy for acne, eczema, psoriasis and rosacea, plus gut health, migraines, sleep and weight. Online across the UK and Europe.",
  },
  "/our-approach": {
    title: "My Approach: Root-Cause Nutritional Therapy | SO Clinic",
    description:
      "How I work: a free discovery call, an in-depth case review, functional testing where useful, and a personalised nutrition and lifestyle plan, all online.",
  },
  "/packages": {
    title: "Nutritional Therapy Packages & Prices | SO Clinic",
    description:
      "Online nutritional therapy packages from £100: a personalised skin assessment, acne and eczema nutrition programmes, a Health MOT and more. Compare prices.",
  },
  "/testimonials": {
    title: "Client Testimonials | SO Clinic Nutritional Therapy",
    description:
      "Read what clients say about working with Shany Maksudova at SO Clinic on skin, gut and sleep concerns. Individual results vary.",
  },
  "/contact-us": {
    title: "Contact & Book a Free Discovery Call | SO Clinic",
    description:
      "Book a free 15-minute discovery call with Shany Maksudova, or get in touch by phone or email. Online nutritional therapy, Monday to Friday, 8am to 5pm.",
  },
  "/blog": {
    title: "Nutrition Blog: Skin, Gut & Sleep | SO Clinic",
    description:
      "Practical nutrition articles on skin, gut health, sleep and inflammation from registered nutritional therapist Shany Maksudova.",
  },
  "/resources": {
    title: "Free Nutrition Guides & Meal Plans | SO Clinic",
    description:
      "Download free guides from SO Clinic, including a 7-day meal plan for acne-prone skin, a constipation manual and an antibiotics guide.",
  },
  "/products": {
    title: "SO Sleepy Tea & Products | SO Clinic",
    description:
      "SO Sleepy Tea, a soft floral blend of camomile, passion flower, lavender and rose petals for winding down in the evening, created by SO Clinic.",
  },
  "/product/so-sleepy-tea": {
    title: "SO Sleepy Tea: Camomile & Lavender Herbal Blend | SO Clinic",
    description:
      "A soft, floral herbal tea of camomile, passion flower, lavender and rose petals for a calming evening ritual. £8.50, rated 5 out of 5 by customers.",
  },
  "/shop": {
    title: "Shop | SO Clinic",
    description: "Shop SO Clinic's herbal tea blends, including SO Sleepy Tea.",
  },
  "/get-discount": {
    title: "Partner Discount Codes | SO Clinic",
    description: "Discount codes for SO Clinic clients on supplements and other products from partner brands.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | SO Clinic",
    description: "How SO Clinic collects, uses and protects your personal and health information, and your rights under UK data protection law.",
  },
  "/eczema-triggers-in-adults": {
    title: "Eczema Triggers: Stress, Hormones, Food & More | SO Clinic",
    description:
      "What causes eczema to flare up in adults? A skin nutritionist explains common eczema triggers, from stress and hormones to dairy, gluten and sugar.",
  },
  "/eczema-diet-foods-that-support-skin-and-common-triggers": {
    title: "Eczema Diet: Helpful Foods & Common Triggers | SO Clinic",
    description:
      "What does research say about eczema and food? A skin nutritionist explains which foods may support your skin and which ones can trigger flare-ups.",
  },
  "/how-to-build-a-smoothie-to-fight-inflammation": {
    title: "How to Build a Nutritious Smoothie, Step by Step | SO Clinic",
    description:
      "A simple step-by-step guide to a nutritious smoothie: choose a liquid base, add protein, fruit and vegetables, healthy fats and extras, then blend.",
  },
  "/top-tips-for-gut-health-from-nutritionists": {
    title: "Top Tips for Gut Health from a Nutritionist | SO Clinic",
    description:
      "Why your gut matters for digestion, immunity and wellbeing, with practical tips for looking after your gut microbiome from a nutritional therapist.",
  },
  "/why-do-we-start-with-liver-support-in-our-clinic": {
    title: "Why I Start with Liver Support in My Clinic | SO Clinic",
    description:
      "The liver performs over 500 functions. Learn why I often begin client work by looking at liver health, and everyday habits that support it.",
  },
  // Utility and duplicate pages: kept out of Google's results.
  "/cart": { title: "Cart | SO Clinic", description: "Your SO Clinic shopping cart.", index: false },
  "/my-account": { title: "My Account | SO Clinic", description: "Sign in to your SO Clinic account.", index: false },
  "/shop-page": { title: "Shop | SO Clinic", description: "Shop SO Clinic's herbal tea blends.", index: false },
  "/product-category/tea": { title: "Tea | SO Clinic", description: "SO Clinic herbal tea blends.", index: false },
  "/category/blog": { title: "Blog | SO Clinic", description: "Articles from the SO Clinic blog.", index: false },
};

export function pageMetadata(path: string): Metadata {
  const page = PAGES[path];
  if (!page) throw new Error(`No SEO metadata defined for ${path}`);
  const { title, description, index } = page;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: index === false ? { index: false, follow: true } : undefined,
    openGraph: { title, description, url: path, siteName: "SO Clinic", locale: "en_GB", type: "website" },
  };
}

// Pages listed in /sitemap.xml: every page above that is not marked index: false.
export const INDEXABLE_PATHS = Object.entries(PAGES)
  .filter(([, page]) => page.index !== false)
  .map(([path]) => path);
