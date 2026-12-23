import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata = {
  title: "Gabung UMKM Kemayoran — Daftarkan Usaha Anda Gratis",
  description:
    "Punya usaha di Kemayoran, Ciangsana, atau Gunung Putri, Bogor? Daftarkan usaha Anda gratis di Katalog UMKM Kemayoran agar produk dikenal lebih luas dan mudah ditemukan pembeli di Google.",
  keywords: [
    "gabung UMKM Kemayoran",
    "daftar UMKM Gunung Putri",
    "daftar UMKM Bogor gratis",
    "cara gabung katalog UMKM",
    "pendaftaran UMKM Kemayoran",
  ],
  alternates: { canonical: `${siteUrl}/gabung` },
  openGraph: {
    type: "website",
    url: `${siteUrl}/gabung`,
    title: "Gabung Katalog UMKM Kemayoran — Gratis",
    description:
      "Daftarkan usaha Anda di katalog digital UMKM Kemayoran, Gunung Putri, Bogor. Gratis, mudah, dan produk Anda tampil di katalog serta peta lokasi.",
    images: [{ url: `${siteUrl}/icon.png`, alt: "Gabung UMKM Kemayoran" }],
  },
};

export default function GabungLayout({ children }) {
  return children;
}
