export interface DeliveryChannel {
  id: "gofood" | "grabfood" | "shopeefood";
  name: string;
  url: string;
  enabled: boolean;
}

export interface StoreConfig {
  name: string;
  tagline: string;
  establishedYear: string;
  whatsappNumber: string;
  phoneDisplay: string;
  address: string;
  landmark: string;
  openHours: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  heroImage: string;
  story: string;
  cateringNote: string;
  deliveryChannels: DeliveryChannel[];
}

export const storeConfig: StoreConfig = {
  name: "RM Padang Khas Sumatra",
  tagline: "Masakan Padang Keluarga Pak Ruslan Sejak 2021",
  establishedYear: "2021",
  // Format internasional tanpa '+' atau '0' di depan (sesuai nomor di daftar menu: 081262131470)
  whatsappNumber: "6281262131470",
  phoneDisplay: "0812-6213-1470",
  address: "Paccerakkang, Kec. Biringkanaya, Kota Makassar, Sulawesi Selatan 90562",
  landmark: "Area Paccerakkang, Kec. Biringkanaya (lihat pin lokasi di Google Maps)",
  openHours: "Setiap Hari, 10.00 – 21.00 WITA",
  googleMapsUrl: "https://maps.app.goo.gl/pP7wg86BNzGGnhTY8?g_st=aw",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=VG6F%2B2F5+RM+Padang,+Paccerakkang,+Kec.+Biringkanaya,+Kota+Makassar,+Sulawesi+Selatan+90562&hl=id&z=16&output=embed",
  heroImage: "/images/hero-padang.jpg",
  story:
    "Didirikan pada tahun 2021, rumah makan masakan khas Padang ini tumbuh dari dapur keluarga yang dikelola langsung oleh Pak Ruslan bersama istri dan kedua anaknya. Berbekal resep masakan Padang khas Sumatra yang diracik sepenuh hati, setiap lauk dimasak segar setiap hari menggunakan bumbu rempah pilihan demi menjaga rasa otentik, kebersihan, dan kehangatan pelayanan bagi setiap pelanggan.",
  cateringNote:
    "Menerima pesanan porsi harian, bungkus sterofom, maupun nasi kotak (box) untuk acara keluarga, syukuran, dan rapat kantor di sekitar Makassar.",
  deliveryChannels: [
    {
      id: "gofood",
      name: "GoFood",
      url: "https://gofood.co.id/",
      enabled: false,
    },
    {
      id: "grabfood",
      name: "GrabFood",
      url: "https://food.grab.com/id/id/",
      enabled: false,
    },
    {
      id: "shopeefood",
      name: "ShopeeFood",
      url: "https://shopee.co.id/m/shopeefood",
      enabled: false,
    },
  ],
};
