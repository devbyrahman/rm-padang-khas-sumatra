import { useMemo, useState } from "react";
import { Search, UtensilsCrossed, X } from "lucide-react";
import { menuCategories, MenuCategory, menuData } from "../data/menuData";
import { storeConfig } from "../data/storeConfig";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { MenuCard } from "./MenuCard";
import { WhatsAppIcon } from "./WhatsAppIcon";

type CategoryFilter = "Semua" | MenuCategory;

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: menuData.length };
    for (const item of menuData) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredMenu = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return menuData.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchesQuery =
        normalizedQuery === "" ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory("Semua");
    setSearchQuery("");
  };

  const customOrderWaHref = buildGeneralWhatsAppUrl(
    `Halo ${storeConfig.name}, saya ingin memesan beberapa menu sekaligus atau menanyakan ketersediaan lauk hari ini.`
  );

  return (
    <section id="menu" className="scroll-mt-20 bg-[#F8FAF8] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              Katalog Menu
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#052E16] sm:text-4xl">
              Pilihan Lauk &amp; Paket Nasi Padang
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
              Klik kartu produk atau tombol{" "}
              <strong className="font-semibold text-[#14532D]">
                Pesan via WA
              </strong>{" "}
              untuk langsung terhubung ke WhatsApp warung dengan pesan pesanan
              otomatis.
            </p>
          </div>

          {/* Light Search Box */}
          <div className="w-full md:w-80">
            <label htmlFor="menu-search" className="sr-only">
              Cari menu masakan Padang
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#166534]"
              />
              <input
                id="menu-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari rendang, ayam bakar, ikan gulai, es jeruk..."
                className="w-full rounded-full border border-[#166534]/25 bg-white py-2.5 pl-10 pr-10 text-sm text-[#052E16] placeholder:text-[#475569]/70 shadow-xs transition-colors focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus kata pencarian"
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#475569] transition-colors hover:bg-[#DCFCE7] hover:text-[#14532D]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Kategori Pill Buttons */}
        <div
          role="tablist"
          aria-label="Filter kategori menu"
          className="mt-7 flex flex-wrap gap-2"
        >
          {menuCategories.map((category) => {
            const isActive = selectedCategory === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#166534] focus:ring-offset-1 sm:text-sm ${
                  isActive
                    ? "bg-[#166534] text-white shadow-sm shadow-[#14532D]/20"
                    : "border border-[#166534]/20 bg-white text-[#14532D] hover:border-[#166534]/50 hover:bg-[#F0FDF4]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#DCFCE7] text-[#14532D]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredMenu.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#166534]/30 bg-white px-6 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-sans text-lg font-bold text-[#052E16]">
              Menu belum ditemukan
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Tidak ada hidangan yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo; pada kategori {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center rounded-full bg-[#166534] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              Reset Pencarian &amp; Filter
            </button>
          </div>
        )}

        {/* Bottom Group / Custom Order Callout */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-bold text-[#14532D] sm:text-lg">
              Ingin pesan banyak lauk atau custom Nasi Kotak?
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Kirim daftar pesanan Anda langsung lewat WhatsApp untuk estimasi
              ongkir dan waktu pengantaran.
            </p>
          </div>
          <a
            href={customOrderWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1DA851]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Chat Pesanan Khusus</span>
          </a>
        </div>
      </div>
    </section>
  );
}
