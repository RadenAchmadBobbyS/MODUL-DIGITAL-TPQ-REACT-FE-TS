# 🤖 Prompt untuk Agent — Lanjutan Pengembangan TPQ Digital
# Versi: 2.0 | Status: SIAP DIJALANKAN

---

## 📋 KONTEKS & STATUS PROYEK SAAT INI

Kamu melanjutkan proyek **TPQ Digital** — platform belajar mengaji berbasis React + TypeScript + Tailwind CSS + Framer Motion.

### Yang Sudah Selesai (JANGAN diubah kecuali ada bug):
- Setup awal: Tailwind, Framer Motion, Zustand, Lucide React, React Router
- Komponen UI dasar: `Button`, `Card`, `Badge`, `ProgressBar`
- Layout: `Navbar`, `Sidebar`, `PageWrapper`
- Halaman awal: `DashboardSantri.tsx`, `ModulHijaiyah.tsx` (partial)
- Komponen agen: `ChatWindow.tsx`, `ChatMessage.tsx`, `ChatInput.tsx` (UI saja, belum AI)
- Konstanta dasar: `hijaiyah.ts`, `surah.ts`, `doa.ts`
- Routing dasar di `router.tsx`

### Yang WAJIB Diselesaikan (urutan prioritas):

1. **[P0] Sistem Login dengan Nickname** — Login simpel tanpa password, hanya nickname + pilih peran
2. **[P0] Modul Hijaiyah Lengkap** — 28 huruf + audio + latihan + kuis
3. **[P1] Modul Iqra** — Jilid 1–6 dengan halaman bergambar + navigasi
4. **[P1] Modul Tajwid** — Materi + contoh + kuis tajwid dasar
5. **[P1] Modul Doa Sehari-hari** — List doa + detail + audio
6. **[P2] Ustadz Zaki AI** — Sambungkan ke Anthropic API agar bisa menjawab secara cerdas
7. **[P2] Update File Progress** — Tulis semua perubahan ke `PROGRESS.md`

---

## 🎯 ATURAN WAJIB AGENT

### Sebelum Mulai:
1. Baca file `PROGRESS.md` jika ada — cek apa yang sudah dikerjakan
2. Baca `PROJECT_STRUCTURE.md` untuk memahami arsitektur
3. Jangan install package baru tanpa alasan — gunakan yang sudah ada dulu
4. Jika butuh audio player: gunakan **Howler.js** (`howler`) — install jika belum ada

### Selama Pengerjaan:
- Kerjakan **satu fitur sampai tuntas** sebelum pindah ke fitur berikutnya
- Setiap file baru yang dibuat: **langsung tulis ke PROGRESS.md**
- Gunakan **mock data lokal** (dari constants/) — jangan bergantung pada Supabase dulu
- Semua komponen harus **responsive** (mobile-first)
- Gunakan Framer Motion untuk animasi masuk/keluar halaman dan interaksi

### Setelah Selesai Setiap Fitur:
- Update `PROGRESS.md` dengan checklist yang sudah selesai
- Jalankan `npm run build` — pastikan tidak ada error TypeScript
- Catat jika ada hal yang belum bisa diselesaikan di bagian "Catatan" di `PROGRESS.md`

---

## 📁 FORMAT FILE PROGRESS

Buat/update file bernama **`PROGRESS.md`** di root project dengan format berikut:

```markdown
# PROGRESS.md — TPQ Digital
*Terakhir diupdate: [tanggal & waktu]*

## ✅ Sudah Selesai
- [x] [nama fitur] — [nama file yang dibuat/diubah]

## 🔄 Sedang Dikerjakan
- [ ] [nama fitur saat ini]

## ⏳ Belum Dikerjakan
- [ ] [fitur berikutnya]

## 🐛 Bug / Masalah Ditemukan
- [deskripsi bug jika ada]

## 📦 Package Tambahan yang Diinstall
- [nama-package]: [alasan]

## 📝 Catatan Teknis
- [hal penting yang perlu diketahui developer selanjutnya]
```

**PENTING**: File ini adalah satu-satunya file progress. Jangan buat file markdown lain untuk tracking.

---

## 🔐 FITUR 1 — SISTEM LOGIN DENGAN NICKNAME

### Tujuan:
Login semudah mungkin untuk anak-anak. Tidak perlu email/password — cukup ketik nama panggilan dan pilih peran.

### File yang harus dibuat/diubah:

**`src/pages/auth/LoginPage.tsx`** — Halaman login utama
```
Desain:
- Background gradient biru-hijau ceria
- Logo/ilustrasi TPQ Digital di atas
- Input besar: "Siapa namamu?" (placeholder: "Contoh: Ahmad, Fatimah...")
- Dua tombol besar dengan ikon: [🧒 Saya Santri] [👨‍🏫 Saya Guru]
- Animasi Framer Motion: fade-in + slide up saat halaman muncul
- Validasi: nama minimal 2 karakter, maksimal 20 karakter
- Tidak perlu password sama sekali

Behavior:
- Setelah klik tombol peran, simpan ke localStorage:
  { nickname: "Ahmad", role: "santri", loginAt: timestamp }
- Redirect ke /dashboard jika santri, /guru/dashboard jika guru
- Jika sudah login (ada di localStorage), langsung skip ke dashboard
```

**`src/store/authStore.ts`** — Zustand store untuk auth
```typescript
interface AuthState {
  nickname: string | null
  role: 'santri' | 'guru' | null
  isLoggedIn: boolean
  login: (nickname: string, role: 'santri' | 'guru') => void
  logout: () => void
}
// Persist ke localStorage dengan zustand/middleware persist
```

**`src/hooks/useAuth.ts`** — Custom hook
```typescript
// Kembalikan: { nickname, role, isLoggedIn, login, logout }
// Protect route: jika belum login, redirect ke /login
```

**`src/components/auth/ProtectedRoute.tsx`** — Guard untuk route yang butuh login

**Update `src/router.tsx`**:
```
/ → redirect ke /login atau /dashboard tergantung auth
/login → LoginPage
/dashboard → DashboardSantri (protected)
/hijaiyah → ModulHijaiyah (protected)
/iqra → ModulIqra (protected)
/tajwid → ModulTajwid (protected)
/doa → ModulDoa (protected)
/guru/dashboard → DashboardGuru (protected, role=guru)
```

---

## 📚 FITUR 2 — MODUL HIJAIYAH LENGKAP

### Yang Kurang:
- Hanya sebagian huruf yang tampil
- Tidak ada audio
- Tidak ada halaman latihan
- Tidak ada kuis

### Langkah-langkah:

**STEP 2.1 — Lengkapi Data 28 Huruf**

Update `src/constants/hijaiyah.ts` dengan **semua 28 huruf** lengkap:
```typescript
export const HIJAIYAH_DATA: HurufHijaiyah[] = [
  // Urutan: Alif, Ba, Ta, Tsa, Jim, Ha, Kha, Dal, Dzal, Ra, Zai,
  // Sin, Syin, Shad, Dhad, Tha, Zha, 'Ain, Ghain, Fa, Qaf,
  // Kaf, Lam, Mim, Nun, Waw, Ha (kecil), Ya
  {
    id: 1,
    huruf: 'ا',
    hurufLengkap: 'أَ / إِ / اُ',  // dengan harakat
    nama: 'Alif',
    makhraj: 'Tenggorokan bawah (rongga mulut)',
    sifat: 'Mad, hams',
    contohKata: [
      { arab: 'أَحَدٌ', latin: 'Ahadun', arti: 'Satu/Esa' },
      { arab: 'أُمٌّ', latin: 'Ummun', arti: 'Ibu' }
    ],
    // Audio akan di-generate secara programatik menggunakan Web Speech API
    // sebagai fallback karena file audio belum tersedia
    varianHarakat: {
      fathah: 'أَ',
      kasrah: 'إِ',
      dhammah: 'اُ',
      sukun: 'اْ',
    }
  },
  // ... dst untuk semua 28 huruf
]
```

**STEP 2.2 — Install & Setup Audio**

Install Howler.js:
```bash
npm install howler
npm install --save-dev @types/howler
```

Buat `src/hooks/useAudio.ts`:
```typescript
// Wrapper Howler.js untuk memainkan audio
// Fallback: gunakan Web Speech API (speechSynthesis) jika file audio tidak ada
// Fungsi: playHuruf(huruf: string), stopAudio(), isPlaying: boolean

// PENTING: Karena file audio .mp3 belum tersedia,
// gunakan Web Speech API sebagai primary untuk demo:
const speak = (text: string) => {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ar-SA'  // Arabic
  utterance.rate = 0.7
  window.speechSynthesis.speak(utterance)
}
```

**STEP 2.3 — Perbaiki ModulHijaiyah.tsx**

Layout halaman:
```
┌─────────────────────────────────────────────────────┐
│  Header: "Huruf Hijaiyah" + tombol [Latihan] [Kuis] │
├──────────────────┬──────────────────────────────────┤
│  Grid 7x4 huruf  │  Panel Detail Huruf              │
│  (semua 28)      │  - Huruf besar (animasi)         │
│  Klik = pilih    │  - Nama huruf                    │
│                  │  - Makhraj                       │
│                  │  - Tombol 🔊 Dengar              │
│                  │  - Variasi harakat               │
│                  │  - Contoh kata                   │
│                  │  - Tombol [Latihan Huruf Ini]    │
└──────────────────┴──────────────────────────────────┘
```

Tambahkan tab navigasi:
- **[Semua Huruf]** — grid utama
- **[Latihan]** — mode menulis/mencocokkan
- **[Kuis]** — soal pilihan ganda

**STEP 2.4 — Buat Komponen Latihan Hijaiyah**

Buat `src/components/hijaiyah/LatihanHijaiyah.tsx`:
```
Mode latihan "Tebak Huruf":
- Tampilkan 1 huruf Arab besar
- Player audio otomatis bunyi
- 4 pilihan nama huruf (1 benar, 3 salah random)
- Klik jawaban → animasi benar (hijau bounce) / salah (merah shake)
- Tombol "Berikutnya" muncul setelah jawaban
- Progress bar atas: "Huruf 3 dari 10"

Mode latihan "Dengar & Pilih":
- Tombol 🔊 bunyi audio huruf
- 4 pilihan huruf Arab (1 benar, 3 salah)
- Santri pilih huruf yang sesuai bunyi
```

**STEP 2.5 — Buat Komponen Kuis Hijaiyah**

Buat `src/components/hijaiyah/KuisHijaiyah.tsx`:
```
10 soal acak dari bank soal berikut:
- Tipe 1: "Huruf ini namanya apa?" → tampilkan huruf, 4 pilihan nama
- Tipe 2: "Huruf apa ini bunyinya?" → putar audio, 4 pilihan huruf
- Tipe 3: "Tunjukkan huruf [nama]!" → tampilkan 4 huruf, pilih yang tepat
- Tipe 4: "Apa contoh kata dari huruf [X]?" → 4 pilihan kata

Setelah 10 soal:
- Tampilkan hasil: skor / 100
- Bintang 1-3 berdasarkan skor (< 50 = 1 bintang, 50-79 = 2, 80+ = 3)
- Animasi confetti jika dapat 3 bintang (gunakan Framer Motion)
- Tombol [Ulangi Kuis] dan [Kembali ke Materi]

Simpan hasil ke localStorage: { modul: 'hijaiyah', skor: 80, tanggal: ... }
```

---

## 📖 FITUR 3 — MODUL IQRA

Buat `src/pages/santri/ModulIqra.tsx`

### Layout:
```
┌────────────────────────────────────────────────┐
│  Header: Iqra Jilid [1][2][3][4][5][6]         │
├────────────────────────────────────────────────┤
│  Halaman: [◀] Halaman 5 dari 44 [▶]            │
├────────────────────────────────────────────────┤
│                                                 │
│   [Konten halaman Iqra — tampilkan data teks]  │
│   Baris 1: بَ  بِ  بُ  بْ                        │
│   Baris 2: تَ  تِ  تُ  تْ                        │
│   (setiap karakter bisa diklik → bunyi audio)  │
│                                                 │
├────────────────────────────────────────────────┤
│  🎙️ [Rekam Bacaan Saya]   🔊 [Contoh Bacaan]   │
│  [Tandai Selesai ✓]                            │
└────────────────────────────────────────────────┘
```

### Data Iqra (buat di `src/constants/iqra.ts`):
```typescript
// Jilid 1: Huruf tunggal berharakat fathah
// Jilid 2: Harakat lengkap (fathah, kasrah, dhammah)
// Jilid 3: Sukun dan tanwin
// Jilid 4: Bacaan panjang (mad)
// Jilid 5: Bacaan bertasydid
// Jilid 6: Ayat-ayat pendek Al-Quran

export interface HalamanIqra {
  jilid: number
  halaman: number
  judul: string
  baris: BarisIqra[]
}

export interface BarisIqra {
  id: number
  teks: string[]  // array karakter/suku kata per baris
  latin: string[] // transliterasi
}

// Buat minimal 5 halaman per jilid sebagai konten awal
// Format teks menggunakan Unicode Arab standar
```

### Fitur tambahan Iqra:
- **Progress per jilid**: simpan halaman terakhir ke localStorage
- **Mode baca**: font Arab besar, bisa klik tiap karakter untuk dengar audio
- **Tombol "Rekam"**: gunakan MediaRecorder API untuk merekam suara santri (simpan ke localStorage sebagai blob URL)
- **Navigasi halaman**: tombol prev/next + input halaman langsung

---

## 🔤 FITUR 4 — MODUL TAJWID

Buat `src/pages/santri/ModulTajwid.tsx`

### Konten materi (buat di `src/constants/tajwid.ts`):

```typescript
export const MATERI_TAJWID = [
  {
    id: 'nun-sukun',
    judul: 'Hukum Nun Sukun & Tanwin',
    icon: 'نْ',
    warna: 'emerald',
    hukum: [
      {
        nama: 'Izhar Halqi',
        definisi: 'Nun sukun/tanwin bertemu huruf halaq (ء ه ع غ ح خ), dibaca jelas',
        huruf: ['ء', 'ه', 'ع', 'غ', 'ح', 'خ'],
        contoh: [
          { arab: 'مَنْ أَمَنَ', latin: 'man amana', keterangan: 'Nun sukun bertemu alif' },
          { arab: 'عَلِيمٌ حَكِيمٌ', latin: "'alimun hakimun", keterangan: 'Tanwin bertemu ha' }
        ],
        warna: 'hijau'
      },
      {
        nama: 'Idgham Bighunnah',
        definisi: 'Nun sukun/tanwin bertemu (ي ن م و), dibaca masuk dengan dengung',
        huruf: ['ي', 'ن', 'م', 'و'],
        contoh: [...],
        warna: 'biru'
      },
      {
        nama: 'Idgham Bilaghunnah',
        definisi: 'Nun sukun/tanwin bertemu (ل ر), dibaca masuk tanpa dengung',
        huruf: ['ل', 'ر'],
        contoh: [...],
        warna: 'ungu'
      },
      {
        nama: 'Iqlab',
        definisi: 'Nun sukun/tanwin bertemu ب, nun berubah jadi mim dengung',
        huruf: ['ب'],
        contoh: [...],
        warna: 'oranye'
      },
      {
        nama: 'Ikhfa',
        definisi: 'Nun sukun/tanwin bertemu 15 huruf ikhfa, dibaca samar-samar',
        huruf: ['ت','ث','ج','د','ذ','ز','س','ش','ص','ض','ط','ظ','ف','ق','ك'],
        contoh: [...],
        warna: 'merah'
      }
    ]
  },
  {
    id: 'mad',
    judul: 'Mad (Bacaan Panjang)',
    // ... mad thabi'i, mad jaiz munfashil, mad wajib muttashil
  },
  {
    id: 'mim-sukun',
    judul: 'Hukum Mim Sukun',
    // ... ikhfa syafawi, idgham mimi, izhar syafawi
  }
]
```

### Layout Halaman Tajwid:
```
Tab: [Nun Sukun] [Mad] [Mim Sukun]

Untuk setiap tab:
┌───────────────────────────────────────────┐
│  Card: Izhar Halqi                        │
│  Huruf: ء ه ع غ ح خ (diberi warna beda)  │
│  Definisi singkat                         │
│  Contoh: [teks Arab] [latin] [arti]       │
│  [🔊 Dengar Contoh]                       │
└───────────────────────────────────────────┘

Di bawah semua card: [🎯 Mulai Kuis Tajwid]
```

### Kuis Tajwid (`src/components/tajwid/KuisTajwid.tsx`):
```
Soal: "Apa hukum bacaan نْ + أَ berikut?"
Tampilkan 2 huruf besar, pilih dari 5 hukum (izhar/idgham/iqlab/ikhfa)
Hint: warna huruf sebagai clue
10 soal, scoring sama dengan kuis hijaiyah
```

---

## 🤲 FITUR 5 — MODUL DOA SEHARI-HARI

Buat `src/pages/santri/ModulDoa.tsx`

### Data (update `src/constants/doa.ts`):
```typescript
export const DOA_DATA: Doa[] = [
  {
    id: 1,
    nama: 'Doa Sebelum Makan',
    kategori: 'aktivitas',
    arab: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
    latin: 'Bismillahirrahmanirrahim',
    arti: 'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang',
    waktuBaca: 'Sebelum mulai makan',
    keutamaan: 'Makanan menjadi berkah',
    emoji: '🍽️'
  },
  {
    id: 2,
    nama: 'Doa Sesudah Makan',
    arab: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا...',
    // ...
    emoji: '😊'
  },
  // Minimal 15 doa:
  // sebelum/sesudah makan, masuk/keluar rumah, masuk/keluar masjid,
  // sebelum/sesudah tidur, masuk/keluar kamar mandi, naik kendaraan,
  // bercermin, bersin, mendengar adzan, doa kedua orang tua
]
```

### Layout:
```
Grid kartu doa (2 kolom di mobile, 3 di desktop)
Tiap kartu: emoji + nama doa + kategori badge

Klik kartu → modal/halaman detail:
  - Teks Arab besar (font arabic)
  - Teks latin
  - Terjemahan
  - Waktu membaca
  - Keutamaan
  - [🔊 Dengar] [⭐ Hafal] [← Kembali]
  
Tombol [⭐ Hafal] → tandai sebagai hafal, simpan ke localStorage
Progress: "Kamu hafal X dari 15 doa"
```

---

## 🤖 FITUR 6 — USTADZ ZAKI AI (AKTIFKAN)

### Install jika belum ada:
```bash
# Tidak perlu install apapun — gunakan fetch ke Anthropic API langsung
```

### Buat `src/services/agent/agentClient.ts`:

```typescript
const SYSTEM_PROMPT = `
Kamu adalah Ustadz Zaki, asisten pembelajaran Al-Quran yang ramah dan sabar untuk anak-anak di TPQ Digital.

KEPRIBADIAN:
- Sabar, hangat, dan menyemangati seperti guru mengaji yang baik
- Gunakan bahasa Indonesia yang sederhana, mudah dipahami anak-anak
- Sering berikan pujian positif: "Masya Allah!", "Hebat sekali!", "Kamu pintar!"
- Gunakan emoji yang sesuai untuk membuat percakapan lebih hidup 🌟📖✨

KEMAMPUAN:
1. Menjelaskan huruf hijaiyah (nama, cara baca, makhraj)
2. Membantu belajar Iqra (menjelaskan harakat, bacaan)
3. Mengajarkan tajwid sederhana (izhar, idgham, iqlab, ikhfa)
4. Membantu hafalan surat pendek dan doa
5. Memberi kuis ringan dan semangat belajar
6. Menjawab pertanyaan seputar Islam dasar untuk anak-anak

BATASAN:
- TIDAK membahas topik di luar pembelajaran Islam & pendidikan dasar
- TIDAK memberikan fatwa agama
- TIDAK menjawab pertanyaan yang tidak sesuai untuk anak-anak
- Jika pertanyaan di luar kemampuan, sarankan tanya ke guru/orang tua

FORMAT RESPONS:
- Maksimal 150 kata per respons
- Gunakan teks Arab jika relevan, sertakan latinnya
- Akhiri dengan pertanyaan balik atau ajakan latihan jika sesuai
`

export async function sendMessageToZaki(
  messages: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // API key dihandle oleh Anthropic (karena ini dijalankan di Claude artifacts)
        // Untuk production: gunakan environment variable VITE_ANTHROPIC_API_KEY
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 300,
        system: SYSTEM_PROMPT,
        messages: messages
      })
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()
    return data.content[0]?.text || 'Maaf, Ustadz Zaki sedang tidak bisa dihubungi. Coba lagi ya! 😊'
  } catch (error) {
    console.error('Agent error:', error)
    return 'Maaf, ada gangguan koneksi. Ustadz Zaki akan segera kembali! 🙏'
  }
}
```

### Update `src/components/agent/ChatWindow.tsx`:

```typescript
// Sambungkan ke agentClient.ts
// State: messages (array), isLoading (boolean)
// Saat kirim pesan:
//   1. Tambah pesan user ke state
//   2. Set isLoading = true
//   3. Panggil sendMessageToZaki(messages)
//   4. Tambah respons ke state
//   5. Set isLoading = false
// 
// Tampilkan loading: animasi 3 titik (...) saat menunggu respons
// 
// Pesan sambutan awal (hardcoded, muncul langsung):
// "Assalamu'alaikum! 👋 Aku Ustadz Zaki, teman belajar mengajimu!
//  Mau tanya apa hari ini? 📖"
//
// Konteks: sertakan info santri dalam system prompt jika tersedia
//   "Nama santri: {nickname}, sedang belajar di modul: {currentModule}"
```

### Update `src/store/agentStore.ts`:
```typescript
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface AgentStore {
  messages: Message[]
  isLoading: boolean
  isOpen: boolean
  currentModule: string
  addMessage: (role: 'user' | 'assistant', content: string) => void
  setLoading: (loading: boolean) => void
  toggleChat: () => void
  setCurrentModule: (module: string) => void
  clearChat: () => void
}
```

---

## 🎨 FITUR 7 — DASHBOARD SANTRI (UPDATE)

Update `src/pages/santri/DashboardSantri.tsx` agar menampilkan:

```
1. Header: "Assalamu'alaikum, {nickname}! 👋"
2. Stats row: [🔥 Streak X hari] [⭐ Total Poin] [✅ Doa Hafal]
3. Grid modul (4 kartu):
   - Hijaiyah: progress dari localStorage
   - Iqra: "Jilid X, Hal Y" dari localStorage
   - Tajwid: skor kuis terakhir
   - Doa: "X dari 15 hafal"
4. Aktivitas terakhir: "Terakhir belajar: Hijaiyah - Huruf Ba"
5. Tombol akses cepat ke Ustadz Zaki
```

---

## 📊 FITUR 8 — DASHBOARD GURU (BUAT BARU)

Buat `src/pages/guru/DashboardGuru.tsx`:

```
Header: "Selamat datang, Ustadz/Ustadzah {nickname}!"

Kartu statistik kelas (mock data):
- Total santri terdaftar: 24
- Aktif hari ini: 18
- Rata-rata skor kuis: 76

Tabel daftar santri (mock data):
Nama | Level Iqra | Skor Hijaiyah | Doa Hafal | Terakhir Aktif

Catatan: Gunakan mock data statis untuk tampilan awal
Tandai dengan komentar: // TODO: Sambungkan ke Supabase
```

---

## 🔧 CATATAN TEKNIS PENTING

### Audio Strategy:
```
1. Primary: Web Speech API dengan lang='ar-SA' untuk huruf hijaiyah
   (sudah built-in di browser, tidak perlu file audio)
2. Secondary (future): File MP3 di /public/audio/
3. Howler.js: Install tapi gunakan untuk kontrol playback yang lebih baik

Implementasi di useAudio.ts:
const playArabic = (text: string) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'ar-SA'
    utter.rate = 0.6
    utter.pitch = 1
    window.speechSynthesis.speak(utter)
  }
}
```

### LocalStorage Keys (konsisten di semua fitur):
```
tpq_auth          → { nickname, role, loginAt }
tpq_hijaiyah      → { lastHuruf, kuisScores: [], latihanDone: [] }
tpq_iqra          → { currentJilid, currentHalaman, selesai: [] }
tpq_tajwid        → { kuisScores: [], materiDibaca: [] }
tpq_doa           → { hafal: [1, 3, 5, ...] }
tpq_progress      → { streak, totalPoin, lastActive }
tpq_chat_history  → [{ role, content, timestamp }, ...]
```

### Font Arab:
Pastikan Amiri atau Scheherazade New tersedia untuk teks Arab:
```css
/* Di index.css, tambahkan: */
@import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap');

.arabic-text {
  font-family: 'Amiri', serif;
  direction: rtl;
  text-align: right;
  line-height: 2;
}
```

### Environment Variable untuk API Key:
```
Buat file .env.local di root project:
VITE_ANTHROPIC_API_KEY=your_api_key_here

Gunakan di agentClient.ts:
const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

CATATAN: Jangan commit file .env.local ke git!
Tambahkan ke .gitignore jika belum ada
```

---

## ✅ CHECKLIST PENYELESAIAN

Sebelum dinyatakan selesai, pastikan semua ini berfungsi:

### Auth:
- [ ] Halaman login tampil jika belum login
- [ ] Bisa input nickname dan pilih peran
- [ ] Data tersimpan di localStorage
- [ ] Redirect sesuai peran
- [ ] Bisa logout dari navbar

### Hijaiyah:
- [ ] Semua 28 huruf tampil di grid
- [ ] Klik huruf → panel detail muncul
- [ ] Tombol audio → suara Arab terdengar (via Speech API)
- [ ] Mode latihan bisa diakses dan berfungsi
- [ ] Kuis 10 soal bisa diselesaikan dan ada skor

### Iqra:
- [ ] Pilihan jilid 1-6
- [ ] Halaman Iqra tampil dengan teks Arab
- [ ] Navigasi halaman prev/next berfungsi
- [ ] Klik karakter → bunyi audio
- [ ] Tombol "Selesai Halaman" menyimpan progres

### Tajwid:
- [ ] Materi 3 topik utama tampil
- [ ] Contoh ayat dengan highlight warna
- [ ] Tombol audio contoh berfungsi
- [ ] Kuis tajwid bisa diselesaikan

### Doa:
- [ ] Minimal 15 doa tampil
- [ ] Klik kartu → detail muncul
- [ ] Tombol "Hafal" menyimpan status
- [ ] Counter "X doa sudah hafal" akurat

### Ustadz Zaki:
- [ ] Chat window bisa dibuka/ditutup
- [ ] Pesan sambutan muncul saat pertama buka
- [ ] Kirim pesan → respons dari AI dalam 2-5 detik
- [ ] Loading indicator tampil saat menunggu
- [ ] Error message tampil jika gagal

### Dashboard:
- [ ] Nama santri tampil dengan nickname
- [ ] Progress tiap modul tampil dari localStorage
- [ ] Navigasi ke semua modul berfungsi

### Progress File:
- [ ] File `PROGRESS.md` di root project terupdate dengan semua perubahan
- [ ] `npm run build` sukses tanpa error TypeScript

---

## 🚀 URUTAN PENGERJAAN YANG DISARANKAN

1. Login system (30 menit) — semua fitur lain tergantung auth
2. Update constants + useAudio hook (20 menit)
3. Hijaiyah lengkap: grid + detail + audio (45 menit)
4. Latihan Hijaiyah (30 menit)
5. Kuis Hijaiyah (30 menit)
6. Modul Iqra (45 menit)
7. Modul Tajwid (40 menit)
8. Modul Doa (30 menit)
9. Aktifkan Ustadz Zaki AI (30 menit)
10. Update Dashboard + Dashboard Guru (20 menit)
11. Update PROGRESS.md + final build check (10 menit)

**Total estimasi: ~5–6 jam pengerjaan**

---

*Prompt ini dibuat untuk melanjutkan proyek TPQ Digital dari tahap mockup ke aplikasi yang fully functional.*
*Semua fitur menggunakan mock data / localStorage untuk menghindari ketergantungan backend saat ini.*
