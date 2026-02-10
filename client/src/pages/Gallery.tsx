import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, X, ChevronLeft, ChevronRight, Image, Film, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const photos = [
  { src: "/media/1000010621.jpg", alt: "Restauracija farova pre tretmana - Diona Servis Beograd" },
  { src: "/media/1000010624.jpg", alt: "Poliranje farova rezultat - Diona Servis Beograd" },
  { src: "/media/1000010627.jpg", alt: "Farovi pre restauracije - profesionalno poliranje Diona" },
  { src: "/media/1000010630.jpg", alt: "Farovi posle restauracije - fabrički sjaj Diona Servis" },
  { src: "/media/1000010653.jpg", alt: "Auto detailing farova - Diona Servis Beograd" },
  { src: "/media/1000010656.jpg", alt: "Završen rad na farovima - Diona Servis rezultati" },
];

const videos = [
  { src: "/media/VID-20260208-WA0003.mp4", title: "Video 1" },
  { src: "/media/VID-20260208-WA0004.mp4", title: "Video 2" },
  { src: "/media/VID-20260208-WA0009.mp4", title: "Video 3" },
  { src: "/media/VID-20260208-WA0010.mp4", title: "Video 4" },
  { src: "/media/VID-20260208-WA0011.mp4", title: "Video 5" },
  { src: "/media/VID-20260208-WA0012.mp4", title: "Video 6" },
];

type FilterType = "all" | "photos" | "videos";

export default function Gallery() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Galerija Radova | Diona Servis Beograd - Restauracija Farova";
    return () => { document.title = "Diona Servis Beograd | Restauracija Farova, Chip Tuning, Klima Servis"; };
  }, []);

  const filters: { label: string; value: FilterType; icon: typeof LayoutGrid }[] = [
    { label: "Sve", value: "all", icon: LayoutGrid },
    { label: "Fotografije", value: "photos", icon: Image },
    { label: "Video", value: "videos", icon: Film },
  ];

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const navigateLightbox = (direction: number) => {
    if (lightboxIndex === null) return;
    const total = photos.length;
    setLightboxIndex((lightboxIndex + direction + total) % total);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <a
              data-testid="link-back-home"
              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-display font-bold tracking-widest uppercase text-xl text-white">Diona</span>
            </a>
          </Link>
        </div>
      </header>

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-6">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
              Naši Radovi
            </h1>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Galerija
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Pogledajte rezultate našeg rada — pre i posle tretmana, proces restauracije i zadovoljne klijente.
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-1 border border-white/10 rounded-full px-1.5 py-1.5 bg-white/[0.03] backdrop-blur-sm">
              {filters.map((f) => (
                <button
                  key={f.value}
                  data-testid={`button-filter-${f.value}`}
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-display font-semibold transition-all",
                    filter === f.value
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "text-gray-400 hover:text-white hover:bg-white/10"
                  )}
                >
                  <f.icon className="w-4 h-4" />
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Photos Grid */}
          {(filter === "all" || filter === "photos") && (
            <motion.div layout className="mb-16">
              {filter === "all" && (
                <h3 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-3">
                  <Image className="w-6 h-6 text-primary" />
                  Fotografije
                </h3>
              )}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {photos.map((photo, index) => (
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    className="relative group overflow-hidden rounded-2xl aspect-square cursor-pointer"
                    onClick={() => openLightbox(index)}
                    data-testid={`img-gallery-photo-${index}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <span className="text-white font-display font-bold text-sm">Uvećaj</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Videos Grid */}
          {(filter === "all" || filter === "videos") && (
            <motion.div layout>
              {filter === "all" && (
                <h3 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-3">
                  <Film className="w-6 h-6 text-primary" />
                  Video Snimci
                </h3>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video, index) => (
                  <motion.div
                    key={video.src}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    className="relative rounded-2xl overflow-hidden bg-card/40 border border-white/5 hover:border-primary/30 transition-all"
                    data-testid={`video-gallery-${index}`}
                  >
                    <video
                      src={video.src}
                      controls
                      preload="metadata"
                      className="w-full aspect-video object-cover"
                      playsInline
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              data-testid="button-close-lightbox"
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all z-50"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              data-testid="button-lightbox-prev"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              data-testid="button-lightbox-next"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 text-sm font-display">
              {lightboxIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}