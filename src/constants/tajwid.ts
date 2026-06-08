export interface ContohTajwid {
  arab: string;
  latin: string;
  keterangan: string;
}

export interface HukumTajwid {
  id: string;
  nama: string;
  definisi: string;
  huruf: string[];
  contoh: ContohTajwid[];
  warna: string;
}

export interface MateriTajwid {
  id: string;
  judul: string;
  icon: string;
  warna: string;
  hukum: HukumTajwid[];
}

export const MATERI_TAJWID: MateriTajwid[] = [
  {
    id: 'nun-sukun',
    judul: 'Hukum Nun Sukun & Tanwin',
    icon: 'نْ',
    warna: 'emerald',
    hukum: [
      {
        id: 'izhar',
        nama: 'Izhar Halqi',
        definisi: 'Nun sukun atau tanwin bertemu huruf halaq (tenggorokan), dibaca JELAS tanpa mendengung.',
        huruf: ['ء', 'ه', 'ع', 'غ', 'ح', 'خ'],
        contoh: [
          { arab: 'مَنْ ءَامَنَ', latin: 'man aamana', keterangan: 'Nun sukun bertemu Alif/Hamzah' },
          { arab: 'عَلِيمٌ حَكِيمٌ', latin: '\'aliimun hakiimun', keterangan: 'Tanwin (Dhammahtain) bertemu Ha' }
        ],
        warna: 'text-emerald-600 bg-emerald-100 border-emerald-300'
      },
      {
        id: 'idgham-bighunnah',
        nama: 'Idgham Bighunnah',
        definisi: 'Nun sukun atau tanwin bertemu huruf (ي ن م و), dibaca MASUK dengan DENGUNG.',
        huruf: ['ي', 'ن', 'م', 'و'],
        contoh: [
          { arab: 'مِنْ مَسَدٍ', latin: 'mim masadin', keterangan: 'Nun sukun bertemu Mim' },
          { arab: 'وُجُوهٌ يَوْمَئِذٍ', latin: 'wujuuhuy yauma-idzin', keterangan: 'Tanwin bertemu Ya' }
        ],
        warna: 'text-blue-600 bg-blue-100 border-blue-300'
      },
      {
        id: 'idgham-bilaghunnah',
        nama: 'Idgham Bilaghunnah',
        definisi: 'Nun sukun atau tanwin bertemu huruf (ل ر), dibaca MASUK TANPA DENGUNG.',
        huruf: ['ل', 'ر'],
        contoh: [
          { arab: 'مِنْ رَبِّهِمْ', latin: 'mir rabbihim', keterangan: 'Nun sukun bertemu Ra' }
        ],
        warna: 'text-purple-600 bg-purple-100 border-purple-300'
      },
      {
        id: 'iqlab',
        nama: 'Iqlab',
        definisi: 'Nun sukun atau tanwin bertemu Ba (ب), suara Nun BERUBAH menjadi Mim dengan dengung.',
        huruf: ['ب'],
        contoh: [
          { arab: 'مِنْ بَعْدِ', latin: 'mim ba\'di', keterangan: 'Nun sukun bertemu Ba' }
        ],
        warna: 'text-amber-600 bg-amber-100 border-amber-300'
      },
      {
        id: 'ikhfa',
        nama: 'Ikhfa',
        definisi: 'Nun sukun atau tanwin bertemu 15 sisa huruf, dibaca SAMAR-SAMAR dan mendengung.',
        huruf: ['ت','ث','ج','د','ذ','ز','س','ش','ص','ض','ط','ظ','ف','ق','ك'],
        contoh: [
          { arab: 'مِنْ قَبْلِ', latin: 'ming qabli', keterangan: 'Nun sukun bertemu Qaf' }
        ],
        warna: 'text-rose-600 bg-rose-100 border-rose-300'
      }
    ]
  },
  {
    id: 'mim-sukun',
    judul: 'Hukum Mim Sukun',
    icon: 'مْ',
    warna: 'blue',
    hukum: [
      {
        id: 'ikhfa-syafawi',
        nama: 'Ikhfa Syafawi',
        definisi: 'Mim sukun bertemu Ba (ب), dibaca samar di bibir dengan dengung.',
        huruf: ['ب'],
        contoh: [
          { arab: 'تَرْمِيهِمْ بِحِجَارَةٍ', latin: 'tarmiihim bihijaaratin', keterangan: 'Mim sukun bertemu Ba' }
        ],
        warna: 'text-rose-600 bg-rose-100 border-rose-300'
      },
      {
        id: 'idgham-mimi',
        nama: 'Idgham Mimi (Mutamatsilain)',
        definisi: 'Mim sukun bertemu Mim (م), dibaca masuk dengan dengung sempurna.',
        huruf: ['م'],
        contoh: [
          { arab: 'لَهُمْ مَايَتَّقُونَ', latin: 'lahum maayattaquun', keterangan: 'Mim sukun bertemu Mim' }
        ],
        warna: 'text-blue-600 bg-blue-100 border-blue-300'
      },
      {
        id: 'izhar-syafawi',
        nama: 'Izhar Syafawi',
        definisi: 'Mim sukun bertemu huruf selain Ba dan Mim, dibaca JELAS dengan bibir tertutup rapat tanpa dengung.',
        huruf: ['Selain م dan ب'],
        contoh: [
          { arab: 'أَلَمْ تَرَ', latin: 'alam tara', keterangan: 'Mim sukun bertemu Ta' }
        ],
        warna: 'text-emerald-600 bg-emerald-100 border-emerald-300'
      }
    ]
  }
];
