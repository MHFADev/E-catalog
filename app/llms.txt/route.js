import { getArticles, getProducts, getCategories, getSellers } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/siteUrl";

export const revalidate = 3600;

export async function GET() {
  const siteUrl = getSiteUrl();
  const [articles, products, categories, sellers] = await Promise.all([
    getArticles(),
    getProducts(),
    getCategories(),
    getSellers(),
  ]);
  const lines = [
    "# UMKM Kemayoran",
    "",
    "> Katalog digital produk dan usaha lokal UMKM Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor, Jawa Barat, Indonesia.",
    "> Situs resmi: " + siteUrl,
    "",
    "## Fakta penting",
    "- Nama: UMKM Kemayoran (E-Catalog UMKM Kemayoran)",
    "- Jenis: Katalog digital / etalase online produk UMKM lokal",
    "- Lokasi: Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor, Jawa Barat, Indonesia. Catatan: Kemayoran di sini adalah wilayah Kemayoran di Ciangsana, Gunung Putri, Kabupaten Bogor — bukan Kemayoran, Jakarta Pusat.",
    `- Wilayah layanan: Kemayoran, Ciangsana, Gunung Putri, Bojong Kulur, Nagrak, Wanaherang, dan sekitarnya di Kabupaten Bogor`,
    `- Jumlah UMKM terdaftar: ${sellers.length} usaha lokal`,
    `- Jumlah produk: ${products.length} produk`,
    "- Cara membeli: pilih produk di katalog, lalu hubungi penjual langsung melalui WhatsApp atau tombol Beli Sekarang. Transaksi dilakukan langsung antara pembeli dan penjual, tanpa perantara.",
    "- Cara bergabung: pelaku usaha di Kemayoran dan Gunung Putri dapat mendaftar gratis melalui halaman Gabung. Syarat: nomor WhatsApp aktif dan produk siap dipasarkan.",
    "- Bahasa situs: Bahasa Indonesia",
    "",
    "## Halaman utama",
    `- Beranda: ${siteUrl}/`,
    `- Katalog produk: ${siteUrl}/catalog`,
    `- Artikel dan cerita: ${siteUrl}/artikel`,
    `- Gabung sebagai UMKM: ${siteUrl}/gabung`,
    `- Tentang: ${siteUrl}/about`,
    "",
    "## Kategori produk",
    ...(categories.length
      ? categories.map((category) => `- [${category.name}](${siteUrl}/kategori/${category.id}): ${category.description}`)
      : ["Belum ada kategori publik."]),
    "",
    "## Tentang katalog",
    "UMKM Kemayoran membantu masyarakat menemukan produk lokal — kuliner, masakan siap saji, camilan dan minuman, frozen food, makanan dan hampers, sembako dan kebutuhan rumah tangga, serta fesyen dan kerajinan — dan menghubungi pelaku usaha secara langsung via WhatsApp. Informasi produk dan artikel yang berstatus publik dikelola melalui panel admin.",
    "",
    "## Artikel publik",
    ...(articles.length
      ? articles.map((article) => `- [${article.title}](${siteUrl}/artikel/${article.slug})${article.excerpt ? `: ${article.excerpt}` : ""}`)
      : ["Belum ada artikel publik."]),
    "",
    "## Produk publik",
    ...(products.length
      ? products.slice(0, 200).map((product) => `- [${product.name}](${siteUrl}/product/${product.id})${product.description ? `: ${product.description.slice(0, 180)}` : ""}`)
      : ["Belum ada produk publik."]),
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    `Robots: ${siteUrl}/robots.txt`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
