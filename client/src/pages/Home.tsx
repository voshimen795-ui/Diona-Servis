import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Contact } from "@/components/sections/Contact";
import { FloatingParticles } from "@/components/effects/FloatingParticles";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <FloatingParticles />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <GalleryPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}