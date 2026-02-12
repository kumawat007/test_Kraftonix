import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import YouTube from "react-youtube";

type MediaType = 'video' | 'image';

interface MediaItem {
  type: MediaType;
  src: string;
  alt?: string;
}

const HERO_MEDIA: MediaItem[] = [
  { type: 'image', src: "/images/frame-001.png", alt: "Premium Drone Model" }, // 3D Render
  { type: 'video', src: "QxPBCBX8ac8" }, // Flight footage
  { type: 'video', src: "yul4gq_LrOI" }, // Cinematic drone shots
  { type: 'video', src: "bLf7CNtLCJc" }, // FPV Racing
  { type: 'video', src: "vbu9rxSWbFY" }, // Freestyle
  { type: 'video', src: "FSwpO0HmZKo" }, // Cinematic Landscape
];

export function HeroScene() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance logic for images
  useEffect(() => {
    const currentItem = HERO_MEDIA[currentIndex];
    if (currentItem.type === 'image') {
      const timer = setTimeout(() => {
        handleNext();
      }, 15000); // Display images for 15 seconds
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  const handleMediaEnd = () => {
    // Only auto-advance videos on end
    if (HERO_MEDIA[currentIndex].type === 'video') {
      handleNext();
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_MEDIA.length) % HERO_MEDIA.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_MEDIA.length);
  };

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const videoOptions = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      controls: 0,
      rel: 0,
      showinfo: 0,
      mute: 1,
      modestbranding: 1,
      loop: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
    },
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black/60" data-testid="hero-section">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-black/10 z-10" /> {/* Dimming Overlay */}

        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full"
          >
            {HERO_MEDIA[currentIndex].type === 'video' ? (
              <YouTube
                videoId={HERO_MEDIA[currentIndex].src}
                opts={videoOptions}
                onEnd={handleNext}
                className="absolute inset-0 w-full h-full pointer-events-none"
                iframeClassName="absolute top-1/2 left-1/2 w-[177.78vh] h-[56.25vw] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-60 scale-150"
              />
            ) : (
              <img
                src={HERO_MEDIA[currentIndex].src}
                alt={HERO_MEDIA[currentIndex].alt}
                className="absolute right-0 top-1/2 -translate-y-1/2 h-[80%] w-auto max-w-[60%] object-contain opacity-100 mr-8 pr-10" // Right aligned, reduced size, added padding
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent z-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-20" />
      </div>

      {/* Grid Overlay Pattern */}
      <div className="absolute inset-0 z-0 grid-bg opacity-30 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-16 lg:px-24 max-w-4xl pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pointer-events-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">Kraftonix</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6 drop-shadow-2xl">
            <span className="text-white">Build Your</span>
            <br />
            <span className="text-glow-blue text-primary">Imagination</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-lg mb-10 leading-relaxed drop-shadow-lg">
            Premium RC components, racing drones, custom 3D printing services, and micro electronics for engineers and hobbyists.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="bg-primary text-primary-foreground hover:bg-primary/90 border-none gap-2 text-base px-8 py-6 h-auto shadow-[0_0_20px_rgba(13,110,253,0.3)] hover:shadow-[0_0_30px_rgba(13,110,253,0.5)] transition-all duration-300"
              data-testid="button-shop-now"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              className="gap-2 text-base px-8 py-6 h-auto border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm"
              data-testid="button-3d-services"
            >
              3D Services
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Video Navigation Buttons - Bottom Right */}
      <div className="absolute bottom-8 right-8 z-30 flex items-center gap-2">
        <Button
          size="icon"
          variant="outline"
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border-white/20 bg-black/40 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all hover:scale-110"
          data-testid="button-prev-video"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={handleNext}
          className="w-10 h-10 rounded-full border-white/20 bg-black/40 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all hover:scale-110"
          data-testid="button-next-video"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
        <div className="flex gap-1.5 ml-3">
          {HERO_MEDIA.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-primary shadow-[0_0_10px_rgba(13,110,253,0.5)]" : "w-1.5 bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToProducts}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 hover:text-white transition-colors cursor-pointer"
        data-testid="button-scroll-down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
