'use client'
import { useEffect, useRef, useState } from 'react'

// Leaflet CSS & JS dimuat secara dinamis hanya saat komponen ini dipakai,
// sehingga tidak memblokir render halaman lain.
function loadLeaflet() {
  return new Promise((resolve, reject) => {
    // Jika sudah dimuat sebelumnya, langsung resolve
    if (window.L) { resolve(window.L); return; }

    // Inject CSS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link')
      link.id = 'leaflet-css'
      link.rel = 'stylesheet'
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
      document.head.appendChild(link)
    }

    // Inject JS
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
    script.async = true
    script.onload = () => resolve(window.L)
    script.onerror = reject
    document.body.appendChild(script)
  })
}

export default function MultiPinMap({ markers, center, zoom = 13 }) {
  const el = useRef(null)
  const mapRef = useRef(null)
  const [visible, setVisible] = useState(false)

  // IntersectionObserver: muat peta hanya saat elemen masuk viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }, // mulai load 200px sebelum masuk viewport
    )
    if (el.current) observer.observe(el.current)
    return () => observer.disconnect()
  }, [])

  // Inisialisasi Leaflet setelah elemen terlihat
  useEffect(() => {
    if (!visible || !el.current || mapRef.current) return
    let map

    loadLeaflet().then((L) => {
      if (!el.current) return
      map = L.map(el.current, { zoomControl: false }).setView(center, zoom)
      mapRef.current = map
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://openstreetmap.org/copyright">OSM</a>',
        maxZoom: 19,
      }).addTo(map)
      // Kontainer bisa masih 0px saat Leaflet init (lazy viewport):
      // paksa hitung ulang ukuran + kunci view ke wilayah layanan.
      const valid = (markers || []).filter(
        (m) => Number.isFinite(m.lat) && Number.isFinite(m.lng),
      )
      requestAnimationFrame(() => {
        map.invalidateSize()
        if (valid.length > 1) {
          map.fitBounds(valid.map((m) => [m.lat, m.lng]), { padding: [36, 36] })
        } else {
          map.setView(center, zoom)
        }
      })
      if (valid.length) {
        valid.forEach((m) => {
          L.marker([m.lat, m.lng]).addTo(map).bindPopup(m.name)
        })
        if (valid.length > 1) {
          map.fitBounds(valid.map((m) => [m.lat, m.lng]), { padding: [36, 36] })
        }
      } else {
        // Belum ada toko yang memasang titik: tandai wilayah layanannya saja,
        // jangan tampilkan peta kosong yang terlihat rusak.
        L.marker(center)
          .addTo(map)
          .bindPopup('Kemayoran, Ciangsana, Gunung Putri, Bogor')
        L.circle(center, { radius: 2200, color: '#2e7d4f', weight: 1.5, fillOpacity: 0.08 }).addTo(map)
      }
    }).catch(console.error)

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [visible, center, zoom, markers])

  return (
    <div
      ref={el}
      className="w-full h-full rounded-xl md:rounded-2xl z-0 bg-cream-warm"
      aria-label="Peta lokasi UMKM Kemayoran"
    />
  )
}
