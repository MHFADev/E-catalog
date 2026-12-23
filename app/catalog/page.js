import { Suspense } from "react";
import CatalogContent from "./CatalogContent";
import { SkeletonGrid } from "@/components/common/Loader";
import { getProducts, getSellers, getCategories } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata = {
  title: "Katalog Produk UMKM Kemayoran — Kuliner, Camilan, Hampers & Sembako",
  description:
    "Jelajahi katalog lengkap produk UMKM Kemayoran, Gunung Putri, Bogor: kuliner, masakan siap saji, camilan dan minuman, frozen food, hampers, sembako, hingga fesyen dan kerajinan. Pesan langsung ke penjual via WhatsApp.",
  keywords: [
    "katalog UMKM Kemayoran",
    "katalog produk UMKM Gunung Putri",
    "kuliner Kemayoran",
    "camilan Kemayoran",
    "frozen food Gunung Putri",
    "hampers Bogor",
    "sembako Kemayoran",
    "produk UMKM Bogor",
    "belanja produk lokal",
  ],
  alternates: { canonical: `${siteUrl}/catalog` },
  openGraph: {
    type: "website",
    url: `${siteUrl}/catalog`,
    title: "Katalog Produk UMKM Kemayoran",
    description:
      "Temukan produk lokal dari 30+ UMKM Kemayoran, Gunung Putri, Bogor dan hubungi pelaku usaha langsung dari katalog digital.",
    images: [{ url: `${siteUrl}/icon.png`, alt: "Katalog UMKM Kemayoran" }],
  },
};



export default async function CatalogPage() {
  const [productsData, sellersData, categories] = await Promise.all([
    getProducts(),
    getSellers(),
    getCategories(),
  ]);

  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12"><SkeletonGrid count={8} /></div>}>
      <CatalogContent
        categories={categories}
        productsData={productsData}
        sellersData={sellersData}
      />
    </Suspense>
  );
}
