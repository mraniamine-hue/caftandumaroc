"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ChevronDown } from "lucide-react";
import { CATEGORIES, CITIES } from "@/lib/constants";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=85",
    title: "La référence mondiale",
    subtitle: "du caftan marocain",
  },
  {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=85",
    title: "Découvrez les talents",
    subtitle: "de la haute couture orientale",
  },
  {
    image: "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=1800&q=85",
    title: "Paris · Montréal · Dubai",
    subtitle: "une plateforme internationale",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [searchCategory, setSearchCategory] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background slideshow */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1500"
          style={{ opacity: current === i ? 1 : 0, transitionDuration: "1500ms" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0A0A0A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
        </div>
      ))}

      {/* Decorative gold lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent to-[#C9A84C]/20" />
        <div className="absolute top-0 right-1/4 w-px h-24 bg-gradient-to-b from-transparent to-[#C9A84C]/15" />
        <div className="absolute bottom-48 left-8 w-16 h-px bg-gradient-to-r from-[#C9A84C]/30 to-transparent" />
        <div className="absolute bottom-48 right-8 w-16 h-px bg-gradient-to-l from-[#C9A84C]/30 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        {/* Label */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-12 h-px bg-[#C9A84C]/50" />
          <span className="section-label">Plateforme Internationale</span>
          <div className="w-12 h-px bg-[#C9A84C]/50" />
        </div>

        {/* Main headline */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.9] tracking-tight mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          <span className="block text-white">
            {HERO_SLIDES[current].title}
          </span>
          <span className="block text-gold-gradient italic mt-2">
            {HERO_SLIDES[current].subtitle}
          </span>
        </h1>

        {/* Subline */}
        <p
          className="text-base sm:text-lg text-[#FAFAFA]/60 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Stylistes, mannequins, photographes, negafas, créateurs — trouvez les meilleurs talents de la mode marocaine à travers le monde.
        </p>

        {/* Search bar */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex flex-col sm:flex-row gap-0 border border-[#C9A84C]/30 bg-black/60 backdrop-blur-md glow-gold">
            {/* Category select */}
            <div className="relative flex-1 border-r border-[#C9A84C]/20">
              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="w-full bg-transparent px-5 py-4 text-sm text-[#FAFAFA]/70 outline-none cursor-pointer appearance-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <option value="" className="bg-[#111]">Toutes catégories</option>
                {CATEGORIES.slice(0, 8).map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#111]">{c.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C9A84C]/50 pointer-events-none" />
            </div>

            {/* City select */}
            <div className="relative sm:w-44 border-r border-[#C9A84C]/20">
              <select
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full bg-transparent px-5 py-4 text-sm text-[#FAFAFA]/70 outline-none cursor-pointer appearance-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <option value="" className="bg-[#111]">Toutes villes</option>
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#111]">{c.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C9A84C]/50 pointer-events-none" />
            </div>

            {/* Search button */}
            <Link
              href={`/directory${searchCategory ? `/${searchCategory}` : ""}${searchCity ? `/city/${searchCity}` : ""}`}
              className="btn-gold flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-widest uppercase whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <Search size={14} />
              Rechercher
            </Link>
          </div>

          {/* Quick filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/directory/${cat.id}`}
                className="chip text-[10px] hover:bg-[#C9A84C]/15 transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 sm:gap-16">
          {[
            { value: "2 000+", label: "Professionnels" },
            { value: "40+", label: "Pays" },
            { value: "8", label: "Villes" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl font-light text-gold-gradient mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {stat.value}
              </div>
              <div className="text-[10px] tracking-widest uppercase text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${
              i === current ? "w-8 h-px bg-[#C9A84C]" : "w-2 h-px bg-[#FAFAFA]/30 hover:bg-[#FAFAFA]/60"
            }`}
          />
        ))}
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[9px] tracking-[0.3em] uppercase text-[#FAFAFA]/30" style={{ fontFamily: "'Inter', sans-serif" }}>
          Découvrir
        </span>
        <ChevronDown size={16} className="text-[#C9A84C]/50" />
      </div>
    </section>
  );
}
