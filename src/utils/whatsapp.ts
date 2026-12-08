import { MenuItem } from "../data/menuData";
import { storeConfig } from "../data/storeConfig";

/**
 * Memformat angka menjadi string ribuan bergaya Indonesia, misal: 20000 -> "20.000".
 */
export function formatRupiahNumber(amount: number): string {
  return new Intl.NumberFormat("id-ID").format(amount);
}

/**
 * Memformat harga tunggal menjadi format Rupiah, misal: 20000 -> "Rp 20.000".
 */
export function formatRupiah(amount: number): string {
  return `Rp ${formatRupiahNumber(amount)}`;
}

/**
 * Memformat tampilan harga (mendukung harga tunggal maupun rentang s/d).
 */
export function formatPriceDisplay(price: number, maxPrice?: number): string {
  if (maxPrice && maxPrice > price) {
    return `Rp ${formatRupiahNumber(price)} – Rp ${formatRupiahNumber(maxPrice)}`;
  }
  return formatRupiah(price);
}

/**
 * Memformat harga untuk template pesan WhatsApp.
 */
export function formatPriceForWhatsApp(price: number, maxPrice?: number): string {
  if (maxPrice && maxPrice > price) {
    return `Rp ${formatRupiahNumber(price)} s/d Rp ${formatRupiahNumber(maxPrice)}`;
  }
  return formatRupiah(price);
}

/**
 * Membersihkan nomor WhatsApp menjadi format internasional digit-only tanpa '+' atau '0' di depan.
 */
export function normalizeWhatsAppNumber(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Membuat URL WhatsApp Direct untuk pemesanan produk tertentu sesuai format PRD.
 */
export function buildProductWhatsAppUrl(item: MenuItem): string {
  const waNumber = normalizeWhatsAppNumber(storeConfig.whatsappNumber);
  const priceLabel = formatPriceForWhatsApp(item.price, item.maxPrice);
  const unitLabel = item.unit ?? "porsi";

  const message = [
    `Halo ${storeConfig.name}, saya ingin memesan:`,
    "",
    `• Menu: ${item.name}`,
    `• Harga: ${priceLabel}`,
    `• Jumlah: 1 ${unitLabel}`,
    "",
    "Apakah menu ini masih tersedia? Terima kasih.",
  ].join("\n");

  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Membuat URL WhatsApp Direct untuk pertanyaan umum atau pemesanan nasi kotak.
 */
export function buildGeneralWhatsAppUrl(customTopic?: string): string {
  const waNumber = normalizeWhatsAppNumber(storeConfig.whatsappNumber);
  const message = customTopic
    ? customTopic
    : `Halo ${storeConfig.name}, saya ingin bertanya tentang menu yang tersedia atau memesan nasi kotak. Terima kasih.`;

  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}
