import { useState } from "react";
import { ArrowDown, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const waHref = buildGeneralWhatsAppUrl();

  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[#052E16] text-white"
    >
      {/* Background Photo */}
      {!imgError && (
        <img
          src={storeConfig.heroImage}
          alt={`Hidangan lengkap ${storeConfig.name}`}
          onError={() => setImgError(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      )}

      {/* Deep Green Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#052E16]/90 via-[#052E16]/75 to-[#14532D]/70"
      />

      {/* Subtle Leaf Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#16A34A]/20 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Halal & Fresh Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCFCE7]/30 bg-[#DCFCE7]/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#DCFCE7] backdrop-blur-sm sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-[#4ADE80]" />
            <span>100% Halal • Masak Segar Setiap Hari</span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Cita Rasa Otentik Minang, Langsung ke Meja Anda.
          </h1>

          {/* Subheadline */}
          <p className="mt-4 text-base leading-relaxed text-[#DCFCE7]/90 sm:mt-5 sm:text-lg">
            Sajian rendang empuk, gulai gurih, dan sambal ijo segar. Pesan
            porsi harian maupun nasi kotak langsung lewat WhatsApp.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#052E16]/40 transition-all hover:bg-[#15803D] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#DCFCE7] focus:ring-offset-2 focus:ring-offset-[#052E16] sm:text-base"
            >
              <span>Lihat Menu</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/85 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#14532D] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#052E16] sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>

          {/* Compact Trust Info Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 text-xs font-medium text-[#DCFCE7]/90 sm:text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#4ADE80]" />
              <span>{storeConfig.openHours}</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#4ADE80]" />
              <span>Dapur Keluarga Pak Ruslan Sejak {storeConfig.establishedYear}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
