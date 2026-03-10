import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Zap } from "lucide-react";

const STATS = [
  { icon: Zap, value: "5,000+", label: "Kotas Served Monthly" },
  { icon: MapPin, value: "#1", label: "In Soshanguve" },
  { icon: Clock, value: "7 Days", label: "Open Every Week" },
];

export default function AboutSection() {
  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF4D00]/30 to-transparent" />

      <div className="px-6 md:px-12 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#FF4D00] font-bold tracking-[0.3em] uppercase text-xs mb-3">
              Our Story
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              BORN IN THE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FF4D00]">
                STREETS
              </span>
              <br />
              OF SOSHANGUVE
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-6">
              La-Makhosi isn't just fast food — it's a movement. We took the humble kota, 
              the legendary sephatlho, and turned it into an experience. Every layer tells a story. 
              Every bite is a celebration of township flavour done right.
            </p>
            <p className="text-white/50 text-lg leading-relaxed">
              From our signature Full-House loaded with polony, atchar, chakalaka and golden chips, 
              to our towering dagwoods and crispy spicy wings — we don't just serve food. 
              We serve <span className="text-[#FFD700] font-semibold">fire</span>.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                >
                  <stat.icon className="w-5 h-5 text-[#FF4D00] mx-auto mb-2" />
                  <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
                  <p className="text-white/40 text-xs mt-1 uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Image grid */}
          <motion.div
            className="grid grid-cols-2 gap-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-3">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/ad3823b52_kota2.jpeg"
                  alt="Full-House Kota"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/857f4f2a4_kota1.jpeg"
                  alt="Street Kota"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="space-y-3 pt-8">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/6e2c4ca86_kotaMaking.jpeg"
                  alt="Kota being made fresh"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/e66c835be_kota3.jpeg"
                  alt="Grilled Kota with chips"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
