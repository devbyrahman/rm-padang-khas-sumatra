import { useState } from "react";
import { Flame, Sparkles, Star } from "lucide-react";
import { MenuBadge, MenuItem } from "../data/menuData";
import {
  buildProductWhatsAppUrl,
  formatPriceDisplay,
} from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface MenuCardProps {
  item: MenuItem;
}

const FALLBACK_IMAGE = "/images/fallback-padang.svg";

function BadgeChip({ badge }: { badge: MenuBadge }) {
  if (badge === "Best Seller") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#14532D] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
        <Star className="h-3 w-3 fill-[#DCFCE7] text-[#DCFCE7]" />
        {badge}
      </span>
    );
  }

  if (badge === "Pedas") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#052E16]/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#DCFCE7] shadow-sm">
        <Flame className="h-3 w-3 text-[#4ADE80]" />
        {badge}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#166534]/20 bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#14532D] shadow-sm">
      <Sparkles className="h-3 w-3 text-[#166534]" />
      {badge}
    </span>
  );
}

export function MenuCard({ item }: MenuCardProps) {
  const [imgSrc, setImgSrc] = useState(item.image);
  const priceLabel = formatPriceDisplay(item.price, item.maxPrice);
  const unitLabel = item.unit ?? "porsi";

  const handleImageError = () => {
    if (imgSrc !== FALLBACK_IMAGE) {
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  const cardInner = (
    <>
      {/* Foto Makanan 4:3 */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCFCE7]/50">
        <img
          src={imgSrc}
          alt={item.name}
          loading="lazy"
          onError={handleImageError}
          className={`h-full w-full object-cover transition-transform duration-300 ${
            item.isAvailable ? "group-hover:scale-105" : "grayscale-[35%]"
          }`}
        />

        {/* Badge Opsional */}
        {item.badge && (
          <div className="absolute left-3 top-3 z-10">
            <BadgeChip badge={item.badge} />
          </div>
        )}

        {/* Overlay Habis */}
        {!item.isAvailable && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#052E16]/65 backdrop-blur-[1px]">
            <span className="rounded-full border border-white/40 bg-white/95 px-5 py-1.5 text-sm font-extrabold uppercase tracking-wider text-[#052E16] shadow-md">
              Habis
            </span>
          </div>
        )}
      </div>

      {/* Konten Kartu */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
            {item.category}
          </span>

          <h3
            className={`mt-1 font-sans text-base font-bold leading-snug sm:text-lg ${
              item.isAvailable
                ? "text-[#052E16] group-hover:text-[#14532D]"
                : "text-[#475569]"
            }`}
          >
            {item.name}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
            {item.description}
          </p>
        </div>

        <div className="mt-4 border-t border-[#DCFCE7] pt-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <span
              className={`text-base font-extrabold sm:text-lg ${
                item.isAvailable
                  ? "text-[#14532D]"
                  : "text-[#475569] line-through"
              }`}
            >
              {priceLabel}
            </span>
            <span className="text-xs font-medium text-[#475569]">
              / {unitLabel}
            </span>
          </div>

          {item.isAvailable ? (
            <span className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors group-hover:bg-[#1DA851]">
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Pesan via WA</span>
            </span>
          ) : (
            <span className="mt-3 flex w-full items-center justify-center rounded-xl border border-[#166534]/15 bg-[#F0FDF4] px-4 py-2.5 text-sm font-semibold text-[#475569]">
              Stok Sedang Habis
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (!item.isAvailable) {
    return (
      <article
        aria-disabled="true"
        className="flex h-full cursor-not-allowed flex-col overflow-hidden rounded-2xl border border-[#166534]/15 bg-white/80 opacity-85 shadow-xs"
      >
        {cardInner}
      </article>
    );
  }

  return (
    <a
      href={buildProductWhatsAppUrl(item)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Pesan ${item.name} seharga ${priceLabel} lewat WhatsApp`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#166534]/15 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#166534]/40 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-2"
    >
      {cardInner}
    </a>
  );
}
