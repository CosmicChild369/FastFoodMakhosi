import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF4D00]/30 to-transparent" />

      {/* Glow background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#FF4D00]/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 px-6 md:px-12 py-20 md:py-28 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#FF4D00] font-bold tracking-[0.3em] uppercase text-xs mb-4">
            Don't Just Read About It
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            COME{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FF4D00]">
              TASTE
            </span>{" "}
            THE FIRE
          </h2>
          <p className="text-white/40 text-lg mb-10 max-w-lg mx-auto">
            Walk in, call in, or slide into our DMs. Your next favourite meal 
            is waiting at La-Makhosi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white font-bold text-base px-8 py-6 rounded-full 
                         shadow-[0_0_40px_rgba(255,77,0,0.4)] hover:shadow-[0_0_60px_rgba(255,77,0,0.6)] transition-all duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              ORDER NOW
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 font-bold text-base px-8 py-6 rounded-full bg-transparent hover:text-white"
              onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
            >
              EXPLORE MENU
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
