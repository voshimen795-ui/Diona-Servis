import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-headlight.png";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-background/40 z-10" />
        <img
          src={heroBg}
          alt="Luxury car headlight detail"
          className="w-full h-full object-cover will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.4}px) scale(1.1)` }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
              Profesionalni Auto Servis
            </h2>
            <h1 className="text-7xl md:text-9xl font-display font-bold mb-2 leading-tight tracking-tighter relative">
              <span className="relative z-10 inline-block text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-primary animate-gradient-x drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]">
                DIONA
              </span>
              <div className="absolute inset-0 -z-10 blur-3xl opacity-25 bg-primary translate-y-4" />
              <div className="absolute inset-0 -z-10 blur-2xl opacity-15 bg-white" />
            </h1>
            <p className="text-2xl md:text-3xl font-display font-light text-white/60 tracking-[0.15em] uppercase mb-6">
              Servis
            </p>
            <h2 className="text-white/90 text-4xl md:text-6xl font-display font-bold tracking-normal mb-6 drop-shadow-sm">
              Savršen Sjaj Farova
            </h2>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed font-light">
              Diona je specijalizovana za profesionalno poliranje i zaštitu farova. 
              Vraćamo fabrički sjaj i osiguravamo vašu bezbednost na putu.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-lg font-bold shadow-[0_0_20px_rgba(var(--primary),0.3)]">
                Zakažite Termin
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 rounded-full px-10 h-14 text-lg font-semibold group">
                Naše Usluge
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}