import {
  BadgePercent,
  Clock,
  Flame,
  HeartHandshake,
  MapPin,
  PackageCheck,
} from "lucide-react";
import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const highlights = [
  {
    title: "Bumbu Rempah Asli Sumatra",
    description:
      "Racikan bumbu otentik khas Sumatra dengan santan segar pilihan sehingga rendang, gulai, dan balado terasa kaya rasa.",
    icon: Flame,
  },
  {
    title: "Dapur Keluarga Sejak 2021",
    description:
      "Dikelola langsung oleh Pak Ruslan bersama istri dan kedua anaknya dengan menjaga kebersihan dan kesegaran masakan setiap hari.",
    icon: HeartHandshake,
  },
  {
    title: "Harga Ramah & Porsi Puas",
    description:
      "Pilihan menu lengkap mulai dari Rp 1.000-an untuk gorengan hingga paket nasi rendang, ayam, dan aneka ikan segar mulai Rp 13.000.",
    icon: BadgePercent,
  },
  {
    title: "Terima Pesanan Box & Acara",
    description:
      "Tersedia pengemasan rapi dengan sterofom maupun box nasi kotak untuk kebutuhan kantor, syukuran, atau acara keluarga.",
    icon: PackageCheck,
  },
];

export function AboutSection() {
  const cateringWaHref = buildGeneralWhatsAppUrl(
    `Halo ${storeConfig.name}, saya ingin menanyakan paket Nasi Kotak (Box) / pesanan acara. Bisa dibantu info menunya?`
  );

  return (
    <section id="tentang-kami" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Cerita Singkat & Info Operasional */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              Tentang Kami • Sejak {storeConfig.establishedYear}
            </span>

            <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[#052E16] sm:text-3xl">
              Kehangatan Masakan Keluarga Pak Ruslan untuk Anda
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              {storeConfig.story}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {storeConfig.cateringNote}
            </p>

            {/* Operational Box */}
            <div className="mt-6 rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-5">
              <div className="space-y-3 text-sm text-[#052E16]">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#166534]" />
                  <div>
                    <p className="font-bold text-[#14532D]">Jam Operasional</p>
                    <p className="text-[#475569]">{storeConfig.openHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#166534]" />
                  <div>
                    <p className="font-bold text-[#14532D]">Lokasi Warung</p>
                    <p className="text-[#475569]">{storeConfig.address}</p>
                  </div>
                </div>
              </div>

              <a
                href={cateringWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Tanya Paket Nasi Kotak</span>
              </a>
            </div>
          </div>

          {/* 4 Kartu Highlight Keunggulan */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {highlights.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-6 transition-all hover:border-[#166534]/30 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-sans text-base font-bold text-[#052E16] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
