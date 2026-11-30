# Setakarsa Brand & Web Asset Kit (`setakarsa.my.id`)

Paket aset lengkap untuk website personal branding & portofolio **Setakarsa — Arie Rizki Pratomo**.

## Daftar File Aset yang Dipakai (`assets/`)

Aset berikut **aktif digunakan** oleh `index.html`:

| File | Penggunaan |
|------|-----------|
| `setakarsa-logo-transparan.png` | Logo utama — navbar & footer |
| `gunungan-transparan.png` | Ilustrasi Gunungan Sirkuit — bagian *Hero* |
| `favicon-64x64.png` | Ikon tab browser (`64x64 px`) |
| `apple-touch-icon.png` | Ikon pintasan layar utama perangkat mobile (`180x180 px`) |
| `pattern-batik-circuit.svg` | Tekstur latar *Batik Parang Sirkuit* (dipanggil via CSS) |
| `pngBaru/logo-lengkap.png` | Gambar Open Graph / Twitter Card (URL absolut) |
| `css/tailwind.css` | Stylesheet hasil build Tailwind lokal |

## Aset Tidak Dipakai (`assets/unused/`)

Seluruh aset eksperimen/cadangan yang **tidak direferensikan** oleh `index.html` disimpan di folder `assets/unused/` agar struktur tetap rapi. Folder ini aman untuk dihapus bila ingin memperkecil ukuran deploy:

- Logo: `logo-setakarsa-dark.svg/.png`, `logo-setakarsa-light.svg/.png`, `setakarsa-transparan.svg`
- Gunungan: `gunungan-setakarsa.svg`, `gunungan-wayang-ai.svg/.png`, `gunungan.svg`, `gunungan.png`
- Lainnya: `icon-sk-monogram.svg/.png`, `huruf-s.svg/.png`, `tagline.png`, `teks-eta.png`, `teks-karsa.png`

## Build CSS (Tailwind Offline)

Website ini **tidak lagi memakai CDN Tailwind**. CSS dibangun secara lokal:

```bash
npm install          # sekali saja
npm run build:css    # hasilkan assets/css/tailwind.css (minified)
npm run watch:css    # mode watch saat development
```

## Cara Penggunaan di HTML
1. Letakkan `index.html` sejajar dengan folder `assets/` di *root* hosting `setakarsa.my.id`.
2. Untuk memanggil logo utama:
   ```html
   <img src="assets/setakarsa-logo-transparan.png" alt="Logo Setakarsa" class="h-10 w-auto">
   ```
3. Untuk memanggil ilustrasi Gunungan:
   ```html
   <img src="assets/gunungan-transparan.png" alt="Ilustrasi gunungan Setakarsa dengan motif sirkuit" class="h-64 sm:h-72 lg:h-80 w-auto">
   ```
