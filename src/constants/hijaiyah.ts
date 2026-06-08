export interface ContohKata {
  arab: string;
  latin: string;
  arti: string;
}

export interface VarianHarakat {
  fathah: string;
  kasrah: string;
  dhammah: string;
  sukun: string;
}

export interface HurufHijaiyah {
  id: number;
  huruf: string;
  hurufLengkap?: string;
  nama: string;
  namaArab: string; // Nama huruf dalam bahasa Arab untuk TTS
  makhraj: string;
  sifat?: string;
  contohKata: ContohKata[];
  varianHarakat: VarianHarakat;
}

// Helper: buat URL audio Google TTS bahasa Arab
export const arabicTTS = (text: string) =>
  `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=ar&q=${encodeURIComponent(text)}`;

export const HIJAIYAH: HurufHijaiyah[] = [
  {
    id: 1, huruf: 'ا', hurufLengkap: 'أَ / إِ / اُ', nama: 'Alif', namaArab: 'أَلِفْ',
    makhraj: 'Tenggorokan bagian bawah (rongga mulut)', sifat: 'Hams, Mad',
    contohKata: [{ arab: 'أَحَدٌ', latin: 'Ahadun', arti: 'Satu / Esa' }, { arab: 'أُمٌّ', latin: 'Ummun', arti: 'Ibu' }],
    varianHarakat: { fathah: 'أَ', kasrah: 'إِ', dhammah: 'اُ', sukun: 'اْ' }
  },
  {
    id: 2, huruf: 'ب', hurufLengkap: 'بَ / بِ / بُ', nama: 'Ba', namaArab: 'بَاء',
    makhraj: 'Dua bibir tertutup', sifat: 'Jahr, Qalqalah',
    contohKata: [{ arab: 'بَابٌ', latin: 'Baabun', arti: 'Pintu' }, { arab: 'بَيْتٌ', latin: 'Baytun', arti: 'Rumah' }],
    varianHarakat: { fathah: 'بَ', kasrah: 'بِ', dhammah: 'بُ', sukun: 'بْ' }
  },
  {
    id: 3, huruf: 'ت', hurufLengkap: 'تَ / تِ / تُ', nama: 'Ta', namaArab: 'تَاء',
    makhraj: 'Ujung lidah menempel pada pangkal gigi seri atas', sifat: 'Hams, Syiddah',
    contohKata: [{ arab: 'تَاجٌ', latin: 'Taajun', arti: 'Mahkota' }, { arab: 'تِينٌ', latin: 'Tiinun', arti: 'Buah Tin' }],
    varianHarakat: { fathah: 'تَ', kasrah: 'تِ', dhammah: 'تُ', sukun: 'تْ' }
  },
  {
    id: 4, huruf: 'ث', hurufLengkap: 'ثَ / ثِ / ثُ', nama: 'Tsa', namaArab: 'ثَاء',
    makhraj: 'Ujung lidah menempel ujung gigi seri atas', sifat: 'Hams, Rakhawah',
    contohKata: [{ arab: 'ثَوْبٌ', latin: 'Tsaubun', arti: 'Pakaian' }, { arab: 'ثَلْجٌ', latin: 'Tsaljun', arti: 'Salju' }],
    varianHarakat: { fathah: 'ثَ', kasrah: 'ثِ', dhammah: 'ثُ', sukun: 'ثْ' }
  },
  {
    id: 5, huruf: 'ج', hurufLengkap: 'جَ / جِ / جُ', nama: 'Jim', namaArab: 'جِيمْ',
    makhraj: 'Tengah lidah menempel langit-langit', sifat: 'Jahr, Syiddah, Qalqalah',
    contohKata: [{ arab: 'جَمَلٌ', latin: 'Jamalun', arti: 'Unta' }, { arab: 'جَبَلٌ', latin: 'Jabalun', arti: 'Gunung' }],
    varianHarakat: { fathah: 'جَ', kasrah: 'جِ', dhammah: 'جُ', sukun: 'جْ' }
  },
  {
    id: 6, huruf: 'ح', hurufLengkap: 'حَ / حِ / حُ', nama: 'Ha', namaArab: 'حَاء',
    makhraj: 'Tengah tenggorokan', sifat: 'Hams, Rakhawah',
    contohKata: [{ arab: 'حَبْلٌ', latin: 'Hablun', arti: 'Tali' }, { arab: 'حَجَرٌ', latin: 'Hajarun', arti: 'Batu' }],
    varianHarakat: { fathah: 'حَ', kasrah: 'حِ', dhammah: 'حُ', sukun: 'حْ' }
  },
  {
    id: 7, huruf: 'خ', hurufLengkap: 'خَ / خِ / خُ', nama: 'Kha', namaArab: 'خَاء',
    makhraj: 'Ujung tenggorokan', sifat: 'Hams, Rakhawah',
    contohKata: [{ arab: 'خُبْزٌ', latin: 'Khubzun', arti: 'Roti' }, { arab: 'خَيْمَةٌ', latin: 'Khaimatun', arti: 'Tenda' }],
    varianHarakat: { fathah: 'خَ', kasrah: 'خِ', dhammah: 'خُ', sukun: 'خْ' }
  },
  {
    id: 8, huruf: 'د', hurufLengkap: 'دَ / دِ / دُ', nama: 'Dal', namaArab: 'دَالْ',
    makhraj: 'Ujung lidah menempel pangkal gigi seri atas', sifat: 'Jahr, Qalqalah',
    contohKata: [{ arab: 'دِيْكٌ', latin: 'Diikun', arti: 'Ayam jantan' }, { arab: 'دُبٌّ', latin: 'Dubbun', arti: 'Beruang' }],
    varianHarakat: { fathah: 'دَ', kasrah: 'دِ', dhammah: 'دُ', sukun: 'دْ' }
  },
  {
    id: 9, huruf: 'ذ', hurufLengkap: 'ذَ / ذِ / ذُ', nama: 'Dzal', namaArab: 'ذَالْ',
    makhraj: 'Ujung lidah menempel ujung gigi seri atas', sifat: 'Jahr, Rakhawah',
    contohKata: [{ arab: 'ذَهَبٌ', latin: 'Dzahabun', arti: 'Emas' }, { arab: 'ذُبَابٌ', latin: 'Dhubabun', arti: 'Lalat' }],
    varianHarakat: { fathah: 'ذَ', kasrah: 'ذِ', dhammah: 'ذُ', sukun: 'ذْ' }
  },
  {
    id: 10, huruf: 'ر', hurufLengkap: 'رَ / رِ / رُ', nama: 'Ra', namaArab: 'رَاء',
    makhraj: 'Punggung ujung lidah', sifat: 'Jahr, Takrir',
    contohKata: [{ arab: 'رُمَّانٌ', latin: 'Rummaanun', arti: 'Delima' }, { arab: 'رَجُلٌ', latin: 'Rajulun', arti: 'Laki-laki' }],
    varianHarakat: { fathah: 'رَ', kasrah: 'رِ', dhammah: 'رُ', sukun: 'رْ' }
  },
  {
    id: 11, huruf: 'ز', hurufLengkap: 'زَ / زِ / زُ', nama: 'Zai', namaArab: 'زَايْ',
    makhraj: 'Ujung lidah dengan gigi seri bawah', sifat: 'Jahr, Rakhawah',
    contohKata: [{ arab: 'زَرَافَةٌ', latin: 'Zaraafatun', arti: 'Jerapah' }, { arab: 'زَهْرَةٌ', latin: 'Zahratun', arti: 'Bunga' }],
    varianHarakat: { fathah: 'زَ', kasrah: 'زِ', dhammah: 'زُ', sukun: 'زْ' }
  },
  {
    id: 12, huruf: 'س', hurufLengkap: 'سَ / سِ / سُ', nama: 'Sin', namaArab: 'سِينْ',
    makhraj: 'Ujung lidah dengan gigi seri bawah', sifat: 'Hams, Rakhawah',
    contohKata: [{ arab: 'سَمَكَةٌ', latin: 'Samakatun', arti: 'Ikan' }, { arab: 'سَيَّارَةٌ', latin: 'Sayyaaratun', arti: 'Mobil' }],
    varianHarakat: { fathah: 'سَ', kasrah: 'سِ', dhammah: 'سُ', sukun: 'سْ' }
  },
  {
    id: 13, huruf: 'ش', hurufLengkap: 'شَ / شِ / شُ', nama: 'Syin', namaArab: 'شِينْ',
    makhraj: 'Tengah lidah menempel langit-langit', sifat: 'Hams, Tafasyi',
    contohKata: [{ arab: 'شَمْسٌ', latin: 'Syamsun', arti: 'Matahari' }, { arab: 'شَجَرَةٌ', latin: 'Syajaratun', arti: 'Pohon' }],
    varianHarakat: { fathah: 'شَ', kasrah: 'شِ', dhammah: 'شُ', sukun: 'شْ' }
  },
  {
    id: 14, huruf: 'ص', hurufLengkap: 'صَ / صِ / صُ', nama: 'Shad', namaArab: 'صَادْ',
    makhraj: 'Ujung lidah dengan gigi seri bawah (tebal)', sifat: "Hams, Isti'la",
    contohKata: [{ arab: 'صَقْرٌ', latin: 'Shaqrun', arti: 'Elang' }, { arab: 'صُنْدُوقٌ', latin: 'Shunduuqun', arti: 'Kotak' }],
    varianHarakat: { fathah: 'صَ', kasrah: 'صِ', dhammah: 'صُ', sukun: 'صْ' }
  },
  {
    id: 15, huruf: 'ض', hurufLengkap: 'ضَ / ضِ / ضُ', nama: 'Dhad', namaArab: 'ضَادْ',
    makhraj: 'Tepi lidah bersentuhan dengan geraham', sifat: 'Jahr, Istithalah',
    contohKata: [{ arab: 'ضِفْدَعٌ', latin: "Dhifda'un", arti: 'Katak' }, { arab: 'ضَبَابٌ', latin: 'Dhabaabun', arti: 'Kabut' }],
    varianHarakat: { fathah: 'ضَ', kasrah: 'ضِ', dhammah: 'ضُ', sukun: 'ضْ' }
  },
  {
    id: 16, huruf: 'ط', hurufLengkap: 'طَ / طِ / طُ', nama: 'Tha', namaArab: 'طَاء',
    makhraj: 'Ujung lidah menempel pangkal gigi seri atas (tebal)', sifat: 'Jahr, Qalqalah',
    contohKata: [{ arab: 'طَائِرَةٌ', latin: 'Thaairatun', arti: 'Pesawat' }, { arab: 'طَبِيْبٌ', latin: 'Thabiibun', arti: 'Dokter' }],
    varianHarakat: { fathah: 'طَ', kasrah: 'طِ', dhammah: 'طُ', sukun: 'طْ' }
  },
  {
    id: 17, huruf: 'ظ', hurufLengkap: 'ظَ / ظِ / ظُ', nama: 'Zha', namaArab: 'ظَاء',
    makhraj: 'Ujung lidah menempel ujung gigi seri atas (tebal)', sifat: "Jahr, Isti'la",
    contohKata: [{ arab: 'ظَرْفٌ', latin: 'Zharfun', arti: 'Amplop' }, { arab: 'ظِلٌّ', latin: 'Zhillun', arti: 'Bayangan' }],
    varianHarakat: { fathah: 'ظَ', kasrah: 'ظِ', dhammah: 'ظُ', sukun: 'ظْ' }
  },
  {
    id: 18, huruf: 'ع', hurufLengkap: 'عَ / عِ / عُ', nama: "'Ain", namaArab: 'عَيْنْ',
    makhraj: 'Tengah tenggorokan', sifat: 'Jahr, Tawasuth',
    contohKata: [{ arab: 'عَيْنٌ', latin: "'Aynun", arti: 'Mata' }, { arab: 'عِنَبٌ', latin: "'Inabun", arti: 'Anggur' }],
    varianHarakat: { fathah: 'عَ', kasrah: 'عِ', dhammah: 'عُ', sukun: 'عْ' }
  },
  {
    id: 19, huruf: 'غ', hurufLengkap: 'غَ / غِ / غُ', nama: 'Ghain', namaArab: 'غَيْنْ',
    makhraj: 'Ujung tenggorokan', sifat: 'Jahr, Rakhawah',
    contohKata: [{ arab: 'غَزَالٌ', latin: 'Ghazalun', arti: 'Rusa' }, { arab: 'غُرَابٌ', latin: 'Ghuraabun', arti: 'Gagak' }],
    varianHarakat: { fathah: 'غَ', kasrah: 'غِ', dhammah: 'غُ', sukun: 'غْ' }
  },
  {
    id: 20, huruf: 'ف', hurufLengkap: 'فَ / فِ / فُ', nama: 'Fa', namaArab: 'فَاء',
    makhraj: 'Perut bibir bawah menempel ujung gigi seri atas', sifat: 'Hams, Rakhawah',
    contohKata: [{ arab: 'فِيْلٌ', latin: 'Fiilun', arti: 'Gajah' }, { arab: 'فَرَاشَةٌ', latin: 'Faraasyatun', arti: 'Kupu-kupu' }],
    varianHarakat: { fathah: 'فَ', kasrah: 'فِ', dhammah: 'فُ', sukun: 'فْ' }
  },
  {
    id: 21, huruf: 'ق', hurufLengkap: 'قَ / قِ / قُ', nama: 'Qaf', namaArab: 'قَافْ',
    makhraj: 'Pangkal lidah menempel langit-langit belakang', sifat: 'Jahr, Qalqalah',
    contohKata: [{ arab: 'قَلَمٌ', latin: 'Qalamun', arti: 'Pena' }, { arab: 'قَمَرٌ', latin: 'Qamarun', arti: 'Bulan' }],
    varianHarakat: { fathah: 'قَ', kasrah: 'قِ', dhammah: 'قُ', sukun: 'قْ' }
  },
  {
    id: 22, huruf: 'ك', hurufLengkap: 'كَ / كِ / كُ', nama: 'Kaf', namaArab: 'كَافْ',
    makhraj: 'Pangkal lidah menempel langit-langit (agak depan Qaf)', sifat: 'Hams, Syiddah',
    contohKata: [{ arab: 'كِتَابٌ', latin: 'Kitaabun', arti: 'Buku' }, { arab: 'كَلْبٌ', latin: 'Kalbun', arti: 'Anjing' }],
    varianHarakat: { fathah: 'كَ', kasrah: 'كِ', dhammah: 'كُ', sukun: 'كْ' }
  },
  {
    id: 23, huruf: 'ل', hurufLengkap: 'لَ / لِ / لُ', nama: 'Lam', namaArab: 'لَامْ',
    makhraj: 'Tepi lidah sampai ujung menempel langit-langit', sifat: 'Jahr, Inhiraf',
    contohKata: [{ arab: 'لَحْمٌ', latin: 'Lahmun', arti: 'Daging' }, { arab: 'لَيْمُوْنٌ', latin: 'Laimuunun', arti: 'Lemon' }],
    varianHarakat: { fathah: 'لَ', kasrah: 'لِ', dhammah: 'لُ', sukun: 'لْ' }
  },
  {
    id: 24, huruf: 'م', hurufLengkap: 'مَ / مِ / مُ', nama: 'Mim', namaArab: 'مِيمْ',
    makhraj: 'Dua bibir tertutup (dengan dengung)', sifat: 'Jahr, Tawasuth',
    contohKata: [{ arab: 'مَسْجِدٌ', latin: 'Masjidun', arti: 'Masjid' }, { arab: 'مَوْزٌ', latin: 'Mauzun', arti: 'Pisang' }],
    varianHarakat: { fathah: 'مَ', kasrah: 'مِ', dhammah: 'مُ', sukun: 'مْ' }
  },
  {
    id: 25, huruf: 'ن', hurufLengkap: 'نَ / نِ / نُ', nama: 'Nun', namaArab: 'نُونْ',
    makhraj: 'Ujung lidah menempel gusi atas (dengan dengung)', sifat: 'Jahr, Ghunnah',
    contohKata: [{ arab: 'نَجْمَةٌ', latin: 'Najmatun', arti: 'Bintang' }, { arab: 'نَمْلَةٌ', latin: 'Namlatun', arti: 'Semut' }],
    varianHarakat: { fathah: 'نَ', kasrah: 'نِ', dhammah: 'نُ', sukun: 'نْ' }
  },
  {
    id: 26, huruf: 'و', hurufLengkap: 'وَ / وِ / وُ', nama: 'Waw', namaArab: 'وَاوْ',
    makhraj: 'Dua bibir membulat', sifat: 'Jahr, Lin',
    contohKata: [{ arab: 'وَرْدَةٌ', latin: 'Wardatun', arti: 'Bunga mawar' }, { arab: 'وَلَدٌ', latin: 'Waladun', arti: 'Anak laki-laki' }],
    varianHarakat: { fathah: 'وَ', kasrah: 'وِ', dhammah: 'وُ', sukun: 'وْ' }
  },
  {
    id: 27, huruf: 'ه', hurufLengkap: 'هَ / هِ / هُ', nama: 'Ha', namaArab: 'هَاء',
    makhraj: 'Pangkal tenggorokan', sifat: 'Hams, Rakhawah',
    contohKata: [{ arab: 'هِلَالٌ', latin: 'Hilaalun', arti: 'Bulan sabit' }, { arab: 'هَدِيَّةٌ', latin: 'Hadiyyatun', arti: 'Hadiah' }],
    varianHarakat: { fathah: 'هَ', kasrah: 'هِ', dhammah: 'هُ', sukun: 'هْ' }
  },
  {
    id: 28, huruf: 'ي', hurufLengkap: 'يَ / يِ / يُ', nama: 'Ya', namaArab: 'يَاء',
    makhraj: 'Tengah lidah menempel langit-langit', sifat: 'Jahr, Lin',
    contohKata: [{ arab: 'يَدٌ', latin: 'Yadun', arti: 'Tangan' }, { arab: 'يَوْمٌ', latin: 'Yaumun', arti: 'Hari' }],
    varianHarakat: { fathah: 'يَ', kasrah: 'يِ', dhammah: 'يُ', sukun: 'يْ' }
  }
];
