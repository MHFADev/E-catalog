import Link from "next/link";
import Icon from "@/components/common/Icon";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata = {
  title: "Tentang UMKM Kemayoran — Katalog Digital Gunung Putri, Bogor",
  description:
    "UMKM Kemayoran adalah inisiatif katalog digital yang menghubungkan pelaku UMKM Kemayoran, Kecamatan Gunung Putri, Kabupaten Bogor dengan pembeli. Jelajahi produk lokal dan hubungi penjual langsung via WhatsApp.",
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    type: "website",
    url: `${siteUrl}/about`,
    title: "Tentang UMKM Kemayoran",
    description:
      "Inisiatif katalog digital produk UMKM Kemayoran, Gunung Putri, Bogor — etalase online usaha lokal yang mudah dicari dan langsung terhubung ke WhatsApp penjual.",
    images: [{ url: `${siteUrl}/icon.png`, alt: "UMKM Kemayoran" }],
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center py-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          Tentang <span className="text-forest">Inisiatif</span>
        </h1>
        <p className="text-lg text-warm-gray max-w-xl mx-auto leading-relaxed">
          Menghubungkan pelaku UMKM Kemayoran dengan calon pembeli melalui
          platform katalog digital yang modern dan mudah digunakan.
        </p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col gap-12">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">
            Latar Belakang
          </h2>
          <div className="text-base leading-relaxed text-cool-gray space-y-4">
            <p>
              Kemayoran — wilayah administratif Kecamatan Gunung Putri,
              Kabupaten Bogor — memiliki banyak pelaku UMKM yang produknya belum
              terpusat dalam satu platform digital yang mudah diakses calon
              pembeli. Kemayoran di sini adalah wilayah Kemayoran di Ciangsana,
              Kecamatan Gunung Putri, Kabupaten Bogor — bukan Kemayoran,
              Jakarta Pusat.
            </p>
            <p>
              <strong>E-Catalog UMKM Kemayoran</strong> hadir sebagai solusi
              etalase digital yang menampilkan seluruh produk UMKM secara
              terstruktur, mudah dicari berdasarkan kategori, dan memungkinkan
              calon pembeli langsung menghubungi penjual melalui WhatsApp hanya
              dengan satu klik.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">
            Cara Kerja
          </h2>
          <ol className="pl-5 flex flex-col gap-4 text-base leading-relaxed text-cool-gray list-decimal">
            <li>
              <strong>Jelajahi</strong> produk berdasarkan kategori atau gunakan
              fitur pencarian.
            </li>
            <li>
              <strong>Klik</strong> produk yang menarik untuk melihat detail
              lengkap.
            </li>
            <li>
              <strong>Beli</strong> melalui tombol Beli Sekarang (masuk dengan
              akun pembeli), atau hubungi penjual langsung via WhatsApp.
            </li>
            <li>
              <strong>Transaksi</strong> dilakukan langsung antara pembeli dan
              penjual di luar platform.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">
            Untuk UMKM
          </h2>
          <p className="text-base leading-relaxed text-cool-gray">
            Ingin produk UMKM Anda tampil di katalog ini? Buka halaman <Link href="/gabung" className="font-semibold text-forest hover:underline">Gabung</Link> untuk mendaftarkan usaha dan produk Anda. Syarat: memiliki nomor WhatsApp aktif dan produk fisik yang siap dipasarkan.
          </p>
        </section>

        <section id="cara-belanja" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold tracking-tight mb-4">
            Cara Belanja
          </h2>
          <ol className="pl-5 flex flex-col gap-4 text-base leading-relaxed text-cool-gray list-decimal">
            <li>Cari produk di <Link href="/catalog" className="font-semibold text-forest hover:underline">katalog</Link> atau lewat kolom pencarian di beranda.</li>
            <li>Buka detail produk, lalu klik <strong>Beli Sekarang</strong>.</li>
            <li>Masuk dengan akun pembeli bila diminta, isi data pesanan, lalu selesaikan checkout.</li>
            <li>Konfirmasi pembayaran dan pengiriman langsung dengan penjual melalui WhatsApp.</li>
          </ol>
        </section>

        <section id="faq" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold tracking-tight mb-4">
            FAQ &amp; Bantuan
          </h2>
          <div className="flex flex-col gap-5 text-base leading-relaxed text-cool-gray">
            <div>
              <h3 className="font-semibold text-noir">Apakah belanja di sini gratis?</h3>
              <p>Menjelajahi katalog gratis. Harga produk dan ongkos kirim dibayar langsung ke penjual sesuai kesepakatan.</p>
            </div>
            <div>
              <h3 className="font-semibold text-noir">Kenapa harus masuk untuk checkout?</h3>
              <p>Akun pembeli membuat pesanan dan ulasan Anda tercatat, dan penjual tahu siapa yang memesan.</p>
            </div>
            <div>
              <h3 className="font-semibold text-noir">Bagaimana cara mendaftarkan usaha saya?</h3>
              <p>Buka halaman <Link href="/gabung" className="font-semibold text-forest hover:underline">Gabung</Link>, isi data usaha dan nomor WhatsApp aktif, lalu tunggu verifikasi pengelola.</p>
            </div>
            <div>
              <h3 className="font-semibold text-noir">Kemayoran yang mana ini?</h3>
              <p>Kemayoran di Ciangsana, Kecamatan Gunung Putri, Kabupaten Bogor — bukan Kemayoran, Jakarta Pusat.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
