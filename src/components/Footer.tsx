import { Clock, MapPin } from "lucide-react";
import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#14532D] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Identitas Warung */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white">
              {storeConfig.name}
            </p>
            <p className="mt-2 text-sm font-medium text-[#DCFCE7]">
              {storeConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#DCFCE7]/80">
              Menyajikan hidangan Minang halal dengan bumbu rempah pilihan,
              dimasak segar setiap hari untuk makan di tempat, bungkus, dan nasi
              kotak acara.
            </p>
          </div>

          {/* Navigasi Cepat */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#DCFCE7]">
              Navigasi Cepat
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#DCFCE7]/85">
              <li>
                <a href="#beranda" className="transition-colors hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Katalog Menu
                </a>
              </li>
              <li>
                <a
                  href="#tentang-kami"
                  className="transition-colors hover:text-white"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#lokasi" className="transition-colors hover:text-white">
                  Lokasi &amp; Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Jam Buka & Kontak */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#DCFCE7]">
              Operasional &amp; Pemesanan
            </h3>
            <div className="mt-3 space-y-2.5 text-sm text-[#DCFCE7]/85">
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                <span>{storeConfig.openHours}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                <span>{storeConfig.address}</span>
              </p>
            </div>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1DA851]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-xs text-[#DCFCE7]/75 sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear} {storeConfig.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Pesan praktis langsung via WhatsApp • 100% Halal</p>
        </div>
      </div>
    </footer>
  );
}
