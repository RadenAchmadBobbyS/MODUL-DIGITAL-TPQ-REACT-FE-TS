export interface Surah {
  nomor: number;
  nama: string;
  namaLatin: string;
  arti: string;
  jumlahAyat: number;
}

export const SURAH_JUZ_30: Surah[] = [
  { nomor: 1, nama: 'الفاتحة', namaLatin: 'Al-Fatihah', arti: 'Pembukaan', jumlahAyat: 7 },
  { nomor: 114, nama: 'الناس', namaLatin: 'An-Nas', arti: 'Manusia', jumlahAyat: 6 },
  { nomor: 113, nama: 'الفلق', namaLatin: 'Al-Falaq', arti: 'Waktu Subuh', jumlahAyat: 5 },
  { nomor: 112, nama: 'الإخلاص', namaLatin: 'Al-Ikhlas', arti: 'Memurnikan Keesaan Allah', jumlahAyat: 4 },
  { nomor: 111, nama: 'المسد', namaLatin: 'Al-Masad', arti: 'Sabut', jumlahAyat: 5 },
  { nomor: 110, nama: 'النصر', namaLatin: 'An-Nasr', arti: 'Pertolongan', jumlahAyat: 3 },
  { nomor: 109, nama: 'الكافرون', namaLatin: 'Al-Kafirun', arti: 'Orang-orang Kafir', jumlahAyat: 6 },
  { nomor: 108, nama: 'الكوثر', namaLatin: 'Al-Kausar', arti: 'Nikmat yang Berlimpah', jumlahAyat: 3 },
];
