import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/dafab58fc_generated_image.png";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = HERO_IMAGE;
    img.onload = () => setLoaded(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#0A0A0A]">
      {/* Background Image with overlay */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={loaded ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={HERO_IMAGE}
          alt="La-Makhosi Fast Foods hero"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/40" />
      </motion.div>

      {/* Top bar */}
      <motion.div
        className="relative z-10 flex items-center justify-between px-6 md:px-12 pt-6"
        initial={{ y: -30, opacity: 0 }}
        animate={loaded ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="flex items-center gap-2 text-white/60 text-sm">
          <MapPin className="w-4 h-4 text-[#FF4D00]" />
          <span>Soshanguve, South Africa</span>
        </div>
        <div className="flex items-center gap-2 text-white/60 text-sm">
          <Phone className="w-4 h-4 text-[#FF4D00]" />
          <span>Order Now</span>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen px-6 md:px-12 pb-24 md:pb-32">
        {/* Brand name */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={loaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[#FF4D00] font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-3">
            Soshanguve's Hottest Kitchen
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[0.85] tracking-tight">
            LA-
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D00] via-[#FFD700] to-[#FF4D00]">
              MAKHOSI
            </span>
          </h1>
          <p className="text-white/40 text-lg md:text-xl font-light mt-4 tracking-wide">
            FAST FOODS
          </p>
        </motion.div>

        {/* Tagline + CTA */}
        <motion.div
          className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          initial={{ y: 40, opacity: 0 }}
          animate={loaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <p className="text-white/60 max-w-md text-base md:text-lg leading-relaxed">
            Loaded kotas, dagwoods stacked to the sky, spicy wings & golden slap chips. 
            Township flavour, world-class heat.
          </p>
          <Button
            className="bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white font-bold text-base px-8 py-6 rounded-full 
                       shadow-[0_0_40px_rgba(255,77,0,0.4)] hover:shadow-[0_0_60px_rgba(255,77,0,0.6)] transition-all duration-300"
            onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
          >
            VIEW THE MENU
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="w-6 h-6 text-white/30" />
          </motion.div>
        </motion.div>
      </div>

      {/* Side text decoration */}
      <motion.div
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 0.06 } : {}}
        transition={{ delay: 1 }}
      >
        <p className="text-white text-[120px] font-black leading-none tracking-tighter [writing-mode:vertical-rl]">
          SEPHATLHO
        </p>
      </motion.div>
    </section>
  );
}
