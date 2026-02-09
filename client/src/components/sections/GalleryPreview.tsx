import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const beforeImages = [
  "/media/1000010621.jpg",
  "/media/1000010653.jpg",
  "/media/1000010627.jpg",
];

const afterImages = [
  "/media/1000010630.jpg",
  "/media/1000010656.jpg",
  "/media/1000010624.jpg",
];

export function GalleryPreview() {
  return (
    <section
      id="gallery"
      className="py-32 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
            Naši Radovi
          </h2>

        </div>

        {/* Pre (Before) */}
        <div className="mb-12">
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 text-center">
            Pre
          </h3>
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {beforeImages.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative group overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={src}
                  alt={`Pre tretmana ${index + 1}`}
                  data-testid={`img-gallery-before-${index}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Posle (After) */}
        <div className="mb-12">
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 text-center">
            Posle
          </h3>
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {afterImages.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative group overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={src}
                  alt={`Posle tretmana ${index + 1}`}
                  data-testid={`img-gallery-after-${index}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link href="/galerija">
            <Button
              data-testid="button-view-gallery"
              className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded-full px-10 py-6 text-lg font-display font-bold gap-3 transition-all hover:gap-5"
            >
              Pogledajte Sve Radove
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
