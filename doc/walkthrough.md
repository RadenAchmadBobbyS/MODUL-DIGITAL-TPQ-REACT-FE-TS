# Penyelesaian Modul Digital TPQ - Ustadz Zaki

Alhamdulillah, antarmuka frontend untuk TPQ Digital telah berhasil disiapkan! Aplikasi ini sudah berjalan dengan desain modern, "glassmorphism", warna cerah khas anak-anak, serta animasi yang interaktif menggunakan **Framer Motion**.

## 🛠️ Apa yang Sudah Dikerjakan

- **Setup & Instalasi**  
  Menambahkan TailwindCSS, Framer Motion, Zustand, Lucide React, dan React Router ke dalam project Vite yang sudah ada.
  
- **Komponen UI Modern**  
  Telah dibuat komponen dasar `Button`, `Card`, `Badge`, dan `ProgressBar` yang dirancang khusus dengan gaya anak-anak. Desain menggunakan border tebal dan membulat (`rounded-2xl`/`3xl`) serta efek *hover* yang hidup.
  
- **Layout & Routing Utama**  
  - **`Navbar`** & **`Sidebar`**: Dirancang dengan efek kaca transparan (*backdrop-blur*) yang indah.
  - **`PageWrapper`**: Membungkus seluruh aplikasi, memastikan sidebar bisa ditarik tutup di mobile.
  - Routing diatur di dalam `router.tsx` menggunakan `createBrowserRouter`.

- **Halaman Fungsional (Mockup)**
  - **`DashboardSantri.tsx`**: Menampilkan ucapan selamat datang, indikator "streak" belajar, total poin, dan grid modul dengan progress bar.
  - **`ModulHijaiyah.tsx`**: Halaman interaktif untuk belajar Hijaiyah, lengkap dengan animasi memantul (*bounce*) saat huruf dipilih.

- **🤖 Agen AI - Ustadz Zaki**
  - **`ChatWindow`**: Jendela chat *floating* (mengambang) di pojok kanan bawah dengan desain antarmuka percakapan interaktif.
  - **`ChatMessage`** & **`ChatInput`**: Bagian dari jendela chat agar santri dapat berkomunikasi secara langsung.

## 🎨 Cuplikan Desain (Screenshot)

*(Karena ini masih tahap pengembangan, Anda dapat melihat hasilnya dengan menjalankan aplikasi secara lokal. Berikut adalah panduannya)*

## 🚀 Cara Menjalankan

Buka terminal di folder project Anda, lalu ketik perintah berikut:

```bash
npm run dev
```

Buka URL yang tertera di terminal (biasanya `http://localhost:5173`) di browser Anda.

### Coba Hal Ini:
1. Klik pada modul **Hijaiyah** di Dashboard.
2. Di halaman Hijaiyah, cobalah memilih huruf di kotak sebelah kanan. Lihat animasi perpindahannya!
3. Klik tombol **Avatar (Pesan)** di pojok kanan bawah untuk membuka jendela obrolan dengan **Ustadz Zaki**, asisten AI kita.

## 📝 Langkah Selanjutnya (Next Steps)
- Menghubungkan aplikasi ini dengan **Supabase** untuk autentikasi santri/guru dan mengambil data progres secara nyata.
- Mengintegrasikan endpoint API LLM (Anthropic/Gemini) agar Ustadz Zaki bisa membalas chat secara cerdas sesuai dengan aturan dari `AGENT_RULES.md`.
- Mengembangkan modul lain seperti *Iqra*, *Tajwid*, dan *Doa*.
