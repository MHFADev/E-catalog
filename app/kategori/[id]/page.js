import { notFound } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/common/Icon";
import ProductGrid from "@/components/product/ProductGrid";
import { getProducts, getSellers, getCategories } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

// Paragraf pembuka unik per kategori untuk halaman landing kategori.
// Kategori di luar daftar ini memakai teks turunan dari deskripsinya.
const CATEGORY_INTRO = {
  kuliner:
    "Cari kuliner enak di Kemayoran, Gunung Putri, Bogor? Halaman ini merangkum aneka makanan dan jajanan dari pelaku UMKM lokal — dari ayam geprek, mie ayam, sampai takoyaki — yang bisa dipesan langsung ke penjual lewat WhatsApp tanpa perantara.",
  "masakan-siap-saji":
    "Masakan siap saji dari dapur warga Kemayoran, Gunung Putri, Bogor: selat solo, nasi liwet, pecel, sambal krecek, dan menu rumahan lainnya yang praktis untuk makan siang, acara keluarga, maupun pesanan kantor. Pesan langsung via WhatsApp ke penjualnya.",
  "fasion-aksesoris":
    "Fesyen dan aksesoris buatan tangan dari pengrajin UMKM Kemayoran, Gunung Putri, Bogor: aksesoris manik, tas kerajinan, dan produk handmade lokal yang unik. Setiap pembelian mendukung pengrajin di lingkungan Kemayoran dan Ciangsana.",
  "frozen-food":
    "Frozen food praktis dari UMKM Kemayoran, Gunung Putri, Bogor: makanan beku, sambal kemasan, dan stok lauk siap masak untuk keluarga. Simpan di freezer, masak kapan saja — pesan langsung ke penjual lewat WhatsApp.",
  "camilan-minuman":
    "Camilan dan minuman dari UMKM Kemayoran, Gunung Putri, Bogor: aneka cemilan ringan, kue, dan minuman tradisional untuk teman santai, suguhan tamu, atau stok di rumah. Produk dibuat oleh warga lokal dan bisa dipesan langsung via WhatsApp.",
  "makanan-hampers":
    "Makanan dan hampers dari UMKM Kemayoran, Gunung Putri, Bogor untuk hadiah, bingkisan acara, dan souvenir: jajanan rumahan dan paket hampers yang dikemas rapi oleh pelaku usaha lokal. Cocok untuk Lebaran, acara kantor, dan hajatan — pesan langsung ke penjual via WhatsApp.",
  "sembako-rumah-tangga":
    "Sembako dan kebutuhan rumah tangga dari toko warga Kemayoran, Gunung Putri, Bogor: beras, air mineral, kebutuhan dapur, sampai pouch custom dan perlengkapan harian. Belanja dekat rumah sambil mendukung ekonomi warga sekitar.",
};

async function loadCategory(id) {
  const [products, sellers, categories] = await Promise.all([
    getProducts(),
    getSellers(),
    getCategories(),
  ]);
  const category = categories.find((c) => c.id === id) || null;
  return { products, sellers, categories, category };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { categories, products } = await loadCategory(id);
  const category = categories.find((c) => c.id === id);

  if (!category) {
    return { title: "Kategori tidak ditemukan", robots: { index: false, follow: false } };
  }

  const count = products.filter((p) => p.categoryId === id).length;
  const description = `${category.description}. Temukan ${count} produk ${category.name.toLowerCase()} dari UMKM Kemayoran, Gunung Putri, Bogor di katalog digital ini dan pesan langsung ke penjual via WhatsApp.`;
  const url = `${siteUrl}/kategori/${id}`;

  return {
    title: {
      absolute: `${category.name} UMKM Kemayoran — Jual ${category.name} di Gunung Putri, Bogor`,
    },
    description,
    keywords: [
      `${category.name.toLowerCase()} Kemayoran`,
      `${category.name.toLowerCase()} Gunung Putri`,
      `${category.name.toLowerCase()} Bogor`,
      `jual ${category.name.toLowerCase()} terdekat`,
      "UMKM Kemayoran",
      "UMKM Gunung Putri",
      "produk lokal Bogor",
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: "UMKM Kemayoran",
      url,
      title: `${category.name} | UMKM Kemayoran`,
      description,
      images: [{ url: `${siteUrl}/icon.png`, alt: `Kategori ${category.name} UMKM Kemayoran` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | UMKM Kemayoran`,
      description,
      images: [`${siteUrl}/icon.png`],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { id } = await params;
  const { products, sellers, categories, category } = await loadCategory(id);

  if (!category) notFound();

  const categoryProducts = products
    .filter((p) => p.categoryId === id)
    .map((p) => ({
      ...p,
      sellerName: sellers.find((s) => s.id === p.sellerId)?.name || "",
    }));
  const otherCategories = categories.filter((c) => c.id !== id);
  const intro = CATEGORY_INTRO[id] || `${category.description}. Semua produk di halaman ini dijual oleh pelaku UMKM Kemayoran, Kecamatan Gunung Putri, Kabupaten Bogor, dan dapat dipesan langsung ke penjual melalui WhatsApp.`;
  const url = `${siteUrl}/kategori/${id}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Katalog", item: `${siteUrl}/catalog` },
          { "@type": "ListItem", position: 3, name: category.name, item: url },
        ],
      },
      {
        "@type": "ItemList",
        name: `${category.name} UMKM Kemayoran`,
        description: category.description,
        numberOfItems: categoryProducts.length,
        itemListElement: categoryProducts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteUrl}/product/${p.id}`,
          name: p.name,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--carrom-white)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-10">
        <nav className="flex items-center gap-1.5 text-xs md:text-sm text-warm-gray mb-4 md:mb-6 whitespace-nowrap overflow-x-auto">
          <Link href="/" className="hover:text-forest transition-colors shrink-0">Beranda</Link>
          <span className="shrink-0">/</span>
          <Link href="/catalog" className="hover:text-forest transition-colors shrink-0">Katalog</Link>
          <span className="shrink-0">/</span>
          <span className="text-noir-soft truncate">{category.name}</span>
        </nav>

        <header className="max-w-3xl mb-6 md:mb-10">
          <span className="inline-block px-3 py-1 mb-3 bg-forest text-white text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-full">
            Kategori Produk
          </span>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-noir mb-3">
            {category.name} <span className="text-forest">UMKM Kemayoran</span>
          </h1>
          <p className="text-sm md:text-base leading-relaxed text-cool-gray mb-3">{intro}</p>
          <p className="text-sm md:text-base leading-relaxed text-cool-gray">
            Ada <strong>{categoryProducts.length} produk</strong> pada kategori ini dari usaha lokal
            Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor. Klik produk untuk melihat
            detail, lalu pesan langsung ke penjual melalui WhatsApp — tanpa perantara, tanpa biaya tambahan.
          </p>
        </header>

        {categoryProducts.length > 0 ? (
          <ProductGrid products={categoryProducts} categories={categories} />
        ) : (
          <div className="bg-white rounded-2xl border border-cream-warm p-6 md:p-8 text-center">
            <p className="text-sm md:text-base text-cool-gray mb-4">
              Belum ada produk pada kategori ini. Lihat semua produk di katalog UMKM Kemayoran.
            </p>
            <Link href="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
              Buka Katalog <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        )}

        {otherCategories.length > 0 && (
          <section className="mt-10 md:mt-14">
            <h2 className="text-lg md:text-2xl font-bold tracking-tight text-noir mb-4">
              Kategori Lainnya di UMKM Kemayoran
            </h2>
            <div className="flex flex-wrap gap-2">
              {otherCategories.map((c) => (
                <Link
                  key={c.id}
                  href={`/kategori/${c.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-cream-warm text-xs md:text-sm font-medium text-noir-soft hover:border-forest hover:text-forest transition-all"
                >
                  {c.name}
                </Link>
              ))}
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest text-white text-xs md:text-sm font-semibold hover:opacity-90 transition-all"
              >
                Semua Produk <Icon name="arrowRight" size={13} />
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
