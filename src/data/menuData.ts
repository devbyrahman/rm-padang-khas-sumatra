export type MenuCategory =
  | "Daging & Ayam"
  | "Ikan & Seafood"
  | "Telur & Nasi"
  | "Gorengan & Kemasan"
  | "Minuman";

export type MenuBadge = "Best Seller" | "Pedas" | "Favorit";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  maxPrice?: number;
  unit?: string;
  description: string;
  image: string;
  badge?: MenuBadge;
  isAvailable: boolean;
}

export const menuCategories: Array<"Semua" | MenuCategory> = [
  "Semua",
  "Daging & Ayam",
  "Ikan & Seafood",
  "Telur & Nasi",
  "Gorengan & Kemasan",
  "Minuman",
];

export const menuData: MenuItem[] = [
  // === DAGING & AYAM ===
  {
    id: "nasi-rendang",
    name: "Nasi Rendang",
    category: "Daging & Ayam",
    price: 20000,
    unit: "porsi",
    description:
      "Nasi putih hangat dengan rendang daging empuk berbumbu rempah Sumatra, sayur nangka, daun singkong, dan sambal ijo.",
    image: "/images/nasi-rendang.jpg",
    badge: "Best Seller",
    isAvailable: true,
  },
  {
    id: "nasi-ayam-bakar",
    name: "Nasi Ayam Bakar",
    category: "Daging & Ayam",
    price: 16000,
    unit: "porsi",
    description:
      "Nasi hangat dengan ayam bakar bumbu rempah khas Padang yang gurih manis harum asap, lengkap dengan sayur dan sambal.",
    image: "/images/nasi-ayam-bakar.jpg",
    badge: "Favorit",
    isAvailable: true,
  },
  {
    id: "nasi-ayam-goreng",
    name: "Nasi Ayam Goreng",
    category: "Daging & Ayam",
    price: 16000,
    unit: "porsi",
    description:
      "Ayam goreng ungkep bumbu kuning renyah di luar dan empuk di dalam, disajikan bersama nasi hangat, kuah gulai, dan sambal.",
    image: "/images/nasi-ayam-goreng.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ayam-balado",
    name: "Nasi Ayam Balado",
    category: "Daging & Ayam",
    price: 16000,
    unit: "porsi",
    description:
      "Potongan ayam goreng gurih disiram sambal balado cabai merah segar yang pedas nikmat bersama nasi dan sayuran.",
    image: "/images/nasi-ayam-balado.jpg",
    badge: "Pedas",
    isAvailable: true,
  },
  {
    id: "nasi-ayam-kari",
    name: "Nasi Ayam Kari",
    category: "Daging & Ayam",
    price: 16000,
    unit: "porsi",
    description:
      "Ayam masak kuah kari santan kental kaya rempah Sumatra, hangat dan gurih berpadu dengan nasi putih pulen.",
    image: "/images/ayam-gulai.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ayam-krispi",
    name: "Nasi Ayam Krispi",
    category: "Daging & Ayam",
    price: 16000,
    unit: "porsi",
    description:
      "Ayam goreng tepung renyah dan gurih disajikan dengan nasi putih hangat, sayur pelengkap, dan sambal pilihan.",
    image: "/images/nasi-ayam-krispi.jpg",
    isAvailable: true,
  },

  // === IKAN & SEAFOOD ===
  {
    id: "nasi-ikan-gulai",
    name: "Nasi Ikan Gulai",
    category: "Ikan & Seafood",
    price: 16000,
    maxPrice: 25000,
    unit: "porsi",
    description:
      "Ikan segar dimasak kuah gulai santan kuning berempah dengan aroma daun jeruk dan asam kandis, harga menyesuaikan ukuran ikan.",
    image: "/images/nasi-ikan-gulai.jpg",
    badge: "Favorit",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-layang",
    name: "Nasi Ikan Layang",
    category: "Ikan & Seafood",
    price: 16000,
    maxPrice: 20000,
    unit: "porsi",
    description:
      "Ikan layang segar goreng/bakar berbumbu gurih disajikan lengkap dengan nasi hangat, sayur, dan sambal, harga sesuai ukuran.",
    image: "/images/nasi-ikan-layang.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-nila",
    name: "Nasi Ikan Nila",
    category: "Ikan & Seafood",
    price: 16000,
    maxPrice: 25000,
    unit: "porsi",
    description:
      "Olahan ikan nila segar pilihan dengan kuah gulai/bumbu khas Padang, gurih dan lembut, harga menyesuaikan ukuran ikan.",
    image: "/images/nasi-ikan-nila.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-katombo",
    name: "Nasi Ikan Katombo",
    category: "Ikan & Seafood",
    price: 16000,
    unit: "porsi",
    description:
      "Ikan katombo khas laut Sulawesi yang digoreng garing gurih dengan siraman sambal, sayur Padang, dan nasi putih hangat.",
    image: "/images/nasi-ikan-katombo.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-cakalang",
    name: "Nasi Ikan Cakalang",
    category: "Ikan & Seafood",
    price: 16000,
    unit: "porsi",
    description:
      "Potongan ikan cakalang segar dimasak gurih berempah, nikmat disantap bersama nasi hangat dan sambal ijo.",
    image: "/images/nasi-ikan-cakalang.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-lele",
    name: "Nasi Ikan Lele",
    category: "Ikan & Seafood",
    price: 16000,
    unit: "porsi",
    description:
      "Ikan lele goreng renyah berbumbu kunyit ketumbar lengkap dengan nasi putih, sayur, dan sambal segar.",
    image: "/images/nasi-ikan-lele.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-tuna-goreng",
    name: "Nasi Ikan Tuna Goreng",
    category: "Ikan & Seafood",
    price: 16000,
    maxPrice: 20000,
    unit: "porsi",
    description:
      "Daging ikan tuna tebal digoreng matang sempurna dengan bumbu marinasi gurih, harga menyesuaikan ukuran potongan.",
    image: "/images/nasi-ikan-tuna.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-ikan-sinrili",
    name: "Nasi Ikan Sinrili",
    category: "Ikan & Seafood",
    price: 16000,
    unit: "porsi",
    description:
      "Ikan laut segar khas Makassar dimasak berbumbu khas Padang dengan nasi putih, kuah gulai, dan sambal.",
    image: "/images/nasi-ikan-sinrili.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-udang-krispi",
    name: "Nasi Udang Krispi",
    category: "Ikan & Seafood",
    price: 16000,
    unit: "porsi",
    description:
      "Udang segar goreng renyah berbalut bumbu gurih disajikan bersama nasi pulen, sayur Padang, dan sambal.",
    image: "/images/nasi-udang-krispi.jpg",
    isAvailable: true,
  },

  // === TELUR & NASI ===
  {
    id: "nasi-telur-dadar",
    name: "Nasi Telur Dadar",
    category: "Telur & Nasi",
    price: 14000,
    unit: "porsi",
    description:
      "Telur dadar Padang tebal dan gurih dengan irisan daun bawang, disajikan bersama nasi hangat, sayur, dan kuah gulai.",
    image: "/images/telur-dadar-padang.jpg",
    badge: "Favorit",
    isAvailable: true,
  },
  {
    id: "nasi-telur-bulat-balado",
    name: "Nasi Telur Bulat Balado",
    category: "Telur & Nasi",
    price: 13000,
    unit: "porsi",
    description:
      "Telur rebus goreng bersalut sambal balado merah yang sedap dan hemat, lengkap dengan nasi dan sayuran Padang.",
    image: "/images/nasi-telur-balado.jpg",
    badge: "Pedas",
    isAvailable: true,
  },
  {
    id: "nasi-sayur",
    name: "Nasi Sayur",
    category: "Telur & Nasi",
    price: 10000,
    unit: "porsi",
    description:
      "Nasi putih hangat dengan paduan lengkap sayur nangka gulai, daun singkong rebus, kuah rendang/gulai, dan sambal.",
    image: "/images/nasi-sayur.jpg",
    isAvailable: true,
  },
  {
    id: "nasi-putih",
    name: "Nasi Putih",
    category: "Telur & Nasi",
    price: 5000,
    unit: "porsi",
    description:
      "Porsi tambahan nasi putih pulen hangat untuk menemani lauk pilihan Anda.",
    image: "/images/nasi-putih.jpg",
    isAvailable: true,
  },

  // === GORENGAN & KEMASAN ===
  {
    id: "tempe-goreng",
    name: "Tempe Goreng",
    category: "Gorengan & Kemasan",
    price: 1000,
    unit: "pcs",
    description:
      "Tempe goreng gurih renyah berbumbu bawang putih ketumbar, pas sebagai lauk pendamping hemat.",
    image: "/images/tempe-goreng.jpg",
    isAvailable: true,
  },
  {
    id: "tahu-goreng",
    name: "Tahu Goreng",
    category: "Gorengan & Kemasan",
    price: 2000,
    unit: "pcs",
    description:
      "Tahu goreng hangat berkulit renyah dan lembut di dalam, cocok disantap bersama kuah gulai dan sambal ijo.",
    image: "/images/tahu-goreng.jpg",
    isAvailable: true,
  },
  {
    id: "perkedel-kentang",
    name: "Perkedel Kentang",
    category: "Gorengan & Kemasan",
    price: 2000,
    unit: "pcs",
    description:
      "Perkedel kentang lembut berbumbu bawang goreng dan seledri yang digoreng keemasan setiap hari.",
    image: "/images/perkedel-kentang.jpg",
    badge: "Favorit",
    isAvailable: true,
  },
  {
    id: "kerupuk",
    name: "Kerupuk",
    category: "Gorengan & Kemasan",
    price: 2000,
    unit: "bungkus",
    description:
      "Kerupuk renyah pelengkap makan nasi Padang agar sensasi bersantap semakin nikmat.",
    image: "/images/kerupuk.jpg",
    isAvailable: true,
  },
  {
    id: "sterofom",
    name: "Sterofom",
    category: "Gorengan & Kemasan",
    price: 2000,
    unit: "pcs",
    description:
      "Tambahan wadah kemasan sterofom praktis untuk pesanan dibungkus agar tetap rapi dan aman dibawa.",
    image: "/images/kemasan-sterofom.jpg",
    isAvailable: true,
  },
  {
    id: "box",
    name: "Box",
    category: "Gorengan & Kemasan",
    price: 4000,
    unit: "pcs",
    description:
      "Tambahan kemasan kotak makan (Nasi Box) rapi bersekat untuk acara rapat, syukuran, atau bingkisan.",
    image: "/images/kemasan-box.jpg",
    isAvailable: true,
  },

  // === MINUMAN ===
  {
    id: "es-teh-manis",
    name: "Es Teh Manis",
    category: "Minuman",
    price: 5000,
    unit: "gelas",
    description:
      "Teh manis dingin segar dengan aroma wangi teh pilihan untuk melegakan dahaga.",
    image: "/images/es-teh-manis.jpg",
    badge: "Favorit",
    isAvailable: true,
  },
  {
    id: "teh-manis-hangat",
    name: "Teh Manis Hangat",
    category: "Minuman",
    price: 5000,
    unit: "gelas",
    description:
      "Seduhan teh manis hangat yang pas dinikmati setelah menyantap hidangan bersantan dan pedas.",
    image: "/images/teh-manis-hangat.jpg",
    isAvailable: true,
  },
  {
    id: "teh-tawar",
    name: "Teh Tawar",
    category: "Minuman",
    price: 3000,
    unit: "gelas",
    description:
      "Teh tawar hangat maupun dingin yang ringan dan menyegarkan.",
    image: "/images/teh-tawar.jpg",
    isAvailable: true,
  },
  {
    id: "es-jeruk",
    name: "Es Jeruk",
    category: "Minuman",
    price: 5000,
    unit: "gelas",
    description:
      "Perasan jeruk segar berpadu es dingin yang manis asam menyegarkan.",
    image: "/images/es-jeruk.jpg",
    isAvailable: true,
  },
  {
    id: "air-mineral",
    name: "Air Mineral",
    category: "Minuman",
    price: 5000,
    unit: "botol",
    description:
      "Air mineral botol kemasan higienis, tersedia pilihan dingin atau suhu ruang.",
    image: "/images/air-mineral.jpg",
    isAvailable: true,
  },
  {
    id: "es-batu",
    name: "Es Batu",
    category: "Minuman",
    price: 1000,
    unit: "gelas",
    description:
      "Tambahan es batu higienis untuk mendinginkan minuman pesanan Anda.",
    image: "/images/es-batu.jpg",
    isAvailable: true,
  },
];
