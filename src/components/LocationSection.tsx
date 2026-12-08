import { Clock, ExternalLink, MapPin, Navigation, Phone, ShoppingBag } from "lucide-react";
import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function LocationSection() {
  const activeDeliveryChannels = storeConfig.deliveryChannels.filter(
    (ch) => ch.enabled
  );

  return (
    <section id="lokasi" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
            Lokasi &amp; Kontak
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-[#052E16] sm:text-4xl">
            Kunjungi Warung Kami atau Pesan dari Mana Saja
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
            Mampir langsung untuk menikmati lauk hangat baru matang, atau pesan
            lewat WhatsApp dan layanan pesan-antar favorit Anda.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Info Kontak & Alamat */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-[#14532D]">
                    Alamat Lengkap
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#052E16]">
                    {storeConfig.address}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">
                    Patokan: {storeConfig.landmark}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-[#14532D]">
                    Jam Buka
                  </h3>
                  <p className="mt-1 text-sm text-[#052E16]">
                    {storeConfig.openHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-[#14532D]">
                    WhatsApp Pemesanan
                  </h3>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#15803D] hover:underline"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>{storeConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Kanal Pemesanan Lain (Opsional) */}
              {activeDeliveryChannels.length > 0 && (
                <div className="border-t border-[#DCFCE7] pt-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14532D]">
                    <ShoppingBag className="h-4 w-4 text-[#166534]" />
                    <span>Tersedia Juga di Aplikasi Pesan-Antar</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeDeliveryChannels.map((channel) => (
                      <a
                        key={channel.id}
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#166534]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#14532D] transition-colors hover:border-[#166534] hover:bg-[#DCFCE7]"
                      >
                        <span>{channel.name}</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tombol Buka di Google Maps */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={storeConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#15803D]"
              >
                <Navigation className="h-4 w-4" />
                <span>Buka di Google Maps</span>
              </a>

              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1DA851]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat WA</span>
              </a>
            </div>
          </div>

          {/* Responsive Google Maps Embed */}
          <div className="overflow-hidden rounded-2xl border border-[#166534]/15 bg-[#DCFCE7]/40 shadow-xs lg:col-span-7">
            <iframe
              title={`Peta lokasi ${storeConfig.name}`}
              src={storeConfig.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-96 lg:h-full lg:min-h-[380px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
