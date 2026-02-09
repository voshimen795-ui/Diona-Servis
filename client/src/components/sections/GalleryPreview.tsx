import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const comparisons = [
  { before: "/media/1000010621.jpg", after: "/media/1000010630.jpg" },
  { before: "/media/1000010653.jpg", after: "/media/1000010656.jpg" },
  { before: "/media/1000010627.jpg", after: "/media/1000010624.jpg" },
];

function ComparisonSlider({ before, after, index }: { before: string; after: string; index: number }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updatePosition(e.clientX);
  }, [updatePosition]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  }, [updatePosition]);

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setSliderPos(p => Math.max(0, p - 2));
    if (e.key === "ArrowRight") setSliderPos(p => Math.min(100, p + 2));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
    >
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl aspect-square select-none touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        data-testid={`comparison-slider-${index}`}
        style={{ cursor: "ew-resize" }}
      >
        <img
          src={after}
          alt={`Posle tretmana ${index + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={before}
            alt={`Pre tretmana ${index + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ minWidth: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%" }}
            draggable={false}
          />
        </div>

        <div
          className="absolute top-0 bottom-0 z-20 flex items-center justify-center"
          style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
        >
          <div className="w-0.5 h-full bg-white/80 shadow-lg" />
          <button
            className="absolute w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border-2 border-primary shadow-xl flex items-center justify-center hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black"
            onKeyDown={handleKeyDown}
            aria-label={`Pre i posle klizač ${index + 1}`}
            role="slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPos)}
            tabIndex={0}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <path d="M4 8H12M4 8L6 6M4 8L6 10M12 8L10 6M12 8L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-10 pointer-events-none">
          Pre
        </div>
        <div className="absolute top-3 right-3 bg-primary/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-10 pointer-events-none">
          Posle
        </div>
      </div>
    </motion.div>
  );
}

export function GalleryPreview() {
  return (
    <section
      id="gallery"
      className="py-32 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
            Naši Radovi
          </h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Pre & Posle
          </h3>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Prevucite klizač levo-desno da vidite razliku
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {comparisons.map((comp, index) => (
            <ComparisonSlider
              key={index}
              before={comp.before}
              after={comp.after}
              index={index}
            />
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Link href="/galerija">
            <Button
              data-testid="button-view-gallery"
              className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded-full px-10 py-6 text-lg font-display font-bold gap-3 transition-all hover:gap-5"
            >
              Pogledajte Sve Radove
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
