import { useState } from "react";
import { Menu, X } from "lucide-react";
import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Menu", href: "#menu" },
  { label: "Tentang Kami", href: "#tentang-kami" },
  { label: "Lokasi", href: "#lokasi" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const waHref = buildGeneralWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#166534]/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#beranda"
          className="flex min-w-0 items-center gap-2.5 text-[#14532D] transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14532D] text-[#DCFCE7] shadow-sm"
          >
            {/* Siluet atap bagonjong / daun pisang khas Minang */}
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 15c3-2 5-6 9-10 4 4 6 8 9 10M5 19h14M7 15v4m10-4v4"
              />
            </svg>
          </span>
          <span className="truncate font-display text-base font-bold tracking-tight text-[#14532D] sm:text-lg">
            {storeConfig.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#052E16]/80 transition-colors hover:text-[#166534]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#1DA851] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2 sm:px-4 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Pesan WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#166534]/20 bg-[#F0FDF4] text-[#14532D] transition-colors hover:bg-[#DCFCE7] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#166534]/10 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#052E16] transition-colors hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
