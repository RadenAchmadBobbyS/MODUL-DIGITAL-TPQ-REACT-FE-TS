# Struktur Proyek React — TPQ Digital

## Struktur Folder

```
tpq-digital/
├── public/
│   ├── audio/
│   │   ├── hijaiyah/          # Audio per huruf (alif.mp3, ba.mp3, ...)
│   │   ├── surah/             # Audio surat pendek per ayat
│   │   └── doa/               # Audio doa sehari-hari
│   └── images/
│       ├── flashcard/         # Gambar flashcard huruf hijaiyah
│       └── iqra/              # Gambar halaman Iqra
│
├── src/
│   ├── assets/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── ui/                # Komponen dasar (Button, Card, Badge, Modal)
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── AudioPlayer.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── PageWrapper.tsx
│   │   │
│   │   ├── hijaiyah/
│   │   │   ├── FlashcardGrid.tsx
│   │   │   ├── FlashcardSingle.tsx
│   │   │   ├── HurufDetail.tsx
│   │   │   └── HurufKuis.tsx
│   │   │
│   │   ├── iqra/
│   │   │   ├── IqraPageViewer.tsx
│   │   │   ├── IqraNavigation.tsx
│   │   │   ├── RecordingButton.tsx
│   │   │   └── JilidSelector.tsx
│   │   │
│   │   ├── tajwid/
│   │   │   ├── TajwidCard.tsx
│   │   │   ├── TajwidExample.tsx
│   │   │   └── TajwidKuis.tsx
│   │   │
│   │   ├── hafalan/
│   │   │   ├── SurahCard.tsx
│   │   │   ├── AyatPlayer.tsx
│   │   │   ├── MurojaahMode.tsx
│   │   │   └── HafalanProgress.tsx
│   │   │
│   │   ├── doa/
│   │   │   ├── DoaCard.tsx
│   │   │   ├── DoaList.tsx
│   │   │   └── DoaDetail.tsx
│   │   │
│   │   ├── kuis/
│   │   │   ├── QuizEngine.tsx
│   │   │   ├── QuizQuestion.tsx
│   │   │   ├── QuizResult.tsx
│   │   │   └── QuizTimer.tsx
│   │   │
│   │   ├── asesmen/
│   │   │   ├── FormAsesmen.tsx
│   │   │   ├── PenilaianCard.tsx
│   │   │   └── LaporanExport.tsx
│   │   │
│   │   └── agent/
│   │       ├── ChatWindow.tsx
│   │       ├── ChatMessage.tsx
│   │       ├── ChatInput.tsx
│   │       └── AgentAvatar.tsx
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   │
│   │   ├── santri/
│   │   │   ├── DashboardSantri.tsx
│   │   │   ├── ModulHijaiyah.tsx
│   │   │   ├── ModulIqra.tsx
│   │   │   ├── ModulTajwid.tsx
│   │   │   ├── ModulHafalan.tsx
│   │   │   ├── ModulDoa.tsx
│   │   │   ├── KuisPage.tsx
│   │   │   └── ProgresSantri.tsx
│   │   │
│   │   └── guru/
│   │       ├── DashboardGuru.tsx
│   │       ├── DaftarSantri.tsx
│   │       ├── DetailSantri.tsx
│   │       ├── AsesmenPage.tsx
│   │       ├── LaporanPage.tsx
│   │       └── ManajemenMateri.tsx
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useProgress.ts
│   │   ├── useAudio.ts
│   │   ├── useQuiz.ts
│   │   ├── useRecording.ts
│   │   └── useAgent.ts
│   │
│   ├── store/
│   │   ├── authStore.ts        # Zustand store untuk auth
│   │   ├── progressStore.ts    # Progress santri
│   │   └── agentStore.ts       # State agen AI
│   │
│   ├── services/
│   │   ├── supabase.ts         # Supabase client
│   │   ├── api/
│   │   │   ├── santri.ts
│   │   │   ├── materi.ts
│   │   │   ├── kuis.ts
│   │   │   ├── asesmen.ts
│   │   │   └── rekaman.ts
│   │   └── agent/
│   │       ├── agentClient.ts  # Anthropic API client
│   │       └── agentHelpers.ts # Format prompt, parse respons
│   │
│   ├── types/
│   │   ├── santri.ts
│   │   ├── materi.ts
│   │   ├── kuis.ts
│   │   ├── asesmen.ts
│   │   └── agent.ts
│   │
│   ├── utils/
│   │   ├── arabicUtils.ts      # Helper teks Arab
│   │   ├── audioUtils.ts       # Helper audio
│   │   └── formatters.ts
│   │
│   ├── constants/
│   │   ├── hijaiyah.ts         # Data 28 huruf hijaiyah
│   │   ├── surah.ts            # Data surat Juz 30
│   │   └── doa.ts              # Data doa sehari-hari
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── router.tsx
│
├── .env
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## Contoh Konstanta Data

### src/constants/hijaiyah.ts
```typescript
export interface HurufHijaiyah {
  id: number
  huruf: string
  nama: string
  namaSambung: string
  makhraj: string
  contohKata: string
  audioUrl: string
  gambarUrl: string
}

export const HIJAIYAH: HurufHijaiyah[] = [
  {
    id: 1,
    huruf: 'ا',
    nama: 'Alif',
    namaSambung: 'alif',
    makhraj: 'Tenggorokan bagian bawah',
    contohKata: 'أَحَدٌ (Ahad)',
    audioUrl: '/audio/hijaiyah/alif.mp3',
    gambarUrl: '/images/flashcard/alif.png'
  },
  // ... 27 huruf lainnya
]
```

### src/constants/surah.ts
```typescript
export interface Surah {
  nomor: number
  nama: string
  namaLatin: string
  arti: string
  jumlahAyat: number
  ayat: Ayat[]
}

export interface Ayat {
  nomor: number
  teksArab: string
  teksLatin: string
  arti: string
  audioUrl: string
}
```

---

## Tabel Database Supabase

```sql
-- Jalankan di Supabase SQL Editor

-- 1. USERS (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users primary key,
  name text not null,
  role text check (role in ('santri', 'guru', 'admin')) not null,
  avatar_url text,
  created_at timestamptz default now()
);

-- 2. SANTRI
create table public.santri (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users not null unique,
  nik text,
  usia int,
  kelas text,
  wali_nama text,
  wali_phone text,
  enrolled_at timestamptz default now()
);

-- 3. GURU
create table public.guru (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users not null unique,
  nip text,
  jabatan text,
  spesialisasi text
);

-- 4. MATERI
create table public.materi (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  tipe text check (tipe in ('hijaiyah', 'iqra', 'tajwid', 'hafalan', 'doa')) not null,
  urutan int,
  level text check (level in ('pemula', 'dasar', 'menengah')),
  media_url text,
  is_active boolean default true
);

-- 5. HALAMAN IQRA
create table public.halaman_iqra (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid references public.materi,
  jilid int check (jilid between 1 and 6),
  halaman int,
  gambar_url text,
  audio_url text
);

-- 6. KUIS
create table public.kuis (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid references public.materi,
  judul text,
  tipe_kuis text check (tipe_kuis in ('pilihan_ganda', 'isian', 'mencocokkan')),
  durasi_detik int default 300,
  passing_score int default 70
);

-- 7. SOAL
create table public.soal (
  id uuid primary key default gen_random_uuid(),
  kuis_id uuid references public.kuis,
  pertanyaan text not null,
  tipe_soal text,
  opsi_jawaban jsonb,
  kunci_jawaban text not null,
  poin int default 10
);

-- 8. HAFALAN
create table public.hafalan (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid references public.materi,
  nama_surat text,
  nomor_surat int,
  jumlah_ayat int,
  teks_arab text,
  teks_latin text,
  audio_url text
);

-- 9. PROGRESS SANTRI
create table public.progress_santri (
  id uuid primary key default gen_random_uuid(),
  santri_id uuid references public.santri,
  materi_id uuid references public.materi,
  persentase int default 0 check (persentase between 0 and 100),
  status text check (status in ('belum_mulai', 'sedang_belajar', 'selesai')) default 'belum_mulai',
  last_accessed timestamptz,
  completed_at timestamptz,
  unique(santri_id, materi_id)
);

-- 10. HASIL KUIS
create table public.hasil_kuis (
  id uuid primary key default gen_random_uuid(),
  santri_id uuid references public.santri,
  kuis_id uuid references public.kuis,
  skor int,
  total_poin int,
  durasi_detik int,
  dikerjakan_at timestamptz default now()
);

-- 11. ASESMEN
create table public.asesmen (
  id uuid primary key default gen_random_uuid(),
  santri_id uuid references public.santri,
  guru_id uuid references public.guru,
  tipe text check (tipe in ('formatif', 'sumatif')),
  aspek text,
  nilai int check (nilai between 0 and 100),
  catatan text,
  tanggal date default current_date
);

-- 12. REKAMAN SANTRI
create table public.rekaman_santri (
  id uuid primary key default gen_random_uuid(),
  santri_id uuid references public.santri,
  materi_id uuid references public.materi,
  audio_url text,
  tipe text check (tipe in ('hafalan', 'membaca_iqra', 'bacaan_tajwid')),
  durasi_detik int,
  created_at timestamptz default now()
);

-- Row Level Security (RLS)
alter table public.progress_santri enable row level security;
alter table public.hasil_kuis enable row level security;
alter table public.asesmen enable row level security;
alter table public.rekaman_santri enable row level security;

-- Policy: santri hanya bisa lihat data sendiri
create policy "santri_own_data" on public.progress_santri
  for select using (
    santri_id = (select id from public.santri where user_id = auth.uid())
  );
```

---

## Environment Variables

```env
# .env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ANTHROPIC_API_KEY=your-anthropic-key  # Untuk agen AI
VITE_APP_NAME=TPQ Digital
VITE_APP_VERSION=1.0.0
```
