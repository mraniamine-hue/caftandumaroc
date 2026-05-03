"use client";

import Link from "next/link";
import { Calendar, MapPin, Users, ArrowRight, Zap } from "lucide-react";
import { MOCK_EVENTS } from "@/lib/constants";

export default function EventsSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0D0D0D]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Zap size={14} className="text-[#C9A84C]" />
              <span className="section-label">Événements</span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#FAFAFA]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Prochains{" "}
              <span className="text-gold-gradient italic">défilés</span>
            </h2>
          </div>
          <Link
            href="/events"
            className="btn-ghost-gold px-6 py-3 text-xs tracking-widest uppercase self-start sm:self-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Tous les événements →
          </Link>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_EVENTS.map((event) => (
            <Link key={event.id} href={`/events/${event.slug}`} className="group block">
              <article className="relative overflow-hidden bg-[#111111] border border-[#2D2D2D] hover:border-[#C9A84C]/30 card-hover">

                {/* Cover */}
                <div className="relative h-56 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={event.cover}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 img-overlay" />
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

                  {/* Upcoming badge */}
                  {event.isUpcoming && (
                    <div className="absolute top-4 left-4">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-widest uppercase px-3 py-1.5 bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] backdrop-blur-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
                        À venir
                      </span>
                    </div>
                  )}

                  {/* City */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <h3
                      className="text-xl font-medium text-white group-hover:text-[#E8C97A] transition-colors"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {event.title}
                    </h3>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="grid grid-cols-3 gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Calendar size={11} className="text-[#C9A84C]/70" />
                        <span className="text-[9px] tracking-widest uppercase text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>Date</span>
                      </div>
                      <p className="text-xs font-medium text-[#FAFAFA]/80" style={{ fontFamily: "'Inter', sans-serif" }}>{event.date}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <MapPin size={11} className="text-[#C9A84C]/70" />
                        <span className="text-[9px] tracking-widest uppercase text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>Lieu</span>
                      </div>
                      <p className="text-xs font-medium text-[#FAFAFA]/80 truncate" style={{ fontFamily: "'Inter', sans-serif" }}>{event.city}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Users size={11} className="text-[#C9A84C]/70" />
                        <span className="text-[9px] tracking-widest uppercase text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>Designers</span>
                      </div>
                      <p className="text-xs font-medium text-[#FAFAFA]/80" style={{ fontFamily: "'Inter', sans-serif" }}>{event.designerCount}</p>
                    </div>
                  </div>

                  <p
                    className="text-[11px] text-[#FAFAFA]/40 mb-4 truncate"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {event.venue}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[#2D2D2D]">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-[#FAFAFA]/40 tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {event.country}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => e.preventDefault()}
                        className="btn-ghost-gold px-4 py-2 text-[10px] tracking-widest uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Candidature
                      </button>
                      <span className="text-[#C9A84C] group-hover:translate-x-1 transition-transform">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Cities strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {["Paris", "Montréal", "Casablanca", "Dubai", "Bruxelles", "Rabat", "Londres", "Amsterdam"].map((city) => (
            <span key={city} className="chip">{city}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
