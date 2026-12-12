import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import SiteHeaderPost from "@/components/SiteHeaderPost";
import EczemaDietContent from "@/content/eczema-diet-foods-that-support-skin-and-common-triggers";

export const metadata: Metadata = pageMetadata("/eczema-diet-foods-that-support-skin-and-common-triggers");

export default function Page() {
  return (
    <PageShell bodyClass="wp-singular post-template-default single single-post single-format-standard wp-embed-responsive wp-theme-hello-elementor theme-hello-elementor woocommerce-no-js hello-elementor-default elementor-default elementor-kit-6" route="/eczema-diet-foods-that-support-skin-and-common-triggers" header={<SiteHeaderPost />}>
      <EczemaDietContent />
    </PageShell>
  );
}
