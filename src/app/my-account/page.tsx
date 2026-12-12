import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import SiteHeader from "@/components/SiteHeader";
import MyAccountContent from "@/content/my-account";

export const metadata: Metadata = pageMetadata("/my-account");

export default function Page() {
  return (
    <PageShell bodyClass="wp-singular page-template-default page page-id-654 wp-embed-responsive wp-theme-hello-elementor theme-hello-elementor woocommerce-account woocommerce-page woocommerce-no-js hello-elementor-default elementor-default elementor-kit-6" route="/my-account" header={<SiteHeader />}>
      <MyAccountContent />
    </PageShell>
  );
}
