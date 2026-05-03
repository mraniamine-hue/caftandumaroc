"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const PLANS = [
  {
    id: "free",
    name: "Gratuit",
    price: "0€",
    period: "pour toujours",
    description: "Commencez à vous faire connaître",
    features: [
      "Profil basique",
      "5 photos",
      "Visible dans l'annuaire",
      "Statistiques simples",
    ],
    cta: "Créer mon profil",
    href: "/register",
    highlight: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "29€",
    period: "par mois",
    description: "Pour les professionnels sérieux",
    features: [
      "Photos & vidéos illimitées",
      "Badge Premium vérifié",
      "Contacts illimités",
      "Position boostée ×4",
      "Import Instagram / Facebook",
      "Statistiques avancées",
    ],
    cta: "Commencer Premium",
    href: "/register?plan=premium",
    highlight: true,
  },
  {
    id: "featured",
    name: "Featured",
    price: "79€",
    period: "par mois",
    description: "Visibilité maximale",
    features: [
      "Tout Premium inclus",
      "Mise en avant Homepage",
      "Badge Featured",
      "1 article magazine/trimestre",
      "Support prioritaire",
      "Reporting mensuel",
    ],
    cta: "Devenir Featured",
    href: "/register?plan=featured",
    highlight: false,
  },
];

export default function JoinSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#C9A84C]/40" />
            <span className="section-label">Rejoindre la plateforme</span>
            <div className="w-8 h-px bg-[#C9A84C]/40" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-light text-[#FAFAFA] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Inscription{" "}
            <span className="text-gold-gradient italic">toujours gratuite</span>
          </h2>
          <p
            className="text-sm text-[#FAFAFA]/50 max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Créez votre profil gratuitement. La visibilité premium est optionnelle.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-4xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col bg-[#111111] border transition-all duration-300 card-hover ${
                plan.highlight
                  ? "border-[#C9A84C]/50 shadow-[0_0_40px_rgba(201,168,76,0.1)]"
                  : "border-[#2D2D2D] hover:border-[#C9A84C]/30"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-px left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
              )}

              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="badge-premium px-4 py-1 text-[10px]">Plus populaire</span>
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                {/* Plan name */}
                <div className="mb-5">
                  <p
                    className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span
                      className="text-3xl font-light text-[#FAFAFA]"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#FAFAFA]/40" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#FAFAFA]/50" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {plan.description}
                  </p>
                </div>

                <div className="divider-gold mb-5" />

                {/* Features */}
                <ul className="flex flex-col gap-2.5 flex-1 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <CheckCircle2 size={13} className="text-[#C9A84C] shrink-0" />
                      <span className="text-xs text-[#FAFAFA]/70" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={plan.href}
                  className={`text-center py-3 px-6 text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
                    plan.highlight ? "btn-gold" : "btn-ghost-gold"
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom reassurance */}
        <div className="text-center mt-12">
          <p className="text-[11px] text-[#FAFAFA]/30" style={{ fontFamily: "'Inter', sans-serif" }}>
            Aucune carte bancaire requise pour le plan gratuit · Annulation à tout moment
          </p>
        </div>
      </div>
    </section>
  );
}
