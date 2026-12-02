import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { Pricing } from "@/components/sections/pricing";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Starting prices for websites, online stores, custom and AI-integrated systems, and maintenance from ${site.fullName}.`,
};

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <Pricing as="h1" />
      </main>
      <Footer />
    </>
  );
}
