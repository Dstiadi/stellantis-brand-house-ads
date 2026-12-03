# Panduan Lengkap: Editing, Hosting hingga Google Ads
**Stellantis Brand House — PT. Wahana Wirawan Palembang (Indomobil Group)**
*Jeep • Citroën • Leapmotor | Freedom of Mobility for Everyone*

---

## TAHAP 1: EDITING & PERSONALISASI DATA SALES (WAJIB SEBELUM ONLINE)

1. **Edit Identitas Sales & Showroom di [js/config.js](file:///C:/Users/asus/.gemini/antigravity/scratch/dealer-mobil-ads/js/config.js)**
   - **`business.address`**: Isi alamat jalan lengkap showroom di Palembang (contoh: Jl. ... No. ..., Palembang) beserta kode pos.
   - **`business.email`**: Gunakan email resmi showroom atau email sales resmi.
   - **`salesConsultant.name` & `role`**: Ganti `"Nama Sales Anda"` dengan nama lengkap Sales Advisor yang bertanggung jawab atas prospek.
   - **`contact.whatsappNumber`**: Masukkan nomor WhatsApp aktif format internasional tanpa tanda `+` atau spasi (contoh: `6281278901234`).
   - **`contact.phoneDisplay` & `phoneHref`**: Sesuaikan nomor telepon untuk tombol *Click-to-Call*.

2. **Periksa Harga & Foto/Video Unit di [js/config.js](file:///C:/Users/asus/.gemini/antigravity/scratch/dealer-mobil-ads/js/config.js)**
   - Daftar 5 unit sudah disesuaikan dengan brosur resmi:
     - **Jeep (4 Doors, 2 Doors, Gladiator)**: `Rp 2.471.000.000`
     - **Citroën Ë-C3**: `Rp 245.000.000`
     - **Citroën C3 Aircross**: `Rp 308.900.000`
     - **Leapmotor B10**: `Rp 490.000.000`
     - **Leapmotor C10**: `Rp 509.000.000`
   - **Menambahkan Foto Khusus Leapmotor B10 & C10**: Saat ini Leapmotor menggunakan `assets/images/car-ev.svg` + preview brosur. Tambahkan foto asli unit B10 (putih) & C10 (hijau) ke `assets/images/` lalu perbarui properti `image` di `js/config.js`.
   - **Memasang Video Asli (MP4 / YouTube)**:
     - Ubah `videoType: "youtube"` dan isi `videoUrl: "https://www.youtube.com/watch?v=..."`, **atau**
     - Simpan video ke `assets/videos/nama.mp4`, ubah `videoType: "mp4"` dan `videoUrl: "assets/videos/nama.mp4"`.

3. **Sambungkan Penyimpanan Data Form ([js/app.js](file:///C:/Users/asus/.gemini/antigravity/scratch/dealer-mobil-ads/js/app.js))**
   - Di dalam fungsi `bindLeadForms`, saat ini form memvalidasi nomor WA, mengirim event `generate_lead`, lalu redirect ke `thank-you.html`.
   - Sebelum website di-hosting, tambahkan integrasi `fetch(...)` (misal ke **Netlify Forms**, **Formspree**, atau **Google Apps Script / Google Sheets**) agar setiap nama & nomor WhatsApp prospek tidak hilang dan langsung masuk ke notifikasi sales.

---

## TAHAP 2: PERSIAPAN & PROSES HOSTING (WAJIB HTTPS & CEPAT)

1. **Pemilihan Domain & Platform Hosting**
   - Gunakan domain profesional yang mencerminkan merek atau dealer (contoh: `stellantispalembang.id` atau `salesstellantispalembang.com`). *Catatan: Hindari nama domain yang melanggar kebijakan merek dagang jika tidak memiliki otorisasi resmi.*
   - Pilihan hosting cepat untuk website statis ini: **Netlify**, **Vercel**, **Cloudflare Pages**, atau **cPanel/Shared Hosting** lokal Indonesia.

2. **Hal Teknis Wajib Saat Upload Hosting**
   - **Aktifkan SSL / HTTPS**: Google Ads **menolak** landing page yang masih memakai `http://` tanpa SSL. Pastikan seluruh URL mengarah ke `https://` dengan gembok aman aktif.
   - **Pastikan File Gambar & Video Terkompresi**: Kompres foto `.jpg` (idealnya `< 200 KB` per gambar atau ubah ke `.webp`) agar skor *Mobile PageSpeed* cepat (> 80), karena 70–85% klik Google Ads berasal dari HP.
   - **Uji Semua Link & Halaman Setelah Live**:
     - Buka `https://domain-anda.com/`
     - Uji buka `https://domain-anda.com/privacy-policy.html` (wajib bisa diakses!)
     - Uji isi form dari awal sampai masuk ke `https://domain-anda.com/thank-you.html`
     - Uji klik tombol WhatsApp di desktop maupun HP (pastikan membuka `wa.me/628...` dengan teks pesan yang benar).

---

## TAHAP 3: PEMASANGAN TRACKING KONVERSI (SEBELUM BOOST GOOGLE ADS)

Jangan pernah menyalakan iklan Google Ads sebelum pelacakan konversi terpasang, agar algoritma Google bisa mencari calon pembeli potensial (*Smart Bidding*), bukan sekadar klik sembarangan.

1. **Buat Akun Google Tag Manager (GTM) & Google Analytics 4 (GA4)**
   - Pasang script GTM di `<head>` pada `index.html` dan `thank-you.html` (hapus komentar script GTM di bagian atas kedua file tersebut).
2. **Buat Conversion Action di Google Ads (`Goals > Conversions > Summary`)**
   - **Konversi 1 (Utama — Submit Form)**: Gunakan pemicu URL tujuan yang mengandung `thank-you.html` (*Page Load*) **atau** event GTM `generate_lead`.
   - **Konversi 2 (Utama — Klik WhatsApp)**: Gunakan pemicu event `contact_whatsapp` dari `js/tracking.js` melalui GTM Custom Event Trigger.
   - **Konversi 3 (Sekunder — Klik Telepon & Simulasi Kredit)**: Gunakan event `contact_phone` dan `calculate_credit`.
3. **Verifikasi dengan Google Tag Assistant**
   - Gunakan mode *Preview* di GTM, coba isi form hingga `thank-you.html` dan klik tombol WA, pastikan tag konversi Google Ads berstatus **Fired**.

---

## TAHAP 4: SETUP & BOOST KAMPANYE GOOGLE ADS

1. **Pengaturan Akun & Billing**
   - Siapkan akun di `ads.google.com`, pilih mode **Expert Mode** (jangan Smart Campaign agar kontrol kata kunci akurat).
   - Verifikasi identitas pengiklan (*Advertiser Verification* — penting untuk industri otomotif/dealer resmi) dan isi metode pembayaran.

2. **Rekomendasi Struktur Kampanye Search (Paling Efektif untuk Sales Mobil)**
   - **Objective**: *Leads* (Prospek).
   - **Network**: Pilih *Search Network* saja terlebih dahulu (nonaktifkan *Display Network* di kampanye Search agar anggaran tidak bocor ke aplikasi/game HP).
   - **Lokasi Target**: *Palembang* & *Sumatera Selatan* (pilih opsi **"Presence: People in or regularly in your targeted locations"** — JANGAN pilih *Presence or interest* agar iklan tidak muncul ke orang luar kota yang tidak relevan).
   - **Bagi Ad Group Berdasarkan Merek/Model (Message Match)**:
     - **Ad Group 1 — Jeep**: Keyword `"harga jeep rubicon palembang"`, `"dealer resmi jeep palembang"`, `"kredit jeep wrangler rubicon"`.
     - **Ad Group 2 — Citroën Ë-C3 & Aircross**: Keyword `"harga citroen ec3 palembang"`, `"mobil listrik citroen 200 jutaan"`, `"promo citroen c3 aircross"`.
     - **Ad Group 3 — Leapmotor EV**: Keyword `"harga leapmotor b10"`, `"leapmotor c10 indonesia"`, `"dealer leapmotor palembang"`.
   - **Tambahkan Negative Keywords (Wajib agar budget tidak terbuang)**:
     - `bekas`, `second`, `seken`, `rental`, `sewa`, `modifikasi`, `sparepart`, `mainan`, `diecast`, `lowongan kerja`, `wallpaper`, `gambar`.

3. **Penulisan Iklan (RSA) & Aset Ekstensi**
   - **Headlines (15 slot)**: Masukkan harga persis brosur, nama showroom, dan USP (`Jeep Wrangler Rubicon`, `Citroën Ë-C3 Rp 245 Jt`, `Leapmotor B10 & C10 EV`, `Garansi Baterai Seumur Hidup*`, `Free Service & Part*`, `Stellantis Brand House Palembang`).
   - **Ad Assets (Ekstensi Wajib)**:
     - *Call Asset*: Nomor telepon sales aktif.
     - *Sitelink Assets*: Arahkan ke `#katalog`, `#video-highlight`, `#simulasi-kredit`, dan `#galeri-showroom`.
     - *Callout Assets*: `Cash & Kredit`, `Terima Trade In`, `Free Service & Part*`, `Indomobil Group`.
     - *Image Assets*: Upload foto showroom & unit asli ke aset gambar Google Ads.

4. **Checklist Anti-Penolakan Kebijakan Google Ads**
   - Nama PT (**PT. Wahana Wirawan Palembang**), alamat showroom fisik, nomor telepon, dan email terlihat jelas di Footer.
   - Halaman `privacy-policy.html` dapat dibuka normal dan ditautkan dekat form.
   - Tanda bintang (`*`) pada klaim *Garansi Baterai Seumur Hidup\** dan *Free Service & Part\** dijelaskan syarat & ketentuannya di halaman.
