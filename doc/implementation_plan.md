# TPQ Digital - Frontend Implementation Plan

## Goal Description
Membangun antarmuka (frontend) yang modern, ramah anak, dan interaktif untuk aplikasi TPQ Digital, berdasarkan arsitektur dari `PROJECT_STRUCTURE.md`, `AGENT_PROMPT.md`, dan `AGENT_RULES.md`. Desain akan difokuskan pada penggunaan warna yang cerah (vibrant), animasi yang menyenangkan (menggunakan framer-motion), serta tipografi yang ramah anak.

## User Review Required
> [!IMPORTANT]
> Mohon periksa rencana ini. Saya akan menginstal dependensi tambahan seperti `tailwindcss`, `react-router-dom`, `zustand` (state management), `framer-motion` (animasi UI), `lucide-react` (ikon), dan `@supabase/supabase-js`. 

## Open Questions
> [!WARNING]
> 1. Apakah Anda ingin warna dominan tertentu untuk aplikasinya? (Misal: Biru Langit dan Hijau Tosca).
> 2. Apakah Anda sudah memiliki konfigurasi Supabase (URL dan Anon Key) atau kita akan menggunakan mock data terlebih dahulu selama pengembangan UI?

## Proposed Changes

### 1. Setup Lingkungan & Dependensi
Akan menjalankan instalasi dependensi utama dan mengatur konfigurasi dasar.
- `tailwindcss`, `postcss`, `autoprefixer`
- `react-router-dom`, `zustand`, `lucide-react`, `framer-motion`
- `@supabase/supabase-js`

#### [MODIFY] `package.json`
#### [NEW] `tailwind.config.ts`
#### [NEW] `postcss.config.js`
#### [MODIFY] `src/index.css` (atau `src/App.css`)

---

### 2. Struktur Dasar & Konstanta
Membuat folder dan file konstanta dasar.
#### [NEW] `src/constants/hijaiyah.ts`
#### [NEW] `src/constants/surah.ts`
#### [NEW] `src/constants/doa.ts`

---

### 3. Komponen UI (Atomic & Modern untuk Anak)
Membangun komponen reusable dengan gaya desain "glassmorphism", border melengkung (rounded-2xl), warna-warna pastel yang cerah, dan efek hover/klik interaktif.
#### [NEW] `src/components/ui/Button.tsx`
#### [NEW] `src/components/ui/Card.tsx`
#### [NEW] `src/components/ui/Badge.tsx`
#### [NEW] `src/components/ui/ProgressBar.tsx`
#### [NEW] `src/components/layout/Navbar.tsx`
#### [NEW] `src/components/layout/Sidebar.tsx`
#### [NEW] `src/components/layout/PageWrapper.tsx`

---

### 4. Halaman & Routing
Menyiapkan halaman utama, khususnya untuk dashboard santri dan modul Hijaiyah sebagai purwarupa (prototype) awal.
#### [NEW] `src/pages/santri/DashboardSantri.tsx`
#### [NEW] `src/pages/santri/ModulHijaiyah.tsx`
#### [NEW] `src/router.tsx`
#### [MODIFY] `src/App.tsx`
#### [MODIFY] `src/main.tsx`

---

### 5. Komponen Agen AI (Ustadz Zaki)
Membuat antarmuka chat agen Ustadz Zaki yang akan tampil di pojok layar atau terintegrasi dalam halaman pembelajaran.
#### [NEW] `src/components/agent/ChatWindow.tsx`
#### [NEW] `src/components/agent/ChatMessage.tsx`
#### [NEW] `src/components/agent/ChatInput.tsx`

---

## Verification Plan

### Manual Verification
- Menjalankan `npm run dev` dan memverifikasi tampilan aplikasi di browser.
- Memeriksa animasi dan responsivitas halaman di berbagai ukuran layar.
- Memastikan navigasi antar halaman berjalan lancar tanpa error.
