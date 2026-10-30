# Hasil pemeriksaan

Diperiksa pada 31 Oktober 2026 terhadap hasil build produksi lokal. Website belum dipublikasikan ke Vercel.

- `npm run check`: lulus.
- `npm run build`: lulus.
- Playwright: 5 dari 5 pengujian lulus.
- Layout: tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, dan 1440 px dalam kedua bahasa.
- Pemeriksaan axe: tidak ada pelanggaran yang ditemukan untuk aturan WCAG A/AA yang dijalankan, pada tema terang, tema gelap, serta dialog proyek.
- Tombol pengalaman, dialog proyek, Escape/fokus, menu mobile, preferensi bahasa/tema, clipboard email, tautan kontak, dan berkas unduhan PDF diperiksa.
- Preferensi reduced motion menonaktifkan animasi. Animasi hero berjalan pada pengaturan normal.
- Tampilan desktop, mobile, dan kedua tema diperiksa melalui screenshot.

## Lighthouse

Audit lokal menggunakan simulasi perangkat mobile bawaan Lighthouse:

| Kategori | Skor |
| --- | ---: |
| Performance | 96 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

LCP 0,9 detik; CLS 0; Total Blocking Time 230 ms. Angka ini adalah hasil pengujian lokal, bukan pengukuran pengunjung nyata; hasil pada perangkat dan jaringan lain dapat berbeda.

## Batas pemeriksaan

Tautan LinkedIn, email, dan telepon dicocokkan dengan CV dan atribut tautan diperiksa. Tidak ada pesan yang dikirim. CV tidak menyediakan tautan live atau repository proyek, sehingga ringkasan proyek dibuka sebagai dialog lokal. Langkah autentikasi akun, import repository, dan deployment Vercel belum dilakukan.
