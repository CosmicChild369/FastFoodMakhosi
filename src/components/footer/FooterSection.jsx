import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const LINKS = [
  { icon: MapPin, label: "Soshanguve, Pretoria, South Africa" },
  { icon: Phone, label: "Call to Order" },
  { icon: Clock, label: "Mon–Sun: 8AM – 10PM" },
];

export default function FooterSection() {
  return (
    <footer className="relative bg-[#050505] overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF4D00]/20 to-transparent" />

      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <p className="text-[120px] md:text-[200px] font-black text-white/[0.02] whitespace-nowrap">
          LA-MAKHOSI
        </p>
      </div>

      <div className="relative z-10 px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-black text-white mb-2">
              LA-<span className="text-[#FF4D00]">MAKHOSI</span>
            </h3>
            <p className="text-white/30 text-sm mb-6">FAST FOODS</p>
            <p className="text-white/40 text-sm leading-relaxed">
              Soshanguve's home of loaded kotas, stacked dagwoods & crispy wings. 
              Township flavour, world-class heat.
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[#FF4D00] font-bold tracking-[0.2em] uppercase text-xs mb-6">
              Find Us
            </p>
            <div className="space-y-4">
              {LINKS.map((link) => (
                <div key={link.label} className="flex items-center gap-3">
                  <link.icon className="w-4 h-4 text-[#FF4D00] flex-shrink-0" />
                  <span className="text-white/50 text-sm">{link.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social / CTA */}
          <div>
            <p className="text-[#FF4D00] font-bold tracking-[0.2em] uppercase text-xs mb-6">
              Follow The Heat
            </p>
            <p className="text-white/40 text-sm mb-6 leading-relaxed">
              Follow us on socials for daily specials, new menu drops, 
              and the freshest food content in Soshanguve.
            </p>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-white/70 hover:text-[#FF4D00] transition-colors text-sm"
              whileHover={{ x: 4 }}
            >
              <Instagram className="w-4 h-4" />
              @lamakhosi_fastfoods
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © 2026 La-Makhosi Fast Foods. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Made with 🔥 in Soshanguve, South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
