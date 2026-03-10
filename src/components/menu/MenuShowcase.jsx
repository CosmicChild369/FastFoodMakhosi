import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import MenuCard from "./MenuCard";

const MENU_ITEMS = [
  {
    name: "The Street Kota",
    description: "Classic sephatlho loaded with chakalaka, fresh tomato, lettuce & our signature township sauce",
    price: 45,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/857f4f2a4_kota1.jpeg",
    heat: 3,
    crunch: 4,
    hot: false,
  },
  {
    name: "The Full-House Kota",
    description: "Loaded sephatlho with polony, cheese melt, atchar, chakalaka, egg, russian & golden chips stacked high",
    price: 65,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/ad3823b52_kota2.jpeg",
    heat: 4,
    crunch: 5,
    hot: true,
  },
  {
    name: "Makhosi Grilled Kota",
    description: "Toasted quarter loaf with grilled beef patty, crispy chips, cheese, tomato sauce & South African flag pride",
    price: 70,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/e66c835be_kota3.jpeg",
    heat: 3,
    crunch: 5,
    hot: true,
  },
  {
    name: "The Crispy Kota",
    description: "Golden-toasted bread stuffed with crispy polony, chips, melted cheese, caramelised onion & tangy sauce",
    price: 60,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/b5d9b1312_kota4.jpeg",
    heat: 2,
    crunch: 5,
    hot: false,
  },
  {
    name: "Fresh From The Kitchen",
    description: "Made to order, watched by hand — every kota built fresh with love straight from our prep station",
    price: 75,
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69af1f45287a44042d7afa2a/6e2c4ca86_kotaMaking.jpeg",
    heat: 4,
    crunch: 4,
    hot: true,
  },
];

export default function MenuShowcase() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = 380;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="menu" className="relative bg-[#0A0A0A] py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF4D00]/30 to-transparent" />
      <motion.p
        className="absolute -left-4 top-20 text-[200px] md:text-[300px] font-black text-white/[0.02] leading-none select-none pointer-events-none"
        initial={{ x: -100 }}
        whileInView={{ x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        MENU
      </motion.p>

      {/* Header */}
      <div className="px-6 md:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#FF4D00] font-bold tracking-[0.3em] uppercase text-xs mb-3">
            What We Serve
          </p>
          <div className="flex items-end justify-between">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-none">
              THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FF4D00]">MENU</span>
            </h2>
            <div className="hidden md:flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("left")}
                className="rounded-full border-white/10 text-white hover:bg-white/10 hover:text-white bg-transparent"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll("right")}
                className="rounded-full border-white/10 text-white hover:bg-white/10 hover:text-white bg-transparent"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Horizontal scroll cards */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto px-6 md:px-12 pb-6 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {MENU_ITEMS.map((item, i) => (
          <MenuCard key={item.name} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
