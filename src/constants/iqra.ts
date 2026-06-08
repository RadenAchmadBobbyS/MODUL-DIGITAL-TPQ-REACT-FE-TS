export interface BarisIqra {
  id: number;
  teks: string[];
  latin: string[];
}

export interface HalamanIqra {
  jilid: number;
  halaman: number;
  judul: string;
  baris: BarisIqra[];
}

// Data sample minimal 5 halaman untuk Jilid 1
export const IQRA_DATA: HalamanIqra[] = [
  {
    jilid: 1,
    halaman: 1,
    judul: 'Pengenalan Fathah',
    baris: [
      { id: 1, teks: ['أَ', 'بَ', 'تَ', 'ثَ'], latin: ['A', 'Ba', 'Ta', 'Tsa'] },
      { id: 2, teks: ['جَ', 'حَ', 'خَ', 'دَ'], latin: ['Ja', 'Ha', 'Kha', 'Da'] },
      { id: 3, teks: ['ذَ', 'رَ', 'زَ', 'سَ'], latin: ['Dza', 'Ra', 'Za', 'Sa'] },
      { id: 4, teks: ['شَ', 'صَ', 'ضَ', 'طَ'], latin: ['Sya', 'Sha', 'Dha', 'Tha'] },
    ]
  },
  {
    jilid: 1,
    halaman: 2,
    judul: 'Menyambung 2 Huruf Fathah',
    baris: [
      { id: 1, teks: ['أَبَ', 'تَثَ', 'جَحَ', 'خَدَ'], latin: ['A-ba', 'Ta-tsa', 'Ja-ha', 'Kha-da'] },
      { id: 2, teks: ['ذَرَ', 'زَسَ', 'شَصَ', 'ضَطَ'], latin: ['Dza-ra', 'Za-sa', 'Sya-sha', 'Dha-tha'] },
      { id: 3, teks: ['بَتَ', 'حَجَ', 'دَخَ', 'رَذَ'], latin: ['Ba-ta', 'Ha-ja', 'Da-kha', 'Ra-dza'] },
    ]
  },
  {
    jilid: 1,
    halaman: 3,
    judul: 'Menyambung 3 Huruf Fathah',
    baris: [
      { id: 1, teks: ['أَبَتَ', 'ثَجَحَ', 'خَدَذَ'], latin: ['A-ba-ta', 'Tsa-ja-ha', 'Kha-da-dza'] },
      { id: 2, teks: ['رَزَسَ', 'شَصَضَ', 'طَظَعَ'], latin: ['Ra-za-sa', 'Sya-sha-dha', 'Tha-zha-\'a'] },
    ]
  },
  // Dummy data for other volumes just so the tabs work
  {
    jilid: 2,
    halaman: 1,
    judul: 'Pengenalan Kasrah',
    baris: [
      { id: 1, teks: ['إِ', 'بِ', 'تِ', 'ثِ'], latin: ['I', 'Bi', 'Ti', 'Tsi'] },
      { id: 2, teks: ['جِ', 'حِ', 'خِ', 'دِ'], latin: ['Ji', 'Hi', 'Khi', 'Di'] },
    ]
  },
  {
    jilid: 3,
    halaman: 1,
    judul: 'Pengenalan Dhammah',
    baris: [
      { id: 1, teks: ['أُ', 'بُ', 'تُ', 'ثُ'], latin: ['U', 'Bu', 'Tu', 'Tsu'] },
    ]
  },
  {
    jilid: 4,
    halaman: 1,
    judul: 'Tanwin (Fathatain)',
    baris: [
      { id: 1, teks: ['أً', 'بً', 'تً', 'ثً'], latin: ['An', 'Ban', 'Tan', 'Tsan'] },
    ]
  },
  {
    jilid: 5,
    halaman: 1,
    judul: 'Tasydid',
    baris: [
      { id: 1, teks: ['أَبَّ', 'أَتَّ', 'أَثَّ'], latin: ['Abba', 'Atta', 'Atstsa'] },
    ]
  },
  {
    jilid: 6,
    halaman: 1,
    judul: 'Ayat Pendek',
    baris: [
      { id: 1, teks: ['قُلْ هُوَ اللَّهُ أَحَدٌ'], latin: ['Qul huwallahu ahad'] },
    ]
  }
];
