# RBC — Rama Beach Resort & Villas website

Salinan (backup) website **https://ramabeachhotel.com/**, diambil 7 Des 2026.

> Ini salinan hasil build yang tayang di internet (HTML/CSS/JS jadi), **bukan source code Astro aslinya**.
> Source code asli (Astro v7.1.6 + React + Tailwind) dan project Vercel-nya dipegang developer (Guirez).

## Isi folder

| Folder | Isi |
|---|---|
| `site/` | Semua halaman (14 halaman + 404), CSS, JS komponen React (CheckAvailability, Header, OffersSlider, Popup, RoomSlider, dll), font, logo, gambar header |
| `guirez-assets/ramabeach/` | 138 file dari `storage.guirez.com/ramabeach/`: foto kamar, galeri, offers, events, video `new-rama.webm`, menu PDF (Dewi Sinta, Spa) |

Halaman: `/`, `/accommodations`, `/special-offers`, `/experiences` (+ dewi-sinta-restaurant, gym, outdoor-swimming-pool, tennis), `/restaurant`, `/spa`, `/events`, `/whats-on`, `/gallery`, `/contact`.

## Catatan

- Di dalam `site/`, gambar konten masih menunjuk ke `https://storage.guirez.com/...`. Salinannya ada di `guirez-assets/` sebagai backup.
- Tracking yang terpasang di kode: GTM `GTM-W7FXLPQZ`, GA4 `G-ZK9PMKTPZT` dan `G-7Z163B9ZJE`, Meta Pixel.
- Booking engine: SwiftBook (`swiftbook.io`, propertyId 21817), di luar situs.

## Buka di komputer

```bash
cd site && python3 -m http.server 8000
```

Lalu buka http://localhost:8000/index.html
