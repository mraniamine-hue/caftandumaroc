"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, Menu, X, ChevronDown, User, LogIn, Globe } from "lucide-react";
import { CATEGORIES, CITIES } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-gradient-to-b from-black/70 to-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group shrink-0">
              <span
                className="text-xl lg:text-2xl font-light tracking-[0.08em] transition-all duration-300 group-hover:tracking-[0.12em]"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: "#FAFAFA" }}
              >
                CAFTAN
              </span>
              <span
                className="text-[0.6rem] tracking-[0.4em] uppercase font-medium"
                style={{ color: "#C9A84C", fontFamily: "'Inter', sans-serif" }}
              >
                DU MAROC
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {/* Annuaire with mega-menu */}
              <div
                className="relative"
                onMouseEnter={() => setDirectoryOpen(true)}
                onMouseLeave={() => setDirectoryOpen(false)}
              >
                <button
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#FAFAFA]/80 hover:text-[#C9A84C] transition-colors tracking-wide"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Annuaire
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${directoryOpen ? "rotate-180" : ""}`}
                    style={{ color: "#C9A84C" }}
                  />
                </button>

                {/* Mega Menu */}
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 w-[680px] pt-3 transition-all duration-300 ${
                    directoryOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="bg-[#111111] border border-[#C9A84C]/15 shadow-[0_20px_60px_rgba(0,0,0,0.8)] p-6">
                    {/* Gold top line */}
                    <div className="divider-gold mb-5" />

                    <div className="grid grid-cols-2 gap-6">
                      {/* Categories */}
                      <div>
                        <p className="section-label mb-4">Catégories</p>
                        <div className="grid grid-cols-2 gap-1">
                          {CATEGORIES.slice(0, 10).map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/directory/${cat.id}`}
                              className="flex items-center justify-between px-3 py-2 text-xs text-[#FAFAFA]/70 hover:text-[#C9A84C] hover:bg-[#C9A84C]/5 transition-all group"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              <span>{cat.label}</span>
                              <span className="text-[#C9A84C]/40 group-hover:text-[#C9A84C]/70 text-[10px]">{cat.count}</span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/directory"
                          className="flex items-center gap-2 mt-3 px-3 text-xs font-semibold tracking-widest uppercase text-[#C9A84C] hover:text-[#E8C97A] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Voir toutes les catégories →
                        </Link>
                      </div>

                      {/* Cities */}
                      <div>
                        <p className="section-label mb-4">Villes</p>
                        <div className="flex flex-col gap-1">
                          {CITIES.map((city) => (
                            <Link
                              key={city.id}
                              href={`/directory/city/${city.id}`}
                              className="flex items-center gap-3 px-3 py-2 text-xs text-[#FAFAFA]/70 hover:text-[#C9A84C] hover:bg-[#C9A84C]/5 transition-all"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              <span>{city.flag}</span>
                              <span>{city.label}</span>
                              <span className="text-[#C9A84C]/40 text-[10px] ml-auto">{city.country}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="divider-gold mt-5 mb-4" />
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] text-[#FAFAFA]/30" style={{ fontFamily: "'Inter', sans-serif" }}>
                        +2 000 professionnels dans 40 pays
                      </p>
                      <Link
                        href="/register"
                        className="text-[11px] font-semibold text-[#C9A84C] hover:text-[#E8C97A] transition-colors tracking-widest uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Créer votre profil →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {[
                { label: "Événements", href: "/events" },
                { label: "Magazine", href: "/magazine" },
                { label: "À propos", href: "/about" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-[#FAFAFA]/80 hover:text-[#C9A84C] transition-colors tracking-wide"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 text-[#FAFAFA]/60 hover:text-[#C9A84C] transition-colors"
                aria-label="Rechercher"
              >
                <Search size={18} />
              </button>

              {/* Language */}
              <button
                className="hidden lg:flex items-center gap-1 p-2.5 text-[#FAFAFA]/60 hover:text-[#C9A84C] transition-colors text-xs tracking-widest uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <Globe size={14} />
                FR
              </button>

              {/* Login */}
              <Link
                href="/login"
                className="hidden lg:flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#FAFAFA]/80 hover:text-[#C9A84C] transition-colors border border-transparent hover:border-[#C9A84C]/30"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <LogIn size={15} />
                Connexion
              </Link>

              {/* Register CTA */}
              <Link
                href="/register"
                className="hidden lg:block btn-gold px-5 py-2.5 text-xs font-semibold tracking-widest uppercase rounded-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Créer un profil
              </Link>

              {/* Mobile burger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 text-[#FAFAFA]/80 hover:text-[#C9A84C] transition-colors"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar — expanded */}
        <div
          className={`border-t border-[#C9A84C]/10 transition-all duration-400 overflow-hidden ${
            searchOpen ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A84C]/60" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un styliste, mannequin, photographe, ville..."
                className="w-full bg-[#111111] border border-[#C9A84C]/20 pl-11 pr-12 py-3 text-sm text-[#FAFAFA] placeholder-[#FAFAFA]/30 outline-none focus:border-[#C9A84C]/50 transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FAFAFA]/40 hover:text-[#FAFAFA]/80"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-400 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-80 bg-[#0A0A0A] border-l border-[#C9A84C]/15 flex flex-col transition-transform duration-400 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 h-16 border-b border-[#C9A84C]/10">
            <span
              className="text-base font-light tracking-[0.15em]"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#C9A84C" }}
            >
              MENU
            </span>
            <button onClick={() => setMobileOpen(false)} className="text-[#FAFAFA]/60 hover:text-[#C9A84C]">
              <X size={20} />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 px-6 py-8 flex flex-col gap-1 overflow-y-auto">
            <Link
              href="/directory"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-light text-[#FAFAFA]/80 hover:text-[#C9A84C] border-b border-[#C9A84C]/10 transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}
            >
              Annuaire
            </Link>
            <Link
              href="/events"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-light text-[#FAFAFA]/80 hover:text-[#C9A84C] border-b border-[#C9A84C]/10 transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}
            >
              Événements
            </Link>
            <Link
              href="/magazine"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-light text-[#FAFAFA]/80 hover:text-[#C9A84C] border-b border-[#C9A84C]/10 transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}
            >
              Magazine
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-light text-[#FAFAFA]/80 hover:text-[#C9A84C] border-b border-[#C9A84C]/10 transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}
            >
              À propos
            </Link>

            {/* Categories */}
            <div className="mt-4">
              <p className="section-label mb-3">Catégories</p>
              <div className="grid grid-cols-2 gap-1">
                {CATEGORIES.slice(0, 8).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/directory/${cat.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 text-xs text-[#FAFAFA]/60 hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Bottom CTA */}
          <div className="px-6 pb-8 flex flex-col gap-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="btn-ghost-gold py-3 text-center text-xs tracking-widest uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Connexion
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="btn-gold py-3 text-center text-xs tracking-widest uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Créer un profil
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
