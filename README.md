# Creative Design Portfolio — Hero Section

Landing **hero section** portfolio bertema gelap dengan _wordmark loader_, teks raksasa **PORTFOLIO** beranimasi _scramble/decode_, dan tulisan kursif **Creative Design** ber-efek tulisan tangan (_trim path_). Dibangun dengan Next.js, Tailwind CSS, dan GSAP.

## ✨ Fitur

- **Wordmark loader** (`CODESIGN`) — huruf slide up satu per satu, garis bawah ter-_draw_, lalu loader ter-_wipe_ sembari halaman muncul. Otomatis di-_skip_ pada kunjungan berikutnya dalam sesi yang sama (`sessionStorage`).
- **Hero choreography** — setiap komponen slide-in berurutan (navbar → kartu → PORTFOLIO → gambar → Creative Design).
- **Text scramble / decode** pada teks `PORTFOLIO`.
- **Handwriting reveal** pada teks `Creative Design`.
- Responsif & memakai font Google: **Inter**, **Belanosima**, **Dancing Script**.

## 🧰 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/) + **TypeScript**
- [Tailwind CSS 3](https://tailwindcss.com/)
- [GSAP 3](https://gsap.com/) + [@gsap/react](https://gsap.com/resources/React/) (`useGSAP`)
- [Font Awesome 6](https://fontawesome.com/) (ikon)

## 🚀 Get Started

### Prasyarat

- **Node.js** versi 18.17 atau lebih baru
- **npm** (atau `pnpm` / `yarn`)

### 1. Clone repository

```bash
git clone <url-repository-ini>
cd text-scramble
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. _Note: jika port 3000 terpakai, Next.js otomatis pindah ke 3001._

### 4. Build untuk production

```bash
npm run build
npm run start
```

## 📜 Script yang Tersedia

| Perintah        | Keterangan                                   |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Menjalankan server development               |
| `npm run build` | Build aplikasi untuk production              |
| `npm run start` | Menjalankan hasil build production           |
| `npm run lint`  | Menjalankan linting (ESLint bawaan Next.js)  |

## 📁 Struktur Proyek

```
.
├── app/
│   ├── globals.css        # Tailwind + keyframes animasi
│   ├── layout.js          # Root layout + load font (Inter, Belanosima, Dancing Script)
│   └── page.js            # Halaman utama (IntroGate + HeroSection)
├── components/
│   ├── HeroSection.jsx    # Hero section utama
│   ├── IntroGate.tsx      # Gate loader → reveal konten halaman
│   ├── Loader.tsx         # Wordmark loader (GSAP)
│   └── ScrambleText.jsx   # Efek text scramble/decode
├── public/assets/         # Gambar & logo (img-hero, img-about, logo-ipsum)
└── tailwind.config.js     # Konfigurasi warna, font, & animasi
```

## 🎨 Kustomisasi

- **Brand loader** — ubah konstanta `BRAND` di [`components/Loader.tsx`](components/Loader.tsx).
- **Warna & font** — atur di [`tailwind.config.js`](tailwind.config.js) (`hero: #010102`, `accent: #FFA705`).
- **Aset gambar/logo** — ganti file di [`public/assets/`](public/assets/).
- **Timing animasi** — sesuaikan `animationDelay` pada [`components/HeroSection.jsx`](components/HeroSection.jsx).

## ☕ Traktir Kopi

Kalau project ini bermanfaat dan kamu mau mendukung, boleh banget traktir kopi 😄

**👉 [lynk.id/fandy.codesign](https://lynk.id/fandy.codesign)**

Terima kasih banyak atas dukungannya! 🙏
