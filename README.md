# Jero Kajanan Profile

Halaman profil & tautan resmi Jero Kajanan. Satu **kartu kaca** di atas latar
**animasi WebGL hangat**, berisi logo, nama usaha, satu baris tagline, label jenis
usaha, dan empat tautan (Instagram, menu, lokasi, TikTok). Arah visual dan batasannya
ditulis di [DESIGN.md](DESIGN.md), yang menjadi sumber keputusan tampilan.

Dibangun dengan **Astro 7** (static output, adapter Vercel), **React 19** untuk satu
komponen island, **Framer Motion** untuk satu entrance singkat, **Tailwind CSS 4**
lewat plugin Vite, **daisyUI 5** untuk komponen isi dan tema `coffee`, **Glassy UI**
(`GlassPanel`) untuk permukaan kartu, **GradFlow** untuk latar shader WebGL, serta
font **Playfair Display** dan **Outfit** yang di-self-host lewat `@fontsource` (tanpa
permintaan ke pihak ketiga). Tidak ada `tailwind.config.*`; konfigurasi daisyUI, font,
dan jembatan token kaca ada di `src/styles/style.css`.

Struktur mengikuti konvensi shadcn: `components.json`, alias `@/*` → `src/*`,
`src/lib/utils.ts` (`cn` dari `clsx` + `tailwind-merge`), dan komponen UI di
`src/components/ui/`. Komponen Glassy UI hasil `shadcn add` berada terpisah di
`src/components/glassyui/`.

## Perintah

```bash
npm run dev                                      # server lokal di http://localhost:4321
npm run build                                    # build produksi (dist/ dan .vercel/output/)
npm run preview                                  # tinjau hasil build secara lokal
npm run optimize:images                          # regenerasi WebP multi-ukuran dari logo-optimized.png
npx astro check                                  # type-check TypeScript + file .astro
npx shadcn@4.14.1 add @glassyui/glass-panel      # pasang/perbarui komponen kaca (sudah terpasang)
```

## Struktur

```text
├── public/photo/            # aset logo (PNG sumber + WebP multi-ukuran)
├── src/
│   ├── components/
│   │   ├── DemoOne.tsx      # pratinjau kartu kaca di atas latar animasi
│   │   ├── ProfileCard.tsx  # kartu, tautan, popup logo (React)
│   │   ├── glassyui/        # 11 file hasil `shadcn add @glassyui/glass-panel`
│   │   │   ├── glass-panel.tsx / glass-surface.tsx / glass-provider.tsx
│   │   │   ├── lib/         # preferences, refraction, slab optics, scene context
│   │   │   └── styles/liquid.css
│   │   └── ui/
│   │       └── stripe-like-gradient-shader.tsx  # latar GradFlow, warna coffee
│   ├── layouts/
│   │   └── Layout.astro     # HTML, data-theme + data-lg-theme, metadata, font, skip link
│   ├── lib/
│   │   └── utils.ts         # cn() untuk shadcn
│   ├── pages/
│   │   ├── index.astro      # halaman utama
│   │   └── demo.astro       # pratinjau kartu kaca di /demo
│   └── styles/
│       └── style.css        # @theme font + @plugin daisyui + jembatan token kaca
├── scripts/
│   └── optimize-images.mjs  # regenerasi WebP dari logo-optimized.png
├── anti-slop/               # catatan audit (arsip historis, tidak disentuh)
├── components.json          # konfigurasi struktur shadcn
├── DESIGN.md                # arah desain (sumber keputusan visual)
├── tsconfig.json            # alias @/* → src/*
├── astro.config.mjs
└── package.json
```

## Catatan desain

- **Clean slate memakai daisyUI**: tidak ada palet, token hex, atau gradient CSS
  buatan. Seluruh warna berasal dari tema bawaan `coffee` (`base-100/200/300`,
  `base-content`, `primary`, `primary-content`). Berkas sumber palet 32-stop lama
  (`warna.md`) dihapus pemilik saat rombak; tidak ada berkas palet yang dirujuk kode.
- **Satu mode tampil**: `data-theme="coffee"` + `data-lg-theme="dark"`,
  `color-scheme: dark`, `theme-color #1e151d`. `<GlassProvider defaultTheme="dark">`
  mencegah OS terang membalik kaca. Tidak ada toggle, tidak ada `theme-controller`,
  tidak ada variant `dark:`; `setPreferences` tidak pernah dipanggil.
- **Latar animasi**: `gradflow` shader `stripe` (`speed 0.4`, `scale 1`,
  `noise 0.08`), tiga warnanya `#c59f61` / `#db924c` / `#1e151d` = `base-content` /
  `primary` / `base-200`. Latar `absolute inset-0`, `pointer-events-none`,
  `aria-hidden="true"`, di bawah kartu (`z-10`). `bg-base-200` tetap fallback bila
  WebGL gagal.
- **Kartu kaca**: `GlassPanel variant="card" preset="standard" elevation="raised"`,
  digerakkan entrance-nya lewat `motion.create(GlassPanel)` tanpa wrapper DOM tambahan.
  `card-body`, `avatar`, `badge`, `divider`, `menu`, `modal`, dan `btn` tetap daisyUI.
  Empat baris tautan sengaja tetap buram untuk menjaga kontras; hanya judul, tagline,
  badge, dan divider yang duduk langsung di atas kaca.
- **Warna kaca tetap `coffee`**: `src/styles/style.css` punya satu blok jembatan
  `html[data-theme="coffee"]` yang memetakan token `--lg-*` (defaultnya putih
  dingin/aksen biru) ke token `coffee`. Karena tinta krem lebih gelap dari tinta putih
  bawaan library, dua penyesuaian disengaja dipakai: `--lg-glass-brightness: 0.3`
  dan veil `oklch(21% .021 329.708 / .6)` pada `::before`. Hasilnya smoked glass:
  shader masih terlihat bergerak samar, teks tetap nyaman. Rincian ada di
  [DESIGN.md](DESIGN.md).
- **Gerak dibatasi**: GradFlow berhenti sendiri saat `prefers-reduced-motion` (satu
  frame statis), tab tersembunyi, atau canvas di luar layar. `prefers-reduced-transparency`
  membuat kaca kembali ke `base-100` buram (kartu gelap semula), `prefers-contrast: more`
  menaikkan keburaman. Kaca sendiri statis: tanpa lens, tanpa refraction.
- **Komponen**: Glassy UI hanya untuk satu permukaan terluar; daisyUI untuk semua isi.
  `primary` dipakai satu titik diam (ring logo); sisanya hanya umpan balik interaksi.
- **Dial ENERGY 3 / RHYTHM 1 / MOTION 2**: satu komposisi; energi ada di latar, gerak
  ada di latar + entrance < 1 s + hover/tekan/fokus. Popup memakai focus trap + Escape
  bawaan `<dialog>`.
- **Aksesibilitas**: kontras diukur dari pixel screenshot pada 5 frame animasi
  (worst case 6.36:1 judul, 5.00:1 teks sekunder, 3.85:1 panah non-teks, 6.15:1 ring
  primer); baris tautan tetap 7.21 / 5.53 / 4.15:1. Indikator fokus terlihat (outline
  `primary` pada logo, `ring` pada tautan karena daisyUI `menu` mematikan outline saat
  `:focus-visible`), skip link, `aria-label` / `aria-hidden` / `alt`, dan dialog di atas
  kaca. Tabel lengkap ada di [DESIGN.md](DESIGN.md).
- **CSS kustom terpusat**: `style.css` hanya berisi `@theme` untuk dua font,
  `@plugin "daisyui"`, satu blok jembatan token kaca (ditulis di luar `@layer` agar
  mengalahkan `liquid.css` tanpa `!important`), satu aturan veil `::before`, satu blok
  `prefers-contrast`, dan satu blok `prefers-reduced-motion`. Tidak ada CSS per
  komponen.

## Pratinjau

- `/` — halaman utama.
- `/demo` — kartu kaca di atas latar animasi, tanpa tautan, untuk menguji material
  kaca dan kontras secara terpisah.
