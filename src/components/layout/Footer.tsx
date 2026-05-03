import Link from "next/link";
import { Music2 } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#060606] border-t border-[#C9A84C]/10">

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <div
                className="text-2xl font-light tracking-[0.08em] text-[#FAFAFA] mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                CAFTAN
              </div>
              <div
                className="text-[0.6rem] tracking-[0.4em] uppercase font-medium"
                style={{ color: "#C9A84C", fontFamily: "'Inter', sans-serif" }}
              >
                DU MAROC
              </div>
            </div>
            <p
              className="text-xs text-[#FAFAFA]/40 leading-relaxed mb-6 max-w-[200px]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              La référence mondiale du caftan marocain et de la haute couture orientale.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { label: "IG", href: "#", title: "Instagram" },
                { label: "FB", href: "#", title: "Facebook" },
                { label: "TK", href: "#", title: "TikTok" },
              ].map(({ label, href, title }) => (
                <Link
                  key={title}
                  href={href}
                  aria-label={title}
                  className="w-8 h-8 flex items-center justify-center border border-[#2D2D2D] text-[#FAFAFA]/40 hover:border-[#C9A84C]/50 hover:text-[#C9A84C] transition-all text-[10px] font-semibold tracking-widest"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Annuaire */}
          <div>
            <p className="section-label mb-5">Annuaire</p>
            <ul className="flex flex-col gap-2">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/directory/${cat.id}`}
                    className="text-xs text-[#FAFAFA]/40 hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/directory"
                  className="text-xs text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Voir tout →
                </Link>
              </li>
            </ul>
          </div>

          {/* Villes */}
          <div>
            <p className="section-label mb-5">Villes</p>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Paris, France", href: "/directory/city/paris" },
                { label: "Montréal, Canada", href: "/directory/city/montreal" },
                { label: "Casablanca, Maroc", href: "/directory/city/casablanca" },
                { label: "Dubaï, UAE", href: "/directory/city/dubai" },
                { label: "Rabat, Maroc", href: "/directory/city/rabat" },
                { label: "Bruxelles, Belgique", href: "/directory/city/bruxelles" },
              ].map((city) => (
                <li key={city.href}>
                  <Link
                    href={city.href}
                    className="text-xs text-[#FAFAFA]/40 hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {city.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plateforme */}
          <div>
            <p className="section-label mb-5">Plateforme</p>
            <ul className="flex flex-col gap-2 mb-6">
              {[
                { label: "Magazine", href: "/magazine" },
                { label: "Événements", href: "/events" },
                { label: "Tarifs", href: "/pricing" },
                { label: "À propos", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FAFAFA]/40 hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              href="/register"
              className="btn-gold block text-center py-3 text-[10px] tracking-widest uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Créer un profil gratuit
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#C9A84C]/8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-[10px] text-[#FAFAFA]/25"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            © 2025 Caftan Du Maroc · Tous droits réservés
          </p>
          <div className="flex items-center gap-5">
            {["Mentions légales", "Confidentialité", "CGU"].map((link) => (
              <Link
                key={link}
                href="#"
                className="text-[10px] text-[#FAFAFA]/25 hover:text-[#C9A84C]/60 transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
