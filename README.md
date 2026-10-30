# Portofolio Muhammad Indra Fata

Website portofolio statis dengan Vue dan Vite. Menampilkan pengalaman QA, proyek, keahlian, pendidikan, serta kontak berdasarkan CV. Dilengkapi animasi, pilihan bahasa Indonesia/Inggris, dan tema terang/gelap. Tidak memerlukan backend, database, API, atau environment variable.

## Menjalankan di komputer

Gunakan Node.js **22.12 atau lebih baru** dan npm. Buka terminal di folder proyek, lalu jalankan:

```sh
npm install
npm run dev
```

Buka alamat yang muncul di terminal, biasanya `http://127.0.0.1:5173`.

Untuk menghasilkan file produksi dan memeriksanya secara lokal:

```sh
npm run build
npm run preview
```

Hasil build berada di folder `dist`. Node.js digunakan saat pengembangan dan build; pengunjung menerima berkas statis.

## Pemeriksaan

```sh
npm run check
```

Pengujian browser tersedia untuk navigasi, tampilan responsif, bahasa, tema, detail proyek, kontak, unduhan CV, dan aksesibilitas. Jalankan server di satu terminal, lalu jalankan perintah berikut di terminal lain:

```sh
npx playwright install chromium
npm test
```

Secara default pengujian memakai `http://127.0.0.1:5173`. Variabel opsional `TEST_BASE_URL` dapat diarahkan ke server preview produksi. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` dapat dipakai jika Chromium sudah tersedia di lokasi lain. Alat pengujian tidak diperlukan oleh pengunjung website.

Catatan pembuatan ilustrasi dan prompt tersedia di [docs/visual-assets.md](docs/visual-assets.md).

## Mengubah isi

- Edit `src/data/portfolio.js` untuk profil, pengalaman, proyek, keahlian, pendidikan, organisasi, dan pelatihan. Teks bilingual menggunakan bentuk `{ id: 'Indonesia', en: 'English' }`.
- Edit `src/App.vue` untuk teks antarmuka dan susunan halaman, serta `src/style.css` untuk tampilan.
- Ganti `public/CV-Muhammad-Indra-Fata-QA.pdf` untuk memperbarui unduhan CV. Pertahankan nama berkas agar tombol unduhan tetap berfungsi.

Isi bersumber dari CV yang diberikan. Keterangan pekerjaan dan pendidikan yang bertanggal **“Sekarang”** mengikuti CV; perbarui jika status berubah. CV tidak menyertakan foto, tautan proyek, atau repository. Ilustrasi proyek di website adalah visual pendukung, bukan screenshot hasil proyek asli.

## Deploy ke Vercel gratis

Proyek ini disiapkan untuk deploy; belum dipublikasikan ke Vercel.

1. Unggah kode proyek ke repository GitHub. Folder `node_modules`, `dist`, dan `tmp` tidak perlu diunggah.
2. Masuk ke Vercel dengan akun pribadi dan pilih paket **Hobby**.
3. Pilih **Add New → Project**, lalu import repository GitHub tersebut.
4. Gunakan pengaturan **Framework Preset: Vite**, **Build Command: `npm run build`**, dan **Output Directory: `dist`**. Root Directory adalah folder yang berisi `package.json`.
5. Klik **Deploy**. Setelah berhasil, gunakan alamat subdomain `vercel.app` yang diberikan Vercel. Domain sendiri bersifat opsional.

Paket [Vercel Hobby](https://vercel.com/docs/plans/hobby) tersedia gratis untuk penggunaan pribadi nonkomersial sesuai batas pemakaiannya. Portofolio ini tidak membutuhkan langganan berbayar atau pembelian domain. Panduan integrasi tersedia di [dokumentasi resmi Vite di Vercel](https://vercel.com/docs/frameworks/frontend/vite).
