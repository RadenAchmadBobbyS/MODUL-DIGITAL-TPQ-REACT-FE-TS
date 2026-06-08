# PROGRESS.md — TPQ Digital
> **File ini adalah satu-satunya file tracking progress proyek.**
> Agent wajib update file ini setiap kali menyelesaikan atau memulai sebuah fitur.
> Jangan buat file markdown tracking lain selain file ini.

---

*Terakhir diupdate: 2026-06-07 21:10 (WIB)*

---

## ✅ Sudah Selesai (dari sesi sebelumnya & saat ini)

- [x] Setup proyek: Tailwind, Framer Motion, Zustand, Lucide React, React Router
- [x] Komponen UI dasar: `Button.tsx`, `Card.tsx`, `Badge.tsx`, `ProgressBar.tsx`
- [x] Layout: `Navbar.tsx`, `Sidebar.tsx`, `PageWrapper.tsx`
- [x] Halaman awal: `DashboardSantri.tsx` (mockup), `ModulHijaiyah.tsx` (partial)
- [x] Komponen agen UI: `ChatWindow.tsx`, `ChatMessage.tsx`, `ChatInput.tsx`
- [x] Konstanta dasar: `hijaiyah.ts`, `surah.ts`, `doa.ts`
- [x] Routing dasar: `router.tsx`
- [x] **[P0] Sistem login dengan nickname** (`LoginPage.tsx`, `authStore.ts`, `ProtectedRoute.tsx`)
- [x] **[P0] Modul Hijaiyah Lengkap**: 28 huruf + `useAudio.ts` (Web Speech API) + Latihan + Kuis
- [x] **[P1] Modul Iqra**: Jilid 1-6 + Navigasi Halaman + Fitur Rekam Suara
- [x] **[P1] Modul Tajwid**: Materi Hukum Bacaan + Contoh + Kuis Interaktif
- [x] **[P1] Modul Doa**: 15 Doa Harian + Audio + Tracker Hafalan
- [x] **[P2] Ustadz Zaki AI**: Koneksi ke Anthropic API (`agentClient.ts`) dan State Store
- [x] **[P2] Dashboard Guru**: Tabel progres santri dan statistik
- [x] **[P2] Dashboard Santri**: Update progres membaca data dari localStorage
- [x] Font Arab (Amiri / Scheherazade) di `index.css`
- [x] Perbaikan Audio Hijaiyah, Tajwid, dan Doa: Menggunakan sistem audio multi-fallback yang tangguh (Google TTS dengan `client=tw-ob` -> NetEase Youdao TTS -> Web Speech API).
- [x] Integrasi useAudio Hook: Menghubungkan hook `useAudio` ke helper global `playArabic` agar Modul Iqra dan Latihan Hijaiyah juga menggunakan sistem audio yang diperbaiki.
- [x] Pembersihan index.html: Menghapus ResponsiveVoice CDN karena tidak andal dan menyebabkan error loading/CORS di localhost.

---

## 🔄 Sedang Dikerjakan

- [ ] Seluruh target fase awal dan fitur hafalan telah selesai! 🎉

---

## ⏳ Belum Dikerjakan

- [ ] Integrasi Supabase / Database Asli (Tertunda ke fase berikutnya)

---

## 🐛 Bug / Masalah Ditemukan

*(Agent: catat bug yang ditemukan di sini)*

---

## 📦 Package Tambahan yang Diinstall

| Package | Versi | Alasan |
|---------|-------|--------|
| *(belum ada)* | | |

---

## 🗂️ File yang Dibuat / Diubah (sesi ini)

*(Agent: tambahkan setiap file yang dibuat atau dimodifikasi)*

| File | Status | Keterangan |
|------|--------|-----------|
| *(belum ada)* | | |

---

## 🔑 LocalStorage Keys yang Digunakan

| Key | Isi | Digunakan di |
|-----|-----|-------------|
| `tpq_auth` | `{ nickname, role, loginAt }` | Auth system |
| `tpq_hijaiyah` | `{ lastHuruf, kuisScores, latihanDone }` | Modul Hijaiyah |
| `tpq_iqra` | `{ currentJilid, currentHalaman, selesai }` | Modul Iqra |
| `tpq_tajwid` | `{ kuisScores, materiDibaca }` | Modul Tajwid |
| `tpq_doa` | `{ hafal: [id, ...] }` | Modul Doa |
| `tpq_progress` | `{ streak, totalPoin, lastActive }` | Dashboard |
| `tpq_chat_history` | `[{ role, content, timestamp }]` | Ustadz Zaki |

---

## 📝 Catatan Teknis Penting

- **Audio Arab**: Menggunakan Web Speech API (`lang='ar-SA'`) sebagai primary — tidak perlu file MP3
- **API Key**: Disimpan di `.env.local` sebagai `VITE_ANTHROPIC_API_KEY` — jangan di-commit
- **Mock Data**: Semua data menggunakan localStorage + constants, belum terhubung Supabase
- **TODO Supabase**: Setiap komponen yang butuh backend diberi komentar `// TODO: Sambungkan ke Supabase`

---

## 🚀 Langkah Selanjutnya (untuk sesi berikutnya)

*(Agent: isi setelah selesai sesi ini)*

---

*Template ini dibuat oleh Claude. Agent wajib menjaga file ini tetap akurat dan up-to-date.*
