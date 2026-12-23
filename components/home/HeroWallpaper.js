"use client";

import DriftWall from "./DriftWall";

/*
 * Wallpaper hero: DriftWall foto produk warga yang bergerak pelan di latar,
 * di-blur sedikit dan ditutup gradasi krem supaya teks + card etalase tetap
 * jadi fokus. Murni dekorasi: pointer-events-none dan aria-hidden.
 */
export default function HeroWallpaper({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -inset-6 opacity-90 blur-[2px] saturate-[0.9]">
        <DriftWall
          items={items}
          columns={6}
          tileWidth={190}
          tileHeight={126}
          gap={16}
          radius={16}
          tilt={14}
          turn={-12}
          perspective={1200}
          depth={120}
          speed={24}
          direction="up"
          variance={0.45}
          fade={0.5}
          dim={0.85}
          overlayColor="#f7f5ed"
        />
      </div>
      {/* Lapisan penenang: konten di atasnya harus tetap terbaca jelas */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fbfaf6]/62 via-[#f7f5ed]/48 to-[#f7f5ed]/88" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#fbfaf6]/86 via-[#f7f5ed]/45 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_30%_45%,rgba(251,250,246,0.5),transparent_70%)]" />
    </div>
  );
}
