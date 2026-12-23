"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/Icon";
import VideoEmbed from "@/components/common/VideoEmbed";

/*
 * Hero media card — pola ditiru dari komponen library web:
 * Tabbed Carousel Banner (shadcn.io) + carousel shadcn/Embla.
 * Satu permukaan media full-bleed, tab segmented kaca melayang,
 * panah melayang, indikator segmen, teks di gradasi bawah.
 */

const AUTO_SLIDE_INTERVAL = 5500;
const SWIPE_THRESHOLD = 40;

const DEFAULT_SLIDES = [
  { id: "default-1", imageUrl: "/image-header/1.webp", title: "Katalog resmi produk dan kuliner UMKM Kemayoran", subtitle: "Pilihan warga minggu ini", link: "/catalog" },
  { id: "default-2", imageUrl: "/image-header/2.webp", title: "Temukan karya lokal, dukung usaha sekitar", subtitle: "Transaksi langsung via WhatsApp", link: "/catalog" },
];

const MODES = [
  { id: "banner", label: "Banner" },
  { id: "video", label: "Video" },
];

const fixBrandCaps = (text = "") => text.replace(/\bumkm\b/gi, "UMKM");
const isGenericBrandTitle = (text = "") => /^umkm kemayoran$/i.test(text.trim());

export default function HeroShowcase({ banners = [], sellerVideos = [], fallbackTitle = "" }) {
  const slides = useMemo(() => banners?.length
    ? banners.map((banner, index) => ({
        id: banner.id || `banner-${index}`,
        imageUrl: banner.imageUrl,
        title: isGenericBrandTitle(banner.title) && fallbackTitle
          ? fallbackTitle
          : fixBrandCaps(banner.title || "Promo dan agenda warga"),
        subtitle: "Pilihan minggu ini",
        link: banner.link || null,
      }))
    : DEFAULT_SLIDES, [banners, fallbackTitle]);

  const [mode, setMode] = useState("banner");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const total = slides.length;
  const currentSlide = slides[currentIndex] || slides[0];
  const featuredVideo = sellerVideos.find((seller) => seller.videoUrl)?.videoUrl || "";

  useEffect(() => {
    if (mode !== "banner" || total <= 1 || isPaused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setCurrentIndex((index) => (index + 1) % total), AUTO_SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [mode, total, isPaused]);

  const moveSlide = (direction) => setCurrentIndex((index) => (index + direction + total) % total);
  const handleTouchStart = (event) => { setTouchStart(event.touches[0].clientX); setIsPaused(true); };
  const handleTouchEnd = (event) => {
    setIsPaused(false);
    if (touchStart === null || mode !== "banner") return;
    const difference = touchStart - event.changedTouches[0].clientX;
    if (Math.abs(difference) > SWIPE_THRESHOLD) moveSlide(difference > 0 ? 1 : -1);
    setTouchStart(null);
  };

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) { video.play(); setIsVideoPlaying(true); }
    else { video.pause(); setIsVideoPlaying(false); }
  };

  const toggleVideoMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsVideoMuted(video.muted);
  };

  const controlButton =
    "grid size-9 shrink-0 place-items-center rounded-full border border-white/25 bg-hutan-dark/45 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-hutan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div
      className="hero-showcase-container relative overflow-hidden rounded-[1.75rem] bg-hutan shadow-[0_24px_55px_-18px_rgba(18,63,43,0.45)] ring-1 ring-hutan/15 sm:rounded-[2rem]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div
        className="relative aspect-[4/3] min-h-[360px] w-full overflow-hidden sm:aspect-[16/11] sm:min-h-[410px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          role="tabpanel"
          aria-label="Banner info dan promo"
          aria-hidden={mode !== "banner"}
          className={`absolute inset-0 transition-opacity duration-500 ${mode === "banner" ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {slides.map((slide, index) => (
            <div key={slide.id} className={`absolute inset-0 transition-opacity duration-700 ${index === currentIndex ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}>
              <Image src={slide.imageUrl} alt={slide.title} fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 50vw" className="hero-cinematic-image object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
        </div>

        <div
          role="tabpanel"
          aria-label="Video profil UMKM"
          aria-hidden={mode !== "video"}
          className={`absolute inset-0 bg-hutan-dark transition-opacity duration-500 ${mode === "video" ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {mode === "video" && (featuredVideo ? (
            <VideoEmbed url={featuredVideo} title="Video profil UMKM Kemayoran" className="h-full w-full rounded-none border-0 [&>iframe]:h-full [&>iframe]:object-cover" />
          ) : (
            <video ref={videoRef} autoPlay muted={isVideoMuted} loop playsInline preload="none" poster="/image-header/1.webp" className="absolute inset-0 h-full w-full object-cover" aria-label="Video profil UMKM Kemayoran"><source src="/hero-video.mp4" type="video/mp4" /></video>
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        </div>

        <div className="absolute inset-x-4 top-4 z-30 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md sm:text-[11px]">
            {mode === "banner" ? "Info & promo" : "Video UMKM"}
          </span>
          <div role="tablist" aria-label="Pilih tampilan etalase" className="flex items-center gap-0.5 rounded-full border border-white/20 bg-hutan-dark/45 p-1 backdrop-blur-md">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                onClick={() => setMode(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-white ${mode === item.id ? "bg-white text-hutan" : "text-white/70 hover:text-white"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-4 bottom-5 z-30 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-6">
          {mode === "banner" ? (
            <div className="min-w-0 max-w-[30rem]">
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-forest-bright">{currentSlide.subtitle}</p>
              <h2 className="text-[1.35rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-3xl">{currentSlide.title}</h2>
              {currentSlide.link && (
                <Link href={currentSlide.link} className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-hutan shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Lihat katalog <Icon name="arrowRight" size={13} />
                </Link>
              )}
            </div>
          ) : (
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest-bright">Profil usaha lokal</p>
              <h2 className="mt-1.5 text-[1.35rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-3xl">Geliat warga Kemayoran</h2>
              <p className="mt-1.5 text-[11px] font-medium text-white/70">
                {featuredVideo ? "Video dari pelaku UMKM" : isVideoMuted ? "Berputar tanpa suara" : "Suara aktif"}
              </p>
            </div>
          )}

          {mode === "banner" && total > 1 && (
            <div className="flex shrink-0 items-center gap-2 pb-0.5">
              <button type="button" onClick={() => moveSlide(-1)} aria-label="Banner sebelumnya" className={controlButton}><Icon name="chevronLeft" size={14} /></button>
              <button type="button" onClick={() => moveSlide(1)} aria-label="Banner berikutnya" className={controlButton}><Icon name="chevronRight" size={14} /></button>
            </div>
          )}
          {mode === "video" && !featuredVideo && (
            <div className="flex shrink-0 gap-2 pb-0.5">
              <button type="button" onClick={toggleVideoPlay} aria-label={isVideoPlaying ? "Jeda video" : "Putar video"} className={controlButton}><Icon name={isVideoPlaying ? "pause" : "play"} size={13} /></button>
              <button type="button" onClick={toggleVideoMute} aria-label={isVideoMuted ? "Aktifkan suara" : "Matikan suara"} className={controlButton}><Icon name={isVideoMuted ? "volumeOff" : "volumeOn"} size={14} /></button>
            </div>
          )}
        </div>

        {mode === "banner" && total > 1 && (
          <div className="absolute inset-x-4 bottom-2.5 z-30 flex gap-1.5 sm:inset-x-6" aria-hidden="true">
            {slides.map((slide, index) => (
              <span key={slide.id} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${index === currentIndex ? "bg-forest-bright" : "bg-white/30"}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
