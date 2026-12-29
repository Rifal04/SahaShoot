# SahaShoot — Photography & Videography Studio Web App

Website portofolio, pemutar showreel, paket harga (IDR/USD), formulir booking dengan estimasi biaya otomatis, dukungan dua bahasa (**ID / EN**), pilihan tema **Dark & Light**, **ubah logo & favicon**, **Admin CMS lengkap**, serta integrasi database **Google Sheets (Apps Script)**.

## Akses Admin CMS
- Klik tombol **Admin CMS** di footer website atau buka URL `/#admin`
- **Username default:** `admin`
- **Password default:** `sahashoot2026`
- Kredensial bisa diubah di menu **Pengaturan Web → Akses Login Admin**

## Cara Menggunakan Google Sheets sebagai Database (Copy-Paste Apps Script)
File script siap copy-paste tersedia di **`google-apps-script/Code.gs`**.

1. Buat **Google Spreadsheet** baru di [sheets.google.com](https://sheets.google.com)
2. Klik menu **Ekstensi (Extensions) → Apps Script**
3. Hapus semua kode bawaan di `Code.gs`, lalu **copy-paste seluruh isi file `google-apps-script/Code.gs`**
4. Klik **Save** (`Ctrl+S`)
5. *(Opsional)* Pilih fungsi `setupDatabase` di toolbar atas → klik **Run** → izinkan akses Spreadsheet
6. Klik tombol biru **Deploy → New deployment**
   - **Select type:** `Web app`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Klik **Deploy** → salin URL Web App yang berakhiran `/exec`
7. **Hubungkan ke website SahaShoot:**
   - **Cara cepat (tes di browser):** Buka Admin CMS → **Pengaturan Web → Database Google Sheets** → tempel URL `/exec` → klik **Tes & Hubungkan** → klik **Kirim Konten ke Sheets**.
   - **Cara permanen (untuk semua pengunjung saat deploy):** Tempel URL `/exec` ke environment variable **`VITE_SHEETS_API_URL`** di Vercel/Netlify, atau langsung isi `DEFAULT_SHEETS_API_URL` di `src/config/sheetsConfig.ts` sebelum build.

> Setelah terhubung, Spreadsheet otomatis memiliki 3 tab:
> - **`CMS_Content`** — seluruh konten website (terpecah otomatis aman di bawah batas 50.000 karakter per sel)
> - **`Inquiries`** — semua pesanan booking masuk dalam format tabel rapi
> - **`Admin_Auth`** — username & password admin

## Cara Menjalankan di Komputer Lokal
```bash
npm install
npm run dev
```

## Build & Deploy
```bash
npm run build
npm run preview
```
- **Vercel:** Upload ke GitHub lalu import di [vercel.com](https://vercel.com) (otomatis terdeteksi sebagai Vite, output `dist/`). Tambahkan env var `VITE_SHEETS_API_URL` jika memakai Google Sheets.
- **Netlify:** Jalankan `npm run build` lalu *drag & drop* folder `dist/` ke [app.netlify.com/drop](https://app.netlify.com/drop).
