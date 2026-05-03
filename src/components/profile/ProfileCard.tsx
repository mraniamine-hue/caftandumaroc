"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, Camera, MessageCircle, Heart, Award, CheckCircle2, Sparkles } from "lucide-react";
import { useState } from "react";

interface Profile {
  id: string;
  username: string;
  name: string;
  category: string;
  categoryId: string;
  city: string;
  country: string;
  avatar: string;
  cover: string;
  bio: string;
  isPremium: boolean;
  isFeatured: boolean;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  specialties: string[];
  instagram?: string;
  portfolioCount: number;
}

interface ProfileCardProps {
  profile: Profile;
  variant?: "standard" | "featured" | "compact";
}

export default function ProfileCard({ profile, variant = "standard" }: ProfileCardProps) {
  const [favorited, setFavorited] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (variant === "featured") {
    return <ProfileCardFeatured profile={profile} />;
  }

  if (variant === "compact") {
    return <ProfileCardCompact profile={profile} />;
  }

  return (
    <Link href={`/profile/${profile.username}`} className="block group">
      <article className="relative bg-[#111111] border border-[#2D2D2D] hover:border-[#C9A84C]/30 card-hover overflow-hidden">

        {/* Cover image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={imgError ? `https://picsum.photos/seed/${profile.id}/400/200` : profile.cover}
            alt={`${profile.name} cover`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 img-overlay" />

          {/* Badges top right */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
            {profile.isFeatured && (
              <span className="badge-premium flex items-center gap-1">
                <Sparkles size={8} />
                Featured
              </span>
            )}
            {profile.isPremium && !profile.isFeatured && (
              <span className="badge-premium">Premium</span>
            )}
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setFavorited(!favorited);
            }}
            className={`absolute top-3 left-3 p-1.5 rounded-full transition-all duration-300 ${
              favorited
                ? "bg-[#C9A84C] text-[#0A0A0A]"
                : "bg-black/40 text-white/60 hover:bg-black/60 hover:text-white"
            }`}
          >
            <Heart size={13} fill={favorited ? "currentColor" : "none"} />
          </button>

          {/* Category chip bottom left */}
          <div className="absolute bottom-3 left-3">
            <span className="chip text-[10px]">{profile.category}</span>
          </div>
        </div>

        {/* Avatar overlapping cover */}
        <div className="relative px-4 pb-4">
          <div className="flex items-end justify-between -mt-8 mb-3">
            <div className="relative">
              <div className={`w-16 h-16 rounded-full overflow-hidden border-2 ${profile.isPremium ? "border-[#C9A84C]" : "border-[#2D2D2D]"} bg-[#1A1A1A]`}>
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                  onError={() => {}}
                />
              </div>
              {profile.isVerified && (
                <CheckCircle2
                  size={16}
                  className="absolute -bottom-0.5 -right-0.5 text-[#C9A84C] bg-[#111111] rounded-full"
                  fill="#C9A84C"
                  color="#0A0A0A"
                />
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-1">
              <Star size={12} fill="#C9A84C" color="#C9A84C" />
              <span className="text-xs font-semibold text-[#FAFAFA]" style={{ fontFamily: "'Inter', sans-serif" }}>
                {profile.rating}
              </span>
              <span className="text-[10px] text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>
                ({profile.reviewCount})
              </span>
            </div>
          </div>

          {/* Name & location */}
          <h3
            className="text-lg font-medium text-[#FAFAFA] group-hover:text-[#E8C97A] transition-colors leading-tight mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {profile.name}
          </h3>

          <div className="flex items-center gap-1.5 mb-3">
            <MapPin size={11} className="text-[#C9A84C]/70 shrink-0" />
            <span className="text-[11px] text-[#FAFAFA]/50" style={{ fontFamily: "'Inter', sans-serif" }}>
              {profile.city}, {profile.country}
            </span>
          </div>

          {/* Specialties */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {profile.specialties.slice(0, 2).map((s) => (
              <span
                key={s}
                className="text-[10px] px-2 py-0.5 bg-[#1A1A1A] border border-[#2D2D2D] text-[#FAFAFA]/50"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {s}
              </span>
            ))}
            {profile.specialties.length > 2 && (
              <span
                className="text-[10px] px-2 py-0.5 text-[#C9A84C]/60"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                +{profile.specialties.length - 2}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-[#2D2D2D]">
            <div className="flex items-center gap-1 text-[10px] text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>
              <span className="font-semibold text-[#FAFAFA]/60">{profile.portfolioCount}</span> photos
            </div>

            <div className="flex items-center gap-2">
              {profile.instagram && (
                <button
                  onClick={(e) => e.preventDefault()}
                  className="text-[#FAFAFA]/30 hover:text-[#C9A84C] transition-colors"
                >
                  <Camera size={13} />
                </button>
              )}
              <button
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-widest uppercase border border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <MessageCircle size={10} />
                Contacter
              </button>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ─── Featured variant — wide card with large cover ─── */
function ProfileCardFeatured({ profile }: { profile: Profile }) {
  const [favorited, setFavorited] = useState(false);

  return (
    <Link href={`/profile/${profile.username}`} className="block group">
      <article className="relative overflow-hidden bg-[#111111] border border-[#C9A84C]/20 card-hover">
        {/* Large cover */}
        <div className="relative h-72 lg:h-80 overflow-hidden">
          <Image
            src={profile.cover}
            alt={`${profile.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 img-overlay" />

          {/* Gold accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

          {/* Favorite */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setFavorited(!favorited);
            }}
            className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
              favorited ? "bg-[#C9A84C] text-[#0A0A0A]" : "bg-black/50 text-white/60 hover:text-white"
            }`}
          >
            <Heart size={15} fill={favorited ? "currentColor" : "none"} />
          </button>

          {/* Featured badge */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="badge-premium flex items-center gap-1.5 text-[11px] px-3 py-1">
              <Award size={10} />
              Profil Mis en Avant
            </span>
          </div>

          {/* Bottom info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C9A84C] shadow-[0_0_20px_rgba(201,168,76,0.3)]">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={64}
                    height={64}
                    className="object-cover w-full h-full"
                  />
                </div>
                {profile.isVerified && (
                  <CheckCircle2
                    size={18}
                    className="absolute -bottom-1 -right-1 bg-[#111111] rounded-full"
                    fill="#C9A84C"
                    color="#0A0A0A"
                  />
                )}
              </div>

              {/* Name & meta */}
              <div className="flex-1 min-w-0">
                <h3
                  className="text-xl font-medium text-white group-hover:text-[#E8C97A] transition-colors mb-1 leading-tight"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {profile.name}
                </h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="chip text-[9px]">{profile.category}</span>
                  <div className="flex items-center gap-1">
                    <MapPin size={10} className="text-[#C9A84C]/70" />
                    <span className="text-[11px] text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {profile.city}, {profile.country}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={10} fill="#C9A84C" color="#C9A84C" />
                    <span className="text-[11px] font-semibold text-white/80" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {profile.rating} ({profile.reviewCount})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bio + actions */}
        <div className="p-5">
          <p
            className="text-sm text-[#FAFAFA]/60 leading-relaxed mb-4 line-clamp-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {profile.bio}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {profile.specialties.map((s) => (
              <span
                key={s}
                className="text-[10px] px-2.5 py-1 border border-[#C9A84C]/20 text-[#C9A84C]/70"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-[11px] text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>
              <span><span className="text-[#FAFAFA]/60 font-semibold">{profile.portfolioCount}</span> photos</span>
              {profile.instagram && (
                <span className="flex items-center gap-1">
                  <Camera size={10} />
                  {profile.instagram}
                </span>
              )}
            </div>
            <button
              onClick={(e) => e.preventDefault()}
              className="btn-gold px-5 py-2 text-[10px] tracking-widest uppercase flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <MessageCircle size={11} />
              Contacter
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* ─── Compact variant — list row ─── */
function ProfileCardCompact({ profile }: { profile: Profile }) {
  return (
    <Link href={`/profile/${profile.username}`} className="block group">
      <article className="flex items-center gap-4 p-4 bg-[#111111] border border-[#2D2D2D] hover:border-[#C9A84C]/30 transition-all duration-300">
        {/* Avatar */}
        <div className={`relative shrink-0 w-12 h-12 rounded-full overflow-hidden border ${profile.isPremium ? "border-[#C9A84C]" : "border-[#2D2D2D]"}`}>
          <Image src={profile.avatar} alt={profile.name} fill className="object-cover" sizes="48px" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h4
              className="text-sm font-medium text-[#FAFAFA] group-hover:text-[#C9A84C] transition-colors truncate"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {profile.name}
            </h4>
            {profile.isVerified && <CheckCircle2 size={12} fill="#C9A84C" color="#0A0A0A" />}
            {profile.isPremium && <span className="badge-premium text-[9px] px-1.5 py-0">Premium</span>}
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>
            <span>{profile.category}</span>
            <span>·</span>
            <span>{profile.city}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="hidden sm:flex items-center gap-1 shrink-0">
          <Star size={10} fill="#C9A84C" color="#C9A84C" />
          <span className="text-xs text-[#FAFAFA]/60" style={{ fontFamily: "'Inter', sans-serif" }}>{profile.rating}</span>
        </div>

        {/* Arrow */}
        <span className="text-[#C9A84C]/30 group-hover:text-[#C9A84C] transition-colors text-sm">→</span>
      </article>
    </Link>
  );
}
