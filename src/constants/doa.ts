export interface Doa {
  id: number;
  nama: string;
  kategori: string;
  arab: string;
  latin: string;
  arti: string;
  waktuBaca: string;
  keutamaan: string;
  emoji: string;
}

export const DOA_DATA: Doa[] = [
  {
    id: 1,
    nama: 'Doa Sebelum Makan',
    kategori: 'aktivitas',
    arab: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ',
    latin: 'Bismillahir rahmanir rahiim. Allahumma baarik lanaa fiimaa razaqtanaa wa qinaa \'adzaabannar',
    arti: 'Dengan nama Allah yang Maha Pengasih, Maha Penyayang. Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka',
    waktuBaca: 'Sebelum suapan pertama saat makan',
    keutamaan: 'Mendapat keberkahan pada makanan dan dihindarkan dari gangguan setan',
    emoji: '🍽️'
  },
  {
    id: 2,
    nama: 'Doa Sesudah Makan',
    kategori: 'aktivitas',
    arab: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    latin: 'Alhamdulillahilladzi ath\'amanaa wa saqaanaa wa ja\'alanaa muslimiin',
    arti: 'Segala puji bagi Allah yang telah memberi kami makan dan minum, serta menjadikan kami muslim',
    waktuBaca: 'Setelah selesai makan dan minum',
    keutamaan: 'Bentuk syukur kepada Allah atas nikmat rezeki',
    emoji: '😋'
  },
  {
    id: 3,
    nama: 'Doa Sebelum Tidur',
    kategori: 'harian',
    arab: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    latin: 'Bismikallaahumma amuutu wa ahyaa',
    arti: 'Dengan nama-Mu ya Allah, aku mati dan aku hidup',
    waktuBaca: 'Saat berbaring di tempat tidur',
    keutamaan: 'Mendapat perlindungan saat tidur hingga bangun',
    emoji: '😴'
  },
  {
    id: 4,
    nama: 'Doa Bangun Tidur',
    kategori: 'harian',
    arab: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    latin: 'Alhamdulillahilladzii ahyaanaa ba\'damaa amaatanaa wa ilaihin nusyuur',
    arti: 'Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami dan kepada-Nya kami akan dibangkitkan',
    waktuBaca: 'Sesaat setelah membuka mata bangun tidur',
    keutamaan: 'Syukur atas kembalinya ruh ke dalam tubuh',
    emoji: '🌅'
  },
  {
    id: 5,
    nama: 'Doa Masuk Kamar Mandi',
    kategori: 'aktivitas',
    arab: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    latin: 'Allahumma inni a\'udzubika minal khubutsi wal khabaa-its',
    arti: 'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan',
    waktuBaca: 'Sebelum melangkahkan kaki kiri masuk kamar mandi',
    keutamaan: 'Terlindung dari godaan dan pandangan jin',
    emoji: '🚿'
  },
  {
    id: 6,
    nama: 'Doa Keluar Kamar Mandi',
    kategori: 'aktivitas',
    arab: 'غُفْرَانَكَ',
    latin: 'Ghufraanaka',
    arti: 'Aku memohon ampunan-Mu',
    waktuBaca: 'Setelah melangkahkan kaki kanan keluar kamar mandi',
    keutamaan: 'Memohon ampunan Allah setelah berada di tempat yang kotor',
    emoji: '🚪'
  },
  {
    id: 7,
    nama: 'Doa Keluar Rumah',
    kategori: 'perjalanan',
    arab: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    latin: 'Bismillahi tawakkaltu \'alallahi laa hawla wa laa quwwata illaa billaah',
    arti: 'Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan (pertolongan) Allah',
    waktuBaca: 'Saat akan melangkah keluar rumah',
    keutamaan: 'Diberi petunjuk, dicukupi kebutuhannya, dan dijaga',
    emoji: '🏠'
  },
  {
    id: 8,
    nama: 'Doa Masuk Rumah',
    kategori: 'perjalanan',
    arab: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا',
    latin: 'Bismillahi walajnaa, wa bismillahi kharajnaa, wa \'alaa rabbinaa tawakkalnaa',
    arti: 'Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Tuhan kami, kami bertawakal',
    waktuBaca: 'Saat membuka pintu masuk ke rumah',
    keutamaan: 'Setan tidak bisa ikut masuk/menginap di rumah tersebut',
    emoji: '🏡'
  },
  {
    id: 9,
    nama: 'Doa Naik Kendaraan',
    kategori: 'perjalanan',
    arab: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ',
    latin: 'Subhaanalladzii sakhkhara lanaa haadzaa wa maa kunnaa lahuu muqriniin',
    arti: 'Maha Suci Tuhan yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya',
    waktuBaca: 'Saat sudah duduk di dalam kendaraan',
    keutamaan: 'Keselamatan di perjalanan',
    emoji: '🚗'
  },
  {
    id: 10,
    nama: 'Doa Masuk Masjid',
    kategori: 'ibadah',
    arab: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    latin: 'Allahummaf tahlii abwaaba rahmatik',
    arti: 'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu',
    waktuBaca: 'Saat melangkah masuk masjid (dahulukan kaki kanan)',
    keutamaan: 'Memohon rahmat Allah selama di masjid',
    emoji: '🕌'
  },
  {
    id: 11,
    nama: 'Doa Keluar Masjid',
    kategori: 'ibadah',
    arab: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    latin: 'Allahumma inni as-aluka min fadhlik',
    arti: 'Ya Allah, sesungguhnya aku memohon karunia-Mu',
    waktuBaca: 'Saat melangkah keluar masjid (dahulukan kaki kiri)',
    keutamaan: 'Memohon rezeki dan kebaikan setelah beribadah',
    emoji: '🚶'
  },
  {
    id: 12,
    nama: 'Doa Bercermin',
    kategori: 'harian',
    arab: 'اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي',
    latin: 'Allahumma kamaa hassanta khalqii fahassin khuluqii',
    arti: 'Ya Allah, sebagaimana Engkau telah membaguskan penciptaanku, maka baguskanlah pula akhlakku',
    waktuBaca: 'Saat sedang melihat diri di cermin',
    keutamaan: 'Agar memiliki akhlak yang baik seindah fisiknya',
    emoji: '🪞'
  },
  {
    id: 13,
    nama: 'Doa Ketika Bersin',
    kategori: 'harian',
    arab: 'الْحَمْدُ لِلَّهِ',
    latin: 'Alhamdulillah',
    arti: 'Segala puji bagi Allah',
    waktuBaca: 'Setelah bersin',
    keutamaan: 'Mensyukuri kesehatan',
    emoji: '🤧'
  },
  {
    id: 14,
    nama: 'Doa Menjawab Bersin',
    kategori: 'harian',
    arab: 'يَرْحَمُكَ اللَّهُ',
    latin: 'Yarhamukallah',
    arti: 'Semoga Allah merahmatimu',
    waktuBaca: 'Bagi orang yang mendengar orang bersin dan memuji Allah',
    keutamaan: 'Mendoakan sesama muslim',
    emoji: '🤲'
  },
  {
    id: 15,
    nama: 'Doa Untuk Kedua Orang Tua',
    kategori: 'ibadah',
    arab: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    latin: 'Rabbighfirlii waliwaalidayya warhamhumaa kamaa rabbayaanii shaghiiraa',
    arti: 'Ya Tuhanku, ampunilah aku dan kedua orang tuaku, dan sayangilah mereka sebagaimana mereka menyayangiku di waktu kecil',
    waktuBaca: 'Setiap saat, terutama setelah shalat',
    keutamaan: 'Bakti anak yang tidak terputus pahalanya',
    emoji: '👨‍👩‍👧'
  }
];
