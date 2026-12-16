# Product Designer & Engineer Portfolio

Website portfolio satu halaman untuk **product designer / product engineer** bertema gelap dengan aksen amber. Dibuka dengan _wordmark loader_ dan hero **PORTFOLIO** beranimasi _scramble_, lalu section About, Case Studies, Archive, Services, Process, Experience, Testimonials dan Contact. Dibangun dengan Next.js, Tailwind CSS, GSAP dan Lenis (smooth scroll).

## ✨ Fitur

- **Wordmark loader** (`CODESIGN`) — otomatis di-_skip_ pada kunjungan berikutnya dalam satu sesi; scroll dikunci sampai loader selesai.
- **Smooth scrolling (Lenis)** yang tersinkron dengan GSAP ScrollTrigger, termasuk anchor link `#section`.
- **Header fixed** yang sembunyi saat scroll ke bawah + **menu fullscreen** beranimasi.
- **Hero** dengan text scramble `PORTFOLIO` dan tulisan tangan `Product Design`.
- **Marquee** skill miring dua arah yang bereaksi terhadap kecepatan & arah scroll.
- **About** — statement yang menyala per kata mengikuti scroll, tumpukan foto yang terbuka saat hover, statistik count-up.
- **Client logos** berjalan otomatis dan **objek 3D melayang** dengan parallax scroll.
- **Case Studies** — card project bertumpuk (_sticky stacking_) dengan parallax cover, metrik & tag.
- **Archive** — list semua project dengan preview gambar yang mengikuti kursor (desktop) / thumbnail (mobile).
- **Services** (accordion), **Process** (4 langkah + progress bar), **Experience**, **Toolkit**, **Recognition**, **Testimonials**.
- **Contact / footer** — email besar dengan tombol copy, jam lokal, wordmark raksasa yang ter-_reveal_ saat scroll.
- Responsif (mobile → desktop) dan menghormati `prefers-reduced-motion`.

## 🧰 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/) + **TypeScript**
- [Tailwind CSS 3](https://tailwindcss.com/)
- [GSAP 3](https://gsap.com/) + ScrollTrigger + [@gsap/react](https://gsap.com/resources/React/) (`useGSAP`)
- [Lenis](https://lenis.darkroom.engineering/) (smooth scroll)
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
│   ├── globals.css             # Tailwind, keyframes, grain overlay
│   ├── layout.js               # Root layout, font (Inter, Belanosima, Dancing Script, JetBrains Mono), metadata
│   └── page.js                 # Susunan section
├── components/
│   ├── IntroGate.tsx / Loader.tsx  # Loader → reveal konten
│   ├── SmoothScroll.jsx        # Lenis + ScrollTrigger + reveal [data-reveal]
│   ├── SiteHeader.jsx          # Header fixed + menu fullscreen
│   ├── HeroSection.jsx         # Hero
│   ├── MarqueeBand.jsx         # Marquee skill
│   ├── ClientLogos.jsx         # Strip logo klien (contoh)
│   ├── AboutSection.jsx        # About + statistik
│   ├── WorkSection.jsx         # Case studies (stacked cards)
│   ├── ArchiveSection.jsx      # List semua project
│   ├── ServicesSection.jsx     # Services accordion
│   ├── ProcessSection.jsx      # Process
│   ├── ExperienceSection.jsx   # Experience, toolkit, recognition
│   ├── TestimonialsSection.jsx # Testimoni
│   ├── JournalSection.jsx      # Artikel / latest notes
│   ├── ContactSection.jsx      # CTA + footer
│   ├── ScrambleText.jsx        # Efek text scramble
│   └── ui.jsx                  # Komponen kecil (label, judul, tombol, ikon)
├── data/content.js             # ⭐ SEMUA teks & data project ada di sini
├── public/assets/              # Gambar hero/about, logo, cover project (projects/), aset 3D & artikel (gen/)
└── tailwind.config.js          # Warna, font & animasi
```

## 🎨 Kustomisasi

- **Teks, project, experience, testimoni, email & sosial media** — semuanya di [`data/content.js`](data/content.js). Data project, experience, recognition dan testimoni saat ini masih **contoh**; ganti dengan milikmu sebelum dipublikasikan.
- **Cover project** — ganti file di [`public/assets/projects/`](public/assets/projects/) (rasio 4:3, format webp).
- **Brand loader** — konstanta `BRAND` di [`components/Loader.tsx`](components/Loader.tsx).
- **Warna & font** — [`tailwind.config.js`](tailwind.config.js) (`hero: #010102`, `accent: #FFA705`).
- **Kehalusan scroll** — opsi `lerp` di [`components/SmoothScroll.jsx`](components/SmoothScroll.jsx).

## ☕ Traktir Kopi

Kalau project ini bermanfaat dan kamu mau mendukung, boleh banget traktir kopi 😄

**👉 [lynk.id/fandy.codesign](https://lynk.id/fandy.codesign)**

Terima kasih banyak atas dukungannya! 🙏

## 🌐 Ikuti / Connect

Yuk follow & ngobrol soal desain dan coding:

- 📸 **Instagram** — [@fandy.codesign](https://instagram.com/fandy.codesign)
- 🎵 **TikTok** — [@fandy.codesign](https://tiktok.com/@fandy.codesign)
