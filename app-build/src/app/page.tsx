import Hero from "@/components/sections/Hero";
import BrandIntro from "@/components/sections/BrandIntro";
import SignatureDishes from "@/components/sections/SignatureDishes";
import FireToTable from "@/components/sections/FireToTable";
import Experience from "@/components/sections/Experience";
import Reviews from "@/components/sections/Reviews";
import VisitUs from "@/components/sections/VisitUs";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { readMenu } from "@/lib/menu-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const menu = await readMenu().catch(() => null);
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <BrandIntro />
        <SignatureDishes />
        <FireToTable />
        <Experience />
        <Reviews />
        <VisitUs hours={menu?.catalog.hours ?? null} />
      </main>
      <Footer />
    </>
  );
}
