"use client";

import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";

const CATEGORY_IMAGES: Record<string, string> = {
  stylists: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75",
  models: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=75",
  negafas: "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=400&q=75",
  photographers: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=75",
  makeup: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=75",
  influencers: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=75",
  designers: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=75",
  boutiques: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=75",
};

export default function CategoriesSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0D0D0D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#C9A84C]/40" />
            <span className="section-label">Explorer par catégorie</span>
            <div className="w-8 h-px bg-[#C9A84C]/40" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-light text-[#FAFAFA]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Tous les{" "}
            <span className="text-gold-gradient italic">professionnels</span>
          </h2>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
          {CATEGORIES.map((cat, index) => {
            const img = CATEGORY_IMAGES[cat.id];
            return (
              <Link
                key={cat.id}
                href={`/directory/${cat.id}`}
                className="group relative overflow-hidden bg-[#111111] border border-[#2D2D2D] hover:border-[#C9A84C]/40 transition-all duration-400 card-hover"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Background image */}
                {img ? (
                  <div className="relative h-36 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={cat.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-transparent" />
                  </div>
                ) : (
                  <div className="h-36 bg-gradient-to-br from-[#1A1A1A] to-[#111111]" />
                )}

                {/* Content */}
                <div className="relative p-4 -mt-8">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3
                        className="text-base font-medium text-[#FAFAFA] group-hover:text-[#E8C97A] transition-colors mb-1"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {cat.label}
                      </h3>
                      <p
                        className="text-[10px] text-[#FAFAFA]/40"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {cat.count} profils
                      </p>
                    </div>
                    <span className="text-[#C9A84C]/30 group-hover:text-[#C9A84C] transition-colors text-sm mt-1">
                      →
                    </span>
                  </div>
                </div>

                {/* Gold accent on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            );
          })}
        </div>

        {/* Total CTA */}
        <div className="text-center mt-12">
          <p
            className="text-sm text-[#FAFAFA]/40 mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Plus de 2 000 professionnels vérifiés dans 40 pays
          </p>
          <Link
            href="/directory"
            className="btn-gold inline-flex items-center gap-3 px-8 py-4 text-xs tracking-widest uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Explorer l&apos;annuaire complet
          </Link>
        </div>
      </div>
    </section>
  );
}
