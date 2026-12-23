import Link from "next/link";
import FeaturedProducts from "@/components/product/FeaturedProducts";
import Icon from "@/components/common/Icon";
import EmptyState from "@/components/common/EmptyState";
import CategoryVisualIcon from "@/components/category/CategoryVisualIcon";
import HeroShowcase from "@/components/home/HeroShowcase";
import HeroWallpaper from "@/components/home/HeroWallpaper";
import HeroSearch from "@/components/home/HeroSearch";
import ScrollRevealObserver from "@/components/home/ScrollRevealObserver";

import MultiPinMap from "@/components/common/MultiPinMap";
import PartnerLogos from "@/components/common/PartnerLogos";
import { getProducts, getSellers, getCategories, getArticles } from "@/lib/catalog";
import { getBanners } from "@/lib/banners";

const testimonials = [
  {
    name: "Siti Nurhaliza",
    role: "Pemilik Aneka Cemilan 39",
    avatar: "SN",
    quote:
      "Sejak bergabung, produk saya semakin dikenal. Banyak pelanggan baru yang datang lewat katalog ini.",
  },
  {
    name: "Ahmad Rizki",
    role: "Pembeli",
    avatar: "AR",
    quote:
      "Gampang banget cari oleh-oleh khas Kemayoran. Tinggal klik langsung chat WA penjualnya.",
  },
  {
    name: "Dewi Lestari",
    role: "Pemilik Smart Shop RW 010",
    avatar: "DL",
    quote:
      "Platform ini sangat membantu UMKM kecil seperti saya buat promosi tanpa biaya.",
  },
];

/* Kartu testimoni tunggal, dipakai di marquee (mobile) & grid (desktop) */
function TestimonialCard({ item }) {
  return (
    <div className="bg-cream-pure rounded-2xl md:rounded-3xl p-5 md:p-7 border border-cream-warm h-full">
      <div className="flex items-center gap-3 mb-3 md:mb-4">
        <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-forest/10 text-forest flex items-center justify-center font-bold text-sm md:text-base">
          {item.avatar}
        </span>
        <div>
          <div className="text-sm md:text-base font-bold text-noir">
            {item.name}
          </div>
          <div className="text-xs md:text-sm text-warm-gray">{item.role}</div>
        </div>
      </div>
      <div className="flex gap-0.5 mb-2">
        {[1, 2, 3, 4, 5].map((s) => (
          <Icon
            key={s}
            name="starFilled"
            size={12}
            className="text-yellow-500"
          />
        ))}
      </div>
      <p className="text-xs md:text-sm text-cool-gray leading-relaxed italic">
        &ldquo;{item.quote}&rdquo;
      </p>
    </div>
  );
}

export default async function HomePage() {
  const [productsData, sellersData, categories, banners, articles] = await Promise.all([
    getProducts(),
    getSellers(),
    getCategories(),
    getBanners(),
    getArticles(),
  ]);

  const enriched = productsData.map((p) => ({
    ...p,
    sellerName: sellersData.find((s) => s.id === p.sellerId)?.name || "",
  }));
  // Maksimal 8 produk unggulan yang ditampilkan di beranda
  const featured = enriched.filter((p) => p.isFeatured).slice(0, 8);
  const homepageArticles = articles.slice(0, 3).map((article) => {
    const date = new Date(article.published_at || article.created_at);
    const validDate = !Number.isNaN(date.getTime());
    return {
      ...article,
      day: validDate ? date.toLocaleDateString("id-ID", { day: "2-digit" }) : "--",
      month: validDate
        ? date.toLocaleDateString("id-ID", { month: "short" }).replace(".", "").toUpperCase()
        : "INFO",
    };
  });

  const stats = [
    { value: `${sellersData.length}+`, label: "Total UMKM Terverifikasi" },
    { value: `${productsData.length}+`, label: "Produk Tersedia" },
    { value: "28.700+", label: "Pengunjung Bulan Ini" },
    { value: "85+", label: "Mitra & Kolaborasi Aktif" },
  ];

  return (
    <>
      <ScrollRevealObserver />
      {/* ===== HERO: Etalase & Discoverability Utama dengan Banner Terintegrasi ===== */}
      <section className="home-hero relative overflow-hidden border-b border-hutan/10">
        <HeroWallpaper
          items={(() => {
            // Wallpaper hero memakai foto SEMUA produk (satu foto pertama
            // per produk, tanpa duplikat). Foto header hanya cadangan
            // kalau katalog sedang kosong.
            const seen = new Set();
            const productTiles = enriched
              .filter((p) => p.images?.[0] && !seen.has(p.images[0]) && seen.add(p.images[0]))
              .map((p) => ({ image: p.images[0], title: p.name }));
            return productTiles.length
              ? productTiles
              : [1, 2, 3, 4].map((n) => ({ image: `/image-header/${n}.webp`, title: "UMKM Kemayoran" }));
          })()}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-9 sm:py-12 md:px-6 lg:py-14">
          <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
            <div className="min-w-0">
              <p className="section-kicker">Katalog produk warga Ciangsana, Bogor</p>

              <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-[-0.04em] text-hutan sm:text-4xl md:text-5xl lg:text-[3.35rem]">
                Produk dan karya pilihan <span className="text-forest">warga Kemayoran.</span>
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-noir-soft sm:text-lg">
                Cari kuliner, kerajinan, fesyen, dan kebutuhan harian dari usaha lokal terverifikasi.
              </p>

              {/* Modern Search bar with History Dropdown */}
              <HeroSearch />

              {/* Popular tags shortcut */}
              <div className="mt-3.5 flex max-w-xl flex-wrap items-center gap-2 text-[13px] text-warm-gray">
                <span className="mr-0.5 font-semibold text-noir-soft">Coba cari:</span>
                {["Ayam Geprek", "Seblak", "Nasi", "Kue", "Minuman"].map((tag) => (
                  <Link
                    key={tag}
                    href={`/catalog?search=${encodeURIComponent(tag.toLowerCase())}`}
                    className="rounded-full border border-hutan/15 bg-white/85 px-3.5 py-2 font-medium text-noir-soft shadow-sm transition-colors hover:border-forest/40 hover:bg-forest/5 hover:text-forest"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              {/* Trust badges strip */}
              <div className="mt-7 flex w-fit max-w-full flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-hutan/10 bg-white/70 px-4 py-3 text-xs text-noir-soft shadow-sm backdrop-blur-md sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon name="check" size={11} />
                  </span>
                  <span><strong>{sellersData.length}+ UMKM</strong> Terdaftar</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon name="check" size={11} />
                  </span>
                  <span>Chat Langsung ke WA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon name="check" size={11} />
                  </span>
                  <span>100% Produk Warga</span>
                </div>
              </div>
            </div>

            {/* Right: Integrated Banner Carousel & Video Showcase */}
            <div className="min-w-0">
              <HeroShowcase
                banners={banners}
                fallbackTitle={(() => {
                  const counts = categories
                    .map((cat) => ({ name: cat.name, total: productsData.filter((p) => p.categoryId === cat.id).length }))
                    .filter((cat) => cat.total > 0)
                    .sort((a, b) => b.total - a.total);
                  return counts[0] ? `${counts[0].total} ${counts[0].name.toLowerCase()} dari warga` : "";
                })()}
                sellerVideos={sellersData.filter((seller) => seller.videoUrl).slice(0, 4)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== KATEGORI POPULER ===== */}
      <section className="market-frame py-12 md:py-20 bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 scroll-reveal">
          <div className="flex items-end justify-between mb-6 md:mb-10">
            <div>
              <span className="section-kicker">Mulai dari kebutuhanmu</span>
              <h2 className="mt-2 text-xl md:text-3xl lg:text-4xl font-bold tracking-tight">
                Kategori <span className="text-forest">Populer</span>
              </h2>
              <p className="text-xs md:text-sm text-warm-gray mt-1">
                Temukan produk favoritmu berdasarkan kategori
              </p>
            </div>
            <Link
              href="/catalog"
              className="hidden md:flex items-center gap-1 text-xs md:text-sm font-medium text-warm-gray hover:text-forest transition-all"
            >
              Lihat Semua <Icon name="arrowRight" size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
            {categories.filter((cat) => productsData.some((p) => p.categoryId === cat.id)).map((cat, i) => {
              const count = productsData.filter(
                (p) => p.categoryId === cat.id,
              ).length;
              return (
                <Link
                  key={cat.id}
                  href={`/kategori/${cat.id}`}
                  className="group flex flex-col items-center gap-2.5 md:gap-3 text-center"
                >
                  <span className="relative flex h-20 w-20 items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-2 md:h-28 md:w-28">
                    <CategoryVisualIcon
                      category={cat}
                      className="h-20 w-20 object-contain drop-shadow-[0_4px_2px_rgba(10,37,64,0.16)] transition-transform duration-300 group-hover:scale-[1.07] md:h-28 md:w-28"
                      fallbackSize={34}
                    />
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-noir-soft group-hover:text-forest transition-colors leading-tight">
                    {cat.name}
                  </span>
                  <span className="text-[10px] md:text-xs text-warm-gray -mt-1">
                    {count}+ Produk
                  </span>
                </Link>
              );
            })}
            <Link
              href="/catalog"
              className="group flex flex-col items-center justify-center gap-2 md:gap-3 text-center"
            >
              <span className="flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-dashed border-cream-warm text-warm-gray transition-all duration-300 group-hover:border-forest group-hover:text-forest">
                <Icon name="arrowRight" size={22} />
              </span>
              <span className="text-xs md:text-sm font-semibold text-warm-gray group-hover:text-forest">
                Semua
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PRODUK UNGGULAN ===== */}
      <section className="py-10 md:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6 scroll-reveal">
          <div className="flex items-end justify-between mb-6 md:mb-10">
            <div>
              <h2 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-tight">
                UMKM <span className="text-forest">Unggulan</span>
              </h2>
              <p className="hidden md:block text-xs md:text-sm text-warm-gray mt-1">
                Produk pilihan dari para pelaku UMKM terbaik Kemayoran
              </p>
            </div>
            {/* Tautan ke katalog hanya di sm+; di mobile digantikan tombol
                "Lihat Semua" di bawah grid (lihat komponen FeaturedProducts) */}
            <Link
              href="/catalog"
              className="hidden sm:flex items-center gap-1 text-xs md:text-sm font-medium text-warm-gray hover:text-forest transition-all"
            >
              Lihat Semua <Icon name="arrowRight" size={12} />
            </Link>
          </div>
          {/* Di mobile: tampil 4 produk dulu, tombol "Lihat Semua" menampilkan
              sisa 4 produk (maksimal 8) dengan animasi. Di desktop: 8 sekaligus. */}
          {featured.length > 0 ? (
            <FeaturedProducts products={featured} categories={categories} />
          ) : (
            <EmptyState
              title="Belum ada produk unggulan"
              description="Produk yang ditambahkan oleh UMKM akan tampil di sini setelah tersedia di database."
            />
          )}
        </div>
      </section>

      {/* ===== [OPSI 3a] MITRA AKADEMIS & PENGEMBANG EKOSISTEM ===== */}
      <section className="py-8 md:py-10 bg-cream-pure border-y border-cream-warm">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-center text-xs md:text-sm uppercase tracking-[0.2em] text-warm-gray font-semibold mb-6">
            Mitra Akademis &amp; Pengembang Ekosistem
          </h2>
          <PartnerLogos variant="section" />
        </div>
      </section>

      {/* ===== STATISTIK =====
          Section hijau dipersempit (tidak full-width): diberi margin
          horizontal + sudut membulat agar tampak seperti kartu. */}
      <section className="market-frame relative overflow-hidden bg-hutan rounded-[1.75rem] md:rounded-[2.5rem] mx-3 md:mx-5 lg:mx-8 py-11 md:py-16 shadow-[0_22px_46px_rgba(10,37,64,0.18)]">
        <img src="/images/decor/market-sparkles.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="decor-asset decor-sparkles right-[5%] bottom-[10%] opacity-30" />
        <div className="absolute inset-0 opacity-[0.04]" />
        {/* Konten dipersempit (max-w-4xl) dan jarak antar lingkaran dikurangi
            (gap-2 mobile, gap-6 md+) agar ke-4 lingkaran tampak lebih dekat */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 scroll-reveal scroll-reveal--slow">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-tight text-center text-white mb-8 md:mb-12">
            UMKM Kemayoran <span className="text-langit">Dalam Angka</span>
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center bg-white/[0.07] border border-white/15 rounded-[1.5rem] md:rounded-[2rem] aspect-square w-full max-w-[132px] md:max-w-[190px] lg:max-w-none mx-auto p-2.5 md:p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="text-xl md:text-4xl font-bold text-white leading-none">
                  {s.value}
                </div>
                <div className="mt-1.5 md:mt-3 text-[9px] md:text-sm text-white/70 leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MENGAPA MEMILIH ===== */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 scroll-reveal">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-tight text-center mb-8 md:mb-12">
            Mengapa Memilih <span className="text-forest">Kami</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                icon: "star",
                title: "Produk Berkualitas",
                desc: "Setiap produk dipilih dan diverifikasi dari UMKM nyata",
              },
              {
                icon: "store",
                title: "UMKM Terverifikasi",
                desc: "Semua pelaku usaha sudah melalui proses pendataan",
              },
              {
                icon: "whatsapp",
                title: "Pesan Langsung",
                desc: "Transaksi langsung via WhatsApp tanpa perantara",
              },
              {
                icon: "heart",
                title: "Mendukung Ekonomi Lokal",
                desc: "Setiap pembelian membantu perekonomian warga",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-cream-pure rounded-2xl md:rounded-3xl p-5 md:p-7 text-center border border-cream-warm hover:border-forest/30 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-forest/10 text-forest mb-3 md:mb-4">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="text-sm md:text-base font-bold text-noir mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-warm-gray leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVENT & KEGIATAN ===== */}
      <section className="py-10 md:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6 scroll-reveal">
          <div className="flex items-end justify-between mb-6 md:mb-10">
            <div>
              <h2 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-tight">
                Event &amp;{" "}
                <span className="text-forest">Kegiatan Terbaru</span>
              </h2>
              <p className="hidden md:block text-xs md:text-sm text-warm-gray mt-1">
                Ikuti acara dan program pendampingan UMKM Kemayoran
              </p>
            </div>
            <Link
              href="/artikel"
              className="flex items-center gap-1 text-xs md:text-sm font-medium text-warm-gray hover:text-forest transition-all"
            >
              Lihat Semua <Icon name="arrowRight" size={12} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {homepageArticles.map((article) => (
              <div
                key={article.id}
                className="group bg-white rounded-2xl md:rounded-3xl overflow-hidden border border-cream-warm hover:border-forest/30 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex">
                  <div className="flex flex-col items-center justify-center w-20 md:w-24 shrink-0 bg-forest text-white p-4 text-center">
                    <span className="text-2xl md:text-3xl font-bold leading-none">
                      {article.day}
                    </span>
                    <span className="text-[10px] md:text-xs font-semibold tracking-widest mt-1">
                      {article.month}
                    </span>
                  </div>
                  <div className="p-4 md:p-5 flex flex-col gap-1.5">
                    <Link href={`/artikel/${article.slug}`} className="text-sm md:text-base font-bold text-noir leading-snug group-hover:text-forest transition-colors">
                      {article.title}
                    </Link>
                    <p className="text-xs md:text-sm text-warm-gray leading-relaxed">
                      {article.excerpt || article.content?.split(/\n\s*\n/)[0]?.slice(0, 140) || "Baca informasi terbaru dari UMKM Kemayoran."}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-cool-gray mt-auto pt-1">
                      <Icon name="file" size={12} /> {article.author || "Tim Pengelola"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {!homepageArticles.length && (
              <div className="sm:col-span-2 lg:col-span-3 rounded-2xl md:rounded-3xl border border-dashed border-cream-warm bg-white p-6 text-center">
                <p className="text-sm font-semibold text-noir-soft">Belum ada artikel atau kegiatan terbaru.</p>
                <p className="mt-1 text-xs text-warm-gray">Artikel yang dipublikasikan dari panel admin akan tampil di sini.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONI ===== */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 scroll-reveal">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-tight text-center mb-8 md:mb-12">
            Apa Kata <span className="text-forest">Mereka</span>
          </h2>
          {/* MARQUEE — hanya tampil di mobile (<640px).
              Kartu digandakan 2x agar animasi loop mulus, bergerak dari
              KIRI ke KANAN dengan kecepatan lambat (45s/putaran) supaya
              mudah dibaca. Kecepatan diatur di .marquee-ltr (globals.css). */}
          <div className="overflow-hidden -mx-4 sm:hidden">
            <div className="flex w-max gap-4 px-4 py-1 marquee-ltr">
              {[...testimonials, ...testimonials].map((item, i) => (
                <div key={i} className="w-[78vw] shrink-0">
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* GRID — tampil di tablet ke atas (sm+) */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {testimonials.map((item, i) => (
              <TestimonialCard key={i} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== PETA LOKASI ===== */}
      <section
        id="peta"
        className="py-10 md:py-16 bg-gradient-to-b from-cream-pure to-langit/5"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 scroll-reveal scroll-reveal--slow">
          <h2 className="text-lg md:text-2xl lg:text-3xl font-bold tracking-tight text-center mb-2 md:mb-3">
            Peta <span className="text-forest">Lokasi UMKM</span>
          </h2>
          <p className="text-xs md:text-sm text-warm-gray text-center mb-8 md:mb-12 max-w-md mx-auto">
            Wilayah layanan UMKM Kemayoran di Ciangsana, Gunung Putri, Bogor.
            Pin toko tampil untuk usaha yang sudah memasang titik lokasinya.
          </p>
          <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-cream-warm shadow-lg h-[300px] md:h-[450px]">
            <MultiPinMap
              center={[-6.4, 106.93]}
              zoom={12}
              markers={sellersData
                .filter((s) => s.location)
                .map((s) => ({
                  lat: s.location.lat,
                  lng: s.location.lng,
                  name: s.name,
                }))}
            />
          </div>
        </div>
      </section>

      {/* ===== FAQ (SEO & AI search) ===== */}
      <section className="py-12 md:py-20 bg-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Apa itu UMKM Kemayoran?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "UMKM Kemayoran adalah katalog digital resmi produk usaha lokal dari Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor. Katalog ini menampilkan 30+ UMKM terverifikasi dengan 60+ produk — kuliner, camilan, frozen food, hampers, sembako, hingga kerajinan — dan menghubungkan pembeli langsung ke penjual melalui WhatsApp.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Di mana lokasi UMKM Kemayoran?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "UMKM Kemayoran berada di wilayah Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor, Jawa Barat — bukan Kemayoran, Jakarta Pusat. Katalog ini melayani pembeli dari Gunung Putri, Ciangsana, Bojong Kulur, Nagrak, Wanaherang, Cileungsi, Citeureup, dan sekitarnya.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Bagaimana cara membeli produk di Katalog UMKM Kemayoran?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Pilih produk di katalog, buka halaman detailnya, lalu klik tombol Pesan via WhatsApp atau Beli Sekarang. Anda akan terhubung langsung dengan penjual untuk menanyakan stok, harga, dan pembayaran — tanpa perantara dan tanpa biaya tambahan dari platform.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Produk apa saja yang dijual di UMKM Kemayoran?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Kategori produk di UMKM Kemayoran meliputi Kuliner, Masakan Siap Saji, Camilan & Minuman, Frozen Food, Makanan & Hampers, Sembako & Rumah Tangga, serta Fesyen & Aksesoris dan kerajinan tangan dari warga Kemayoran, Gunung Putri, Bogor.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Bagaimana cara bergabung sebagai UMKM di katalog ini?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Pelaku usaha di Kemayoran dan sekitar Gunung Putri dapat bergabung secara gratis melalui halaman Gabung di situs ini. Syaratnya memiliki nomor WhatsApp aktif dan produk yang siap dipasarkan. Setelah disetujui admin, produk Anda tampil di katalog dan peta lokasi UMKM.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Apakah bisa memesan hampers atau pesanan acara dari UMKM Kemayoran?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Bisa. Lihat kategori Makanan & Hampers untuk pilihan bingkisan dan paket acara dari UMKM Kemayoran, lalu hubungi penjual melalui WhatsApp untuk jumlah, isi paket, dan jadwal pengiriman.",
                  },
                },
              ],
            }),
          }}
        />
        <div className="max-w-4xl mx-auto px-4 md:px-6 scroll-reveal">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-bold tracking-tight">
              Sering <span className="text-forest">Ditanyakan</span>
            </h2>
            <p className="text-xs md:text-sm text-warm-gray mt-2">
              Tentang katalog digital UMKM Kemayoran, Gunung Putri, Bogor
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              {
                q: "Apa itu UMKM Kemayoran?",
                a: "Katalog digital produk usaha lokal Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor. Ada 30+ UMKM terverifikasi dengan 60+ produk yang bisa dipesan langsung ke penjual via WhatsApp.",
              },
              {
                q: "Di mana lokasi UMKM Kemayoran?",
                a: "Kemayoran, Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor, Jawa Barat — bukan Kemayoran, Jakarta Pusat. Melayani juga pembeli dari Bojong Kulur, Nagrak, Wanaherang, Cileungsi, Citeureup, dan sekitarnya.",
              },
              {
                q: "Bagaimana cara membeli produk di katalog ini?",
                a: "Buka halaman produk, klik Pesan via WhatsApp atau Beli Sekarang, lalu selesaikan pesanan langsung dengan penjual. Tanpa perantara dan tanpa biaya tambahan dari platform.",
              },
              {
                q: "Produk apa saja yang tersedia?",
                a: "Kuliner, masakan siap saji, camilan & minuman, frozen food, makanan & hampers, sembako & kebutuhan rumah tangga, serta fesyen & aksesoris dan kerajinan warga lokal.",
              },
              {
                q: "Bagaimana cara bergabung sebagai UMKM?",
                a: "Gratis melalui halaman Gabung. Syaratnya nomor WhatsApp aktif dan produk siap dipasarkan. Setelah disetujui admin, produk Anda tampil di katalog dan peta lokasi.",
              },
              {
                q: "Apakah bisa memesan hampers untuk acara?",
                a: "Bisa — cek kategori Makanan & Hampers, lalu chat penjual via WhatsApp untuk jumlah, isi paket, dan jadwal pengiriman.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group bg-white rounded-2xl border border-cream-warm px-5 py-4"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm md:text-base font-semibold text-noir">
                  {item.q}
                  <Icon name="chevronDown" size={16} className="shrink-0 text-forest transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-xs md:text-sm leading-relaxed text-cool-gray">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 scroll-reveal">
          <div className="market-frame relative flex flex-col items-start justify-between gap-7 overflow-hidden rounded-[1.75rem] bg-hutan px-6 py-9 shadow-[0_18px_42px_rgba(10,37,64,0.16)] md:flex-row md:items-center md:gap-6 md:rounded-[2.5rem] md:px-14 md:py-14">
            <img src="/images/decor/market-gift-basket.png" alt="" aria-hidden="true" loading="lazy" decoding="async" className="decor-asset right-[-4rem] -bottom-24 hidden w-64 rotate-[5deg] opacity-35 md:block md:w-80" />
            <img src="/images/decor/market-flower-wave.png" alt="" aria-hidden="true" loading="lazy" decoding="async" className="decor-asset right-[27%] top-5 hidden w-52 opacity-35 md:block" />
            <div className="relative z-10 max-w-lg">
              <span className="mb-3 inline-flex border-l-2 border-forest-bright pl-2 text-[10px] font-bold uppercase tracking-[0.14em] text-forest-bright">Untuk pelaku usaha</span>
              <h2 className="max-w-[16rem] text-[1.65rem] font-bold leading-[1.12] tracking-tight text-white sm:max-w-none md:text-3xl lg:text-4xl">
                Punya Usaha di Kemayoran?
                <br />
                <span className="text-forest-bright">Bergabung Sekarang!</span>
              </h2>
              <p className="mt-3 max-w-[29rem] text-sm leading-5 text-white/75 md:text-sm md:leading-relaxed">
                Gratis, mudah, dan bantu usahamu lebih dikenal warga serta wisatawan. Daftar sebagai UMKM di katalog digital Kemayoran.
              </p>
            </div>
            <Link
              href="/gabung"
              className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-laut px-6 py-3.5 text-sm font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-laut-deep hover:shadow-card-hover sm:w-auto md:px-8 md:text-base"
            >
              Daftar Sekarang <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
