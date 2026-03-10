import React, { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import HeatMeter from "./HeatMeter";

export default function MenuCard({ item, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative flex-shrink-0 w-[300px] md:w-[360px] group cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#1A1A1A]">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          animate={{
            scale: hovered ? 1.08 : 1,
            filter: hovered ? "saturate(1.3) brightness(1.1)" : "saturate(1) brightness(1)",
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent" />

        {/* Hot badge */}
        {item.hot && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-[#FF0000] text-white font-bold border-none px-3 py-1 text-[10px] tracking-wider uppercase">
              🔥 HOT
            </Badge>
          </div>
        )}

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-[#FFD700] font-bold text-2xl md:text-3xl mb-1">
            R{item.price}
          </p>
          <h3 className="text-white font-black text-lg md:text-xl uppercase tracking-tight leading-tight">
            {item.name}
          </h3>
          <p className="text-white/50 text-sm mt-1 leading-snug line-clamp-2">
            {item.description}
          </p>
          <div className="flex gap-4 mt-3">
            <HeatMeter level={item.heat} label="Heat" />
            <HeatMeter level={item.crunch} label="Crunch" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
