import { BrandStory } from "@/components/shared/BrandStory";
import { CollectionGrid } from "@/components/shared/CollectionGrid";
import { FAQSection } from "@/components/shared/FAQSection";
import { Footer } from "@/components/shared/Footer";
import { HeroSection } from "@/components/shared/HeroSection";
import { NavBar } from "@/components/shared/NavBar";
import { OrderSection } from "@/components/shared/OrderSection";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-sans text-foreground">
      <main
        id="top"
        className="min-h-screen w-full bg-background text-foreground"
      >
        <NavBar />
        <HeroSection />
        <BrandStory />
        <CollectionGrid />
        <FAQSection />
        <OrderSection />
        <Footer />
      </main>
    </div>
  );
}
