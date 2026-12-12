import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import SiteHeader from "@/components/SiteHeader";
import BlogContent from "@/content/blog";

export const metadata: Metadata = pageMetadata("/blog");

export default function Page() {
  return (
    <PageShell bodyClass="wp-singular page-template-default page page-id-484 wp-embed-responsive wp-theme-hello-elementor theme-hello-elementor woocommerce-no-js hello-elementor-default elementor-default elementor-template-full-width elementor-kit-6 elementor-page elementor-page-484" route="/blog" header={<SiteHeader />}>
      <BlogContent />
    </PageShell>
  );
}
