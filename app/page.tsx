import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Work } from "@/components/sections/work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pricing />
        <Work />
      </main>
      <Footer />
    </>
  );
}
