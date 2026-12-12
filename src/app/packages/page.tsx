import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import SiteHeader from "@/components/SiteHeader";
import PackagesContent from "@/content/packages";

export const metadata: Metadata = pageMetadata("/packages");

export default function Page() {
  return (
    <PageShell bodyClass="wp-singular page-template-default page page-id-185 wp-embed-responsive wp-theme-hello-elementor theme-hello-elementor woocommerce-no-js hello-elementor-default elementor-default elementor-template-full-width elementor-kit-6 elementor-page elementor-page-185" route="/packages" header={<SiteHeader />}>
      <PackagesContent />
    </PageShell>
  );
}
