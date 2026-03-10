import React from "react";
import { Flame } from "lucide-react";

export default function HeatMeter({ level = 5, label = "Heat" }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] uppercase tracking-wider text-white/40 font-medium w-12">{label}</span>
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Flame
            key={i}
            className={`w-3 h-3 transition-colors ${
              i < level
                ? level >= 4
                  ? "text-[#FF0000]"
                  : level >= 2
                  ? "text-[#FF4D00]"
                  : "text-[#FFD700]"
                : "text-white/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
