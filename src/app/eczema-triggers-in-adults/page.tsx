import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import SiteHeaderPost from "@/components/SiteHeaderPost";
import EczemaTriggersContent from "@/content/eczema-triggers-in-adults";

export const metadata: Metadata = pageMetadata("/eczema-triggers-in-adults");

export default function Page() {
  return (
    <PageShell bodyClass="wp-singular post-template-default single single-post single-format-standard wp-embed-responsive wp-theme-hello-elementor theme-hello-elementor woocommerce-no-js hello-elementor-default elementor-default elementor-kit-6" route="/eczema-triggers-in-adults" header={<SiteHeaderPost />}>
      <EczemaTriggersContent />
    </PageShell>
  );
}
