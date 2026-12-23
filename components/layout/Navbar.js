"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Icon from "@/components/common/Icon";
import RecentSearches, { rememberRecentSearch } from "@/components/common/RecentSearches";

import { useUser } from "@/lib/useUser";
import { useSellerAccount } from "@/lib/useSellerAccount";
import { createClient } from "@/lib/supabase/client";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useUser();
  const { account: sellerAccount, loading: sellerLoading } = useSellerAccount();
  const isSeller =
    sellerAccount?.status === "approved" && Boolean(sellerAccount?.seller_id);
  // [ADMIN PANEL] Deteksi halaman panel admin (kecuali halaman login admin).
  // Dipakai untuk menampilkan label "Admin" non-klikabel menggantikan tombol "Masuk".
  const isAdminPanel =
    pathname.startsWith("/admin") && pathname !== "/admin/login";
  const inputRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  // Di beranda, search hero adalah satu-satunya kolom pencarian di layar
  // pertama. Search navbar baru muncul setelah pengguna scroll melewati hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
    setMobileProfileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const goToSearch = (value) => {
    const q = value.trim().replace(/\s+/g, " ");
    setSearchOpen(false);
    if (!q) {
      router.push("/catalog");
      return;
    }
    rememberRecentSearch(q);
    setTerm(q);
    router.push(`/catalog?search=${encodeURIComponent(q)}`);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    goToSearch(term);
  };

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setProfileOpen(false);
    setMenuOpen(false);
    router.push("/login");
    router.refresh();
  };

  const links = [
    { href: "/", label: "Beranda", icon: "store" },
    { href: "/catalog", label: "Katalog", icon: "search" },
    { href: "/artikel", label: "Artikel", icon: "file" },
    { href: "/about", label: "Tentang", icon: "info" },
  ];

  return (
    <header className="market-header sticky top-0 z-50 border-b shadow-navbar backdrop-blur-xl">
      <div ref={searchRef} className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="h-14 md:h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/icon.png"
              alt="UMKM Kemayoran"
              width={36}
              height={36}
              priority
              className="h-8 md:h-9 w-auto"
            />
            <span className="font-bold text-sm md:text-base text-noir hidden sm:block">
              UMKM Kemayoran
            </span>
          </Link>

          {/* Search bar (desktop) */}
          <form
            onSubmit={submitSearch}
            className={`relative hidden lg:flex flex-1 max-w-xl items-center gap-2 pl-4 pr-1.5 h-11 bg-white/80 border border-forest/15 rounded-xl focus-within:border-forest/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-forest/10 transition-all duration-300 ${pathname === "/" && !scrolled ? "pointer-events-none -translate-y-1 opacity-0" : "opacity-100"}`}
            aria-hidden={pathname === "/" && !scrolled}
          >
            <Icon name="search" size={16} className="text-muted" />
            <input
              ref={inputRef}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onFocus={() => setSearchOpen(true)}
              placeholder="Cari produk UMKM Kemayoran…"
              className="flex-1 bg-transparent text-sm text-noir outline-none placeholder:text-muted"
              aria-label="Cari produk"
            />
            <button
              type="submit"
              className="shrink-0 flex items-center gap-1 px-4 h-8 text-sm font-bold text-white bg-hutan hover:bg-forest rounded-lg transition-colors"
            >
              <Icon name="search" size={13} /> Cari
            </button>
            <RecentSearches query={term} open={searchOpen} onSelect={goToSearch} />
          </form>

          <nav className="hidden md:flex items-center gap-0.5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2 text-sm font-medium rounded-full transition-colors ${
                  pathname === l.href
                    ? "text-forest bg-forest/10"
                    : "text-cool-gray hover:text-noir hover:bg-cream"
                }`}
              >
                {l.label}
              </Link>
            ))}
            {/* [NAVBAR GUEST/LOGIN] Tombol Daftar UMKM hanya muncul untuk
                pengguna yang SUDAH LOGIN dan BELUM punya toko terverifikasi. */}
            {user && !isSeller && (
              <Link
                href="/seller"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-4 text-sm font-semibold text-forest transition-all hover:-translate-y-0.5 hover:border-forest hover:shadow-sm"
              >
                <Icon name="arrowRight" size={15} /> Daftar UMKM
              </Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex items-center gap-1.5 pl-3 pr-2.5 py-2 text-sm font-semibold text-noir-soft hover:bg-cream rounded-full transition-colors"
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                >
                  <Icon name="user" size={15} /> Profil
                  <Icon
                    name={profileOpen ? "chevronUp" : "chevronDown"}
                    size={12}
                    className="text-muted"
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-60 bg-white border border-cream-warm rounded-2xl shadow-xl overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-cream-warm">
                      <div className="text-sm font-bold text-noir truncate">
                        {sellerAccount?.sellers?.name || "Profil Saya"}
                      </div>
                    </div>
                    <div className="p-1.5">
                      <Link
                        href="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-noir-soft hover:bg-cream transition-colors"
                      >
                        <Icon name="idCard" size={16} className="text-forest" />
                        Detail Profil
                      </Link>
                      <Link
                        href="/seller"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-noir-soft hover:bg-cream transition-colors"
                      >
                        <Icon name="store" size={16} className="text-forest" />
                        Toko Saya
                      </Link>
                      <Link
                        href="/settings"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-noir-soft hover:bg-cream transition-colors"
                      >
                        <Icon
                          name="settings"
                          size={16}
                          className="text-forest"
                        />
                        Pengaturan
                      </Link>
                    </div>
                    <div className="p-1.5 border-t border-cream-warm">
                      <button
                        onClick={logout}
                        className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Icon name="logout" size={16} />
                        Keluar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : isAdminPanel ? (
              // [ADMIN PANEL] Label "Admin" non-klikabel sebagai penanda sedang berada di panel admin.
              <span className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-forest bg-forest/10 rounded-full">
                <Icon name="user" size={15} /> Admin
              </span>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-noir-soft hover:bg-cream rounded-full transition-colors"
              >
                <Icon name="user" size={15} className="text-forest" /> Masuk
              </Link>
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-transparent hover:border-cream-warm hover:bg-cream transition-all"
            aria-label="Menu navigasi"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <Icon name="close" size={22} />
            ) : (
              <Icon name="menu" size={22} />
            )}
          </button>
        </div>

        {/* Search bar (mobile) */}
        <form
          onSubmit={submitSearch}
          className={`relative lg:hidden items-center gap-2 pl-4 pr-1.5 h-11 mb-3 bg-white/80 border border-forest/15 rounded-xl focus-within:border-forest/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-forest/10 transition-all ${pathname === "/" && !scrolled ? "hidden" : "flex"}`}
        >
          <Icon name="search" size={16} className="text-muted" />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            onFocus={() => setSearchOpen(true)}
            placeholder="Cari produk UMKM Kemayoran…"
            className="flex-1 bg-transparent text-sm text-noir outline-none placeholder:text-muted"
            aria-label="Cari produk"
          />
          <button
            type="submit"
            className="shrink-0 flex items-center gap-1 px-4 h-8 text-sm font-bold text-white bg-hutan hover:bg-forest rounded-lg transition-colors"
          >
            <Icon name="search" size={13} /> Cari
          </button>
          <RecentSearches query={term} open={searchOpen} onSelect={goToSearch} />
        </form>
      </div>

      {menuOpen && (
        <div className="menu-enter md:hidden border-t border-forest/10 bg-[var(--carrom-white)]/95 backdrop-blur-xl">
          <div className="px-4 py-3 space-y-1">
            {links.map((l) => {
              const isActive = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? "bg-forest/10 text-forest"
                      : "text-noir-soft hover:bg-cream"
                  }`}
                >
                  <span className={isActive ? "text-forest" : "text-cool-gray"}>
                    <Icon name={l.icon} size={20} />
                  </span>
                  {l.label}
                </Link>
              );
            })}
            <div className="pt-1 space-y-2">
              {user ? (
                <>
                  <button
                    onClick={() => setMobileProfileOpen((v) => !v)}
                    className="flex w-full items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-noir-soft hover:bg-cream transition-colors"
                    aria-expanded={mobileProfileOpen}
                  >
                    <span className="flex items-center gap-3">
                      <Icon name="user" size={20} /> Profil
                    </span>
                    <Icon
                      name={mobileProfileOpen ? "chevronUp" : "chevronDown"}
                      size={16}
                      className="text-muted"
                    />
                  </button>
                  {mobileProfileOpen && (
                    <div className="pl-4 space-y-1">
                      <Link
                        href="/profile"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-noir-soft hover:bg-cream transition-colors"
                      >
                        <Icon name="idCard" size={18} className="text-forest" />
                        Detail Profil
                      </Link>
                      <Link
                        href="/seller"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-noir-soft hover:bg-cream transition-colors"
                      >
                        <Icon name="store" size={18} className="text-forest" />
                        Toko Saya
                      </Link>
                      <Link
                        href="/settings"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-noir-soft hover:bg-cream transition-colors"
                      >
                        <Icon
                          name="settings"
                          size={18}
                          className="text-forest"
                        />
                        Pengaturan
                      </Link>
                      <button
                        onClick={logout}
                        className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Icon name="logout" size={18} />
                        Keluar
                      </button>
                    </div>
                  )}
                </>
              ) : isAdminPanel ? (
                // [ADMIN PANEL] Label "Admin" non-klikabel di menu mobile (mobile menu).
                <span className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-forest bg-forest/10">
                  <Icon name="user" size={20} /> Admin
                </span>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-noir-soft hover:bg-cream"
                >
                  <Icon name="user" size={20} /> Masuk
                </Link>
              )}
              {/* [NAVBAR GUEST/LOGIN] Di menu mobile pun, tombol Daftar UMKM
                  hanya tampil untuk pengguna yang sudah login dan BELUM punya toko terverifikasi */}
              {user && !isSeller && (
                <Link
                  href="/seller"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-forest/25 bg-white px-4 py-3 text-base font-semibold text-forest transition-all hover:border-forest hover:bg-forest/5"
                >
                  <Icon name="arrowRight" size={18} /> Daftar UMKM
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
