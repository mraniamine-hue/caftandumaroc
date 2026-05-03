"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import ProfileCard from "@/components/profile/ProfileCard";
import { MOCK_PROFILES } from "@/lib/constants";

export default function FeaturedProfiles() {
  const featured = MOCK_PROFILES.filter((p) => p.isFeatured);
  const standard = MOCK_PROFILES.filter((p) => !p.isFeatured);

  return (
    <section className="py-20 lg:py-28 bg-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Sparkles size={14} className="text-[#C9A84C]" />
              <span className="section-label">Profils mis en avant</span>
            </div>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#FAFAFA]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Talents{" "}
              <span className="text-gold-gradient italic">Featured</span>
            </h2>
          </div>
          <Link
            href="/directory"
            className="btn-ghost-gold px-6 py-3 text-xs tracking-widest uppercase self-start sm:self-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Voir tous les profils →
          </Link>
        </div>

        {/* Featured cards — large */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {featured.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} variant="featured" />
          ))}
        </div>

        {/* Standard cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {standard.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} variant="standard" />
          ))}
        </div>
      </div>
    </section>
  );
}
