"use client";

import Link from "next/link";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { MOCK_ARTICLES } from "@/lib/constants";

export default function MagazineSection() {
  const [main, ...rest] = MOCK_ARTICLES;

  return (
    <section className="py-20 lg:py-28 bg-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <BookOpen size={14} className="text-[#C9A84C]" />
              <span className="section-label">Magazine</span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#FAFAFA]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Actualités &{" "}
              <span className="text-gold-gradient italic">Tendances</span>
            </h2>
          </div>
          <Link
            href="/magazine"
            className="btn-ghost-gold px-6 py-3 text-xs tracking-widest uppercase self-start sm:self-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Tous les articles →
          </Link>
        </div>

        {/* Layout: main article + side articles */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Main article */}
          <Link href={`/magazine/${main.slug}`} className="lg:col-span-3 group block">
            <article className="relative overflow-hidden bg-[#111111] border border-[#2D2D2D] hover:border-[#C9A84C]/30 card-hover h-full">
              <div className="relative h-72 lg:h-80 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={main.cover}
                  alt={main.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 img-overlay" />
                <div className="absolute top-4 left-4">
                  <span className="chip">{main.category}</span>
                </div>
              </div>

              <div className="p-6">
                <h3
                  className="text-2xl lg:text-3xl font-medium text-[#FAFAFA] group-hover:text-[#E8C97A] transition-colors leading-tight mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {main.title}
                </h3>
                <p
                  className="text-sm text-[#FAFAFA]/55 leading-relaxed mb-5 line-clamp-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {main.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[11px] text-[#FAFAFA]/30" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <span>{main.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} /> {main.readTime}
                    </span>
                  </div>
                  <span className="text-[#C9A84C] group-hover:translate-x-1 transition-transform">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </article>
          </Link>

          {/* Side articles */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {rest.map((article) => (
              <Link key={article.id} href={`/magazine/${article.slug}`} className="group block flex-1">
                <article className="flex gap-4 bg-[#111111] border border-[#2D2D2D] hover:border-[#C9A84C]/30 card-hover p-4 h-full">
                  {/* Thumbnail */}
                  <div className="relative w-28 shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.cover}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <span className="chip text-[9px] mb-2">{article.category}</span>
                      <h4
                        className="text-sm font-medium text-[#FAFAFA] group-hover:text-[#E8C97A] transition-colors leading-snug line-clamp-2 mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}
                      >
                        {article.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-[#FAFAFA]/30" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <span>{article.date}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}

            {/* Newsletter mini-card */}
            <div className="bg-[#111111] border border-[#C9A84C]/20 p-5">
              <div className="divider-gold mb-4" />
              <p
                className="text-xs text-[#C9A84C] font-semibold tracking-widest uppercase mb-2"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Newsletter
              </p>
              <p
                className="text-sm text-[#FAFAFA]/60 mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Recevez les dernières tendances et actualités du caftan marocain.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 bg-[#0A0A0A] border border-[#2D2D2D] px-3 py-2 text-xs text-[#FAFAFA] placeholder-[#FAFAFA]/30 outline-none focus:border-[#C9A84C]/40 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                <button
                  className="btn-gold px-4 py-2 text-[10px] tracking-widest uppercase"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
