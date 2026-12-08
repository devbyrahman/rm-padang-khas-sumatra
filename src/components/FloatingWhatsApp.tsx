import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const waHref = buildGeneralWhatsAppUrl(
    `Halo ${storeConfig.name}, saya ingin bertanya tentang menu yang tersedia / pesan nasi kotak.`
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat WhatsApp dengan ${storeConfig.name}`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#052E16]/25 transition-all hover:bg-[#1DA851] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#14532D] focus:ring-offset-2 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">Tanya &amp; Pesan WA</span>
    </a>
  );
}
