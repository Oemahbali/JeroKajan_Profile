# DESIGN.md, Jero Kajanan

Arah desain untuk halaman profil dan tautan Jero Kajanan. Dokumen ini adalah sumber
keputusan visual. Warna bukan token buatan sendiri: semuanya berasal dari tema bawaan
daisyUI `coffee`, termasuk tiga warna shader dan jembatan token kaca Glassy UI.

## Apa ini

Halaman satu layar untuk orang yang sudah tahu nama Jero Kajanan, biasanya dari
Instagram atau TikTok, lalu membuka tautan di bio. Tugas halaman ini sempit dan jelas:
membuat orang percaya ini tempat makan sungguhan, lalu mengantar ke menu, lokasi,
Instagram, atau TikTok. Tidak ada tujuan lain, jadi tidak ada section lain.

## Identitas

Jero Kajanan adalah masakan rumahan, bukan restoran korporat. Kalimatnya tetap tenang,
percaya diri, dan sehari-hari, tanpa kesan mewah atau "startup".

Arah visualnya adalah **clean slate memakai daisyUI 5**: satu tema bawaan `coffee`,
komponen bawaan daisyUI, dan warna semantik. Tidak ada gradient radial 32 stop, palet
hex buatan, blok token `:root` sendiri, maupun CSS kustom per komponen. Palet 32-stop
lama (dulu tersimpan di `warna.md`) tidak lagi dipakai dan tidak lagi dirujuk kode
maupun dokumen ini; yang tersisa hanyalah catatan bahwa palet itu pernah menjadi dasar
tema sebelumnya.

`coffee` dipilih karena gelap, hangat, dan bersahaja: latar cokelat tua, teks krem
hangat, aksen amber. Ini keputusan eksplisit pemilik ("clean slate, tema bawaan
daisyUI"), bukan penyimpangan dari dokumen.

Yang dijaga dari desain lama hanyalah **isi dan disiplin**: satu kartu, empat tautan
nyata, tipografi Playfair Display + Outfit, serta pemeriksaan kontras.

Dua tambahan berikutnya atas permintaan pemilik, keduanya tetap memakai palet `coffee`
yang sama:

1. **Latar animasi WebGL** (`gradflow`, shader `stripe`) di belakang kartu.
2. **Kartu kaca** Glassy UI `GlassPanel` sebagai permukaan kartu, menggantikan
   `card` daisyUI. Kaca ini mengaburkan dan meredupkan shader di belakangnya.

Keputusan kedua adalah revisi sadar terhadap aturan "kartu buram" dan "hanya komponen
daisyUI" yang berlaku di versi clean slate. Alasannya dan batasnya ditulis di bagian
**Kartu kaca** dan **Larangan khusus proyek ini**.

## Tema & warna

Tema diaktifkan sekali di `src/styles/style.css`:

```css
@plugin "daisyui" {
  themes: coffee --default;
  logs: false;
}
```

`<html>` memakai `data-theme="coffee"`. daisyUI menaruh `coffee` di `:where(:root)`
sebagai default sekaligus di `[data-theme=coffee]`, jadi tidak ada `theme-controller`,
tidak ada toggle, dan tidak ada variant `dark:`. Tema ini sudah menetapkan
`color-scheme: dark`; `Layout.astro` ikut menyetel `theme-color #1e151d`.

Seluruh warna ditulis sebagai **nama semantik daisyUI** di kelas Tailwind
(`bg-base-200`, `border-base-300`, `text-base-content/85`, `ring-primary`, ...).
Nilai literal hanya muncul di tiga tempat: `theme-color`, tiga konstanta `COFFEE`
(shader WebGL menerima RGB/hex, bukan oklch), dan blok **jembatan token** kaca.

| Peran | Kelas / token | Nilai (tema `coffee`) | Alasan |
| --- | --- | --- | --- |
| Latar halaman (fallback) | `bg-base-200` | `oklch(21% .021 329.708)` ≈ `#1e151d` | Warna dasar bila WebGL tidak tersedia. |
| Permukaan kartu | kaca `GlassPanel` | veil `oklch(21% .021 329.708 / .6)` di atas latar buram | Kaca asap gelap; bukan palet baru. |
| Permukaan fallback (reduced transparency) | `--lg-opaque-surface` = `base-100` | `oklch(24% .023 329.708)` ≈ `#261b25` | Kembali ke kartu buram semula. |
| Permukaan baris tautan | `bg-base-200` + `border-base-300` | `oklch(21% .021…)` / `oklch(16% .019…)` | Baris sengaja tetap buram (lihat bawah). |
| Latar badge ikon | `bg-base-300` | ≈ `#120a11` | Tingkat paling gelap, memisahkan glyph dari baris. |
| Teks utama | `text-base-content` | `oklch(72.354% .092 79.129)` ≈ `#c59f61` | Krem hangat, bukan putih murni. |
| Teks sekunder | `text-base-content/85` | sama, alpha 0.85 | Masih terasa redup, tapi lolos AA. |
| Panah tautan luar | `text-base-content/70` | sama, alpha 0.70 | 4.15:1, lolos 3:1 untuk UI non-teks. |
| Aksen | `primary` | `oklch(71.996% .123 62.756)` ≈ `#db924c` | Amber hangat. |
| Isi di atas aksen | `primary-content` | `oklch(14.399% .024 62.756)` | Dipakai hanya pada seleksi teks. |

`primary` dipakai hanya pada elemen paling penting, sekali saat diam — ring logo.
Sisanya murni umpan balik sesaat: outline fokus logo, ring fokus tautan, hover pada
border/ikon/panah, dan seleksi teks.

## Peta komponen

Halaman ini sekarang memakai **dua sistem komponen dengan peran yang tidak tumpang
tindih**: Glassy UI untuk satu permukaan kaca terluar, daisyUI untuk semua isi di
dalamnya. Tidak ada komponen Glassy UI kedua.

| Kebutuhan | Sumber | Kelas / komponen yang dipakai |
| --- | --- | --- |
| Permukaan kartu | Glassy UI | `GlassPanel variant="card" preset="standard" elevation="raised"` |
| Entrance kartu | Framer Motion | `motion.create(GlassPanel)` → tidak menambah wrapper DOM |
| Isi kartu | daisyUI | `card-body` (padding, flex column) — kelas ini berdiri sendiri, tidak butuh `.card` |
| Logo | daisyUI | `avatar` + `w-24 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100` |
| Label jenis usaha | daisyUI | `badge badge-outline badge-sm` |
| Pemisah section | daisyUI | `divider` berlabel "Tautan" |
| Daftar tautan | daisyUI | `menu w-full gap-2 p-0`, `<li>` berisi `<a>` |
| Popup logo | HTML native + daisyUI | `<dialog class="modal">` + `modal-box` + `modal-backdrop` |
| Tombol tutup | daisyUI | `btn btn-circle btn-ghost btn-sm` |
| Fokus tautan | utilitas Tailwind | `focus-visible:ring-2 focus-visible:ring-primary …` |

Catatan penting: daisyUI `menu` sengaja mematikan `outline-style` pada `:focus-visible`,
karena itu tautan memakai **ring berbasis box-shadow**. Tombol logo (di luar `menu`)
tetap memakai `outline-primary`. Keduanya terverifikasi tidak terpotong oleh
`overflow: hidden` pada permukaan kaca.

Warna brand pihak ketiga (pink Instagram, hijau Maps, teal TikTok) tidak masuk
palette. Keempat glyph memakai `currentColor`.

## Latar animasi

Di belakang kartu ada satu lapisan `GradFlow` dari paket `gradflow` (WebGL).
Komponennya ada di `src/components/ui/stripe-like-gradient-shader.tsx`, pratinjau
mandirinya di halaman `/demo`.

| Keputusan | Nilai | Alasan |
| --- | --- | --- |
| Tipe shader | `stripe` | Mengikuti referensi yang diminta pemilik. |
| Warna 1/2/3 | `#c59f61` / `#db924c` / `#1e151d` | `base-content`, `primary`, `base-200` dari tema `coffee`. |
| `speed` / `scale` / `noise` | `0.4` / `1` / `0.08` | Angka animasi dibiarkan persis seperti referensi. |
| Posisi | `absolute inset-0`, `pointer-events-none`, `aria-hidden="true"` | Latar dekoratif penuh layar di bawah kartu (`z-10`). |
| Konfigurasi | konstanta modul `CONFIG` | `config` adalah dependency `useMemo` di GradFlow; objek literal inline memicu transisi warna 700 ms tiap render. |

`bg-base-200` tetap ada sebagai warna dasar: bila WebGL gagal, halaman kembali polos
tanpa perubahan struktural. GradFlow menangani sendiri `prefers-reduced-motion`
(satu frame statis), `visibilitychange`, `IntersectionObserver`, dan `ResizeObserver`.

## Kartu kaca

`GlassPanel` dipasang lewat `npx shadcn@4.14.1 add @glassyui/glass-panel` (11 file di
`src/components/glassyui/`, termasuk `glass-provider.tsx`, `glass-surface.tsx`, dan
`styles/liquid.css`). `liquid.css` juga diimpor eksplisit di `Layout.astro` supaya
aturannya masuk stylesheet SSR, bukan menunggu hydrasi island React.

### Jembatan token (satu-satunya CSS kustom)

Glassy UI membawa token warnanya sendiri (`--lg-*`), yang defaultnya putih dingin dan
aksen biru `#0067d9`. Membiarkannya apa adanya akan memperkenalkan palet kedua. Karena
itu `src/styles/style.css` punya **satu blok terpusat** `html[data-theme="coffee"]`
yang memetakan:

`--lg-bg`, `--lg-foreground`, `--lg-muted-foreground`, `--lg-border`,
`--lg-control-surface(-hover)`, `--lg-opaque-surface`, `--lg-overlay-surface`,
`--lg-scrim`, `--lg-accent`, `--lg-accent-foreground`, `--lg-prominent-fill`,
`--lg-focus-ring`, `--lg-track`, `--lg-knob` → token `coffee` yang sama.

Blok ini sengaja ditulis **di luar `@layer`**: aturan tanpa layer mengalahkan aturan
bawaan `liquid.css` (di `@layer components`) tanpa perlu `!important`. Ini bukan CSS
per komponen; ini satu peta token untuk seluruh situs.

### Dua penyimpangan disengaja dari default library

Tinta `coffee` (`#c59f61`) jauh lebih gelap daripada `#f5f5f7` bawaan Glassy UI.
Jaminan kontras 4.5:1 dari library dihitung untuk tinta putih itu, jadi tidak berlaku
begitu warnanya diganti. Di atas shader amber yang terang, teks krem tanpa penyesuaian
jatuh ke ≈1:1. Dua penyesuaian dipakai:

| Penyesuaian | Nilai | Fungsi |
| --- | --- | --- |
| `--lg-glass-brightness` | `0.3` (default library `1`) | `backdrop-filter` meredupkan shader di belakang kaca. |
| veil `::before` | `oklch(21% .021 329.708 / .6)` (default library veil putih 8%) | Kaca asap gelap, bukan kaca bening. |

Hasilnya adalah **smoked glass**: latar tetap terlihat bergerak samar di balik kartu
(terverifikasi: rata-rata delta 3,68/px di area kaca selama 6 detik), tetapi teks
tetap nyaman. Token fisika lain (`--lg-slab-*`, quality tier, `prefers-contrast`)
sengaja tidak ditimpa agar safeguard bawaan library tetap hidup.

### Tema kedua yang dikunci

`<html>` memakai `data-theme="coffee"` **dan** `data-lg-theme="dark"`; island dibungkus
`<GlassProvider defaultTheme="dark">`. Jadi ada dua sistem atribut, tetapi **satu mode
tampil**: gelap. `defaultTheme` mencegah OS terang membalik kaca ke mode light. Kami
tidak pernah memanggil `setPreferences`, sehingga tidak ada pilihan yang ditulis ke
`localStorage glassy-ui-preferences`. Tidak ada toggle, tidak ada variant `dark:`.

Provider tetap diperlukan karena dialah yang menulis `data-lg-reduce-motion`,
`data-lg-reduce-transparency`, dan `data-lg-quality` ke `<html>` sesuai preferensi
sistem.

### Fallback aksesibilitas

| Preferensi | Perilaku | Status |
| --- | --- | --- |
| `prefers-reduced-motion: reduce` | GradFlow membeku pada satu frame; `data-lg-reduce-motion=1` mematikan gerak kaca | Terverifikasi: dua screenshot 1,6 s identik |
| `prefers-reduced-transparency: reduce` | `data-lg-reduce-transparency=1` → `::before` jadi `var(--lg-opaque-surface)` = `base-100` buram, `backdrop-filter: none` | Terverifikasi: kembali persis ke kartu gelap semula |
| `prefers-contrast: more` | brightness turun ke `0.22`, veil naik ke `0.82`, muted jadi krem penuh | Terverifikasi |
| WebGL gagal | `bg-base-200` polos | Struktur tidak berubah |

### Kenapa baris tautan tetap buram

`bg-base-200` + `border-base-300` pada empat baris **tidak** diubah jadi kaca. Ini
keputusan disengaja: hanya `<h1>`, tagline, badge, dan label divider yang duduk
langsung di atas kaca. Dengan membiarkan baris buram, angka kontras 7.21 / 5.53 /
4.15:1 tidak perlu dihitung ulang, dan kaca dapat dibuat sedikit lebih transparan
tanpa mengorbankan keterbacaan tautan.

## Tipografi

- **Playfair Display** untuk `<h1>` lewat `font-display`: serif bergaya papan nama
  warung lama, memberi kesan didirikan dan dirawat.
- **Outfit** untuk seluruh teks lain sebagai `--font-sans` default: sans geometris
  yang netral dan terbaca di ukuran kecil.

Keduanya didefinisikan di `@theme` pada `src/styles/style.css`, di-self-host lewat
`@fontsource`, tanpa permintaan pihak ketiga. Dua typeface, dua peran, tidak ada yang
ketiga.

## Komposisi

Satu lapisan latar animasi penuh layar, lalu satu kartu kaca `max-w-sm` di tengah
`min-h-screen bg-base-200` dengan `z-10`. Di dalam kartu urutannya: avatar, `<h1>`,
tagline, badge "Masakan rumahan", divider "Tautan", lalu menu empat tautan. Tiap
tautan tersusun atas badge ikon 40px, judul + subjudul, dan panah tautan luar. Tidak
ada navbar, hero, statistik, atau testimoni, karena halaman ini tidak punya konten
untuk itu. Jarak antar kelompok diatur lewat `card-body` plus margin, bukan padding
seragam di semua tempat.

## Dial

**ENERGY 3 / RHYTHM 1 / MOTION 2**

- **ENERGY 3**: latar animasi amber memberi energi di belakang kartu; kaca menangkap
  dan meredupkannya, bukan menambah warna baru. Komponen di dalam kartu tetap tenang.
- **RHYTHM 1**: hanya ada satu komposisi. Memvariasikan ritme di halaman satu kartu
  berarti menambah dekorasi, bukan informasi.
- **MOTION 2**: satu gerak latar berulang, selain entrance di bawah satu detik, umpan
  balik hover/tekan/fokus, dan transisi bawaan `<dialog>`. Kaca itu sendiri **statis**
  (`preset="standard"` → tanpa lens, tanpa refraction), jadi tidak menambah gerak.
  Gerak latar berhenti saat reduced motion, tab tersembunyi, atau canvas di luar
  layar. Tidak ada parallax dan tidak ada animasi pada komponen kartu.

Kalimatnya tetap tenang; dial mengatur warna dan gerak, bukan nada teks.

## Aksesibilitas

Angka berikut diukur pada build produksi di Chromium. Karena latar kaca adalah hasil
komposisi `backdrop-filter` + veil + shader yang bergerak, kontras **diukur dari pixel
screenshot** (bukan sekadar computed style) pada 5 frame animasi berjarak 1,5 detik;
yang dilaporkan adalah **nilai terburuk**. Warna semi-transparan dikomposisikan ke
latarnya lebih dulu, memakai rumus luminansi relatif WCAG 2.1.

| Pasangan | Rasio terburuk | Status |
| --- | --- | --- |
| `<h1>` / kaca | 6.36:1 | AA |
| Tagline `/85` / kaca | 5.00:1 | AA |
| Label divider `/85` / kaca | 5.00:1 | AA |
| Badge / kaca | 6.36:1 | AA |
| `primary` / kaca (ring logo, outline fokus) | 6.15:1 | lulus 3:1 |
| Judul tautan / baris buram | 7.21:1 | AA |
| Subjudul tautan `/85` / baris buram | 5.53:1 | AA |
| Panah tautan luar `/70` / baris buram (non-teks) | 4.15:1 | lulus 3:1 |
| Panah `/70` / kaca (non-teks) | 3.85:1 | lulus 3:1 |
| `primary-content` / `primary` (seleksi teks) | 7.77:1 | AAA |

`/70`, `/60`, dan `/50` **tidak** dipakai untuk teks: pada tema `coffee` ketiganya
jatuh di bawah AA. Itu alasan seluruh teks sekunder distandardisasi ke `/85`, dan
`/70` hanya dipakai pada panah non-teks.

Fokus, dialog, dan latar:

- Skip link "Lewati ke konten" menuju `<main id="main-content">`.
- Tombol logo: `focus-visible:outline-2 outline-offset-4 outline-primary`
  (terverifikasi `outline-style: solid`, `outline-offset: 4px`).
- Tautan: `focus-visible:ring-*` seperti pada peta komponen (terverifikasi
  `box-shadow` berisi ring-offset `base-100` + ring `primary` 4px).
- Popup memakai `<dialog>` + `showModal()`: focus trap, Escape, klik backdrop, dan
  pengembalian fokus ditangani browser. Terverifikasi `z-index: 999` di atas kaca
  (`z-index: 10`), Tab tetap di dalam dialog, Escape menutup.
- Latar animasi bersifat dekoratif: `aria-hidden="true"`, `pointer-events-none`, dan
  berada di bawah kartu, sehingga tidak mengganggu navigasi keyboard.
- `aria-label` pada tombol ikon, `aria-hidden` pada SVG dekoratif, `alt` pada gambar,
  `width`/`height` + `fetchpriority`, `target="_blank" rel="noopener noreferrer"`,
  serta markup semantik (`<main>`, `<nav>`, `<h1>`, `<ul>/<li>/<a>`, `<button>`).

## Batasan konten

- Tautan yang tampil hanya yang benar-benar ada: Instagram, menu, lokasi, TikTok.
- Tidak ada angka, testimoni, atau klaim keamanan tanpa sumber nyata.
- Badge "Masakan rumahan" adalah label jenis usaha yang sudah ada dalam deskripsi
  lama, bukan klaim pemasaran baru.
- Logo dan nama usaha adalah aset nyata pemilik, bukan buatan.
- Teks ditulis dalam bahasa Indonesia sehari-hari, tanpa kata pemasaran.

## Larangan khusus proyek ini

- Tanpa token warna atau hex buatan, tanpa blok `:root` berisi palet, tanpa palet
  32-stop lama sebagai sumber aktif. Pengecualian: tiga konstanta `COFFEE` (konversi
  token untuk WebGL) dan satu blok jembatan `--lg-*` → `coffee` di `style.css`.
- **Tepat satu** latar animasi WebGL (`gradflow`, `stripe`, warna `coffee`). Tanpa
  gradient CSS tambahan, orb, glow, partikel, mesh, bintang berkelip, atau lapisan
  animasi kedua. Kaca bukan lapisan animasi: `preset="standard"`, lens dan refraction
  mati.
- **Tepat satu** permukaan kaca (`GlassPanel` pada kartu utama). Tanpa `GlassDialog`,
  `GlassButton`, `GlassBadge`, atau komponen Glassy UI lain; isi kartu tetap daisyUI.
- Satu mode tampil (`coffee` + `data-lg-theme="dark"`), tanpa toggle dan tanpa
  `theme-controller`. `GlassProvider` boleh ada, tetapi `setPreferences` tidak pernah
  dipanggil.
- Tanpa warna brand pihak ketiga pada ikon, border, atau teks.
- Tanpa CSS kustom per komponen. Pengecualian eksplisit dan terpusat: `@theme` untuk
  font, satu blok jembatan token kaca, satu aturan `.lg-glass-surface::before` untuk
  veil, dan satu blok `prefers-reduced-motion`.
- Tanpa `outline: none` buatan atau indikator fokus yang tidak terlihat.
- Tanpa animasi berulang lain selain latar shader, dan latar itu wajib tetap
  menghormati reduced motion / tab tersembunyi / offscreen.
- Baris tautan tetap buram; jangan dibuat transparan demi "konsistensi kaca" tanpa
  mengukur ulang kontras.

## Catatan migrasi

| Versi ungu–lime sebelumnya | Clean slate daisyUI | Sekarang |
| --- | --- | --- |
| Gradient radial 32 stop dari `warna.md` | `bg-base-200` polos | `bg-base-200` + satu shader WebGL |
| 13 token warna + `--bg-gradient` di `:root` | warna semantik daisyUI | sama + jembatan `--lg-*` |
| `.card`, `.link`, `.popup` sebagai CSS kustom | kelas `card`, `menu`, `avatar`, `badge`, `divider`, `modal`, `btn` | `card` → `GlassPanel`; isi tetap daisyUI |
| Popup React + focus trap manual | `<dialog>` native | `<dialog>` native (tidak diubah) |
| `src/styles/style.css` ~290 baris | ~22 baris | 80 baris (jembatan token + veil) |
| `theme-color #331064` | `theme-color #1e151d` | sama |
| `DESIGN.md` berbasis rasio palet ungu–lime | dokumen clean slate | dokumen ini |
| `warna.md` sebagai sumber palet aktif | dihapus pemilik, tidak dirujuk | sama |
| `anti-slop/audit-*` | arsip historis, dibiarkan | sama |

Urutan penambahan setelah tabel di atas:

1. Struktur shadcn minimal (`components.json`, alias `@/*`, `src/lib/utils.ts`,
   `src/components/ui/`) + `gradflow`, `clsx`, `tailwind-merge`, `@astrojs/check`,
   `typescript`, dan halaman `/demo`.
2. `npx shadcn@4.14.1 add @glassyui/glass-panel` → `src/components/glassyui/`.
3. `data-lg-theme="dark"` di `Layout.astro`, `GlassProvider` di island, jembatan token
   di `style.css`, `motion.create(GlassPanel)` di `ProfileCard.tsx`.
4. `/demo` diubah dari pratinjau latar polos menjadi pratinjau kartu kaca di atas
   latar animasi, supaya perubahan bisa diuji terpisah dari halaman utama.
