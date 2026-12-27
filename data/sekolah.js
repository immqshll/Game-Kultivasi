/* Data Sekolah & Kuliah. Logika ada di fitur/sekolah.js. Tambah isi di sini dengan bebas. */
window.DATA = window.DATA || {};
DATA.sekolah = {
  // nama sekolah per jenjang (1 SD, 2 SMP, 3 SMA, 4 S1, 5 S2)
  nama: {
    1: ['SD Negeri 1', 'SD Negeri 4', 'SD Tunas Harapan', 'SD Cahaya Ilmu', 'MI Nurul Ilmi'],
    2: ['SMP Negeri 2', 'SMP Negeri 7', 'SMP Bina Cendekia', 'SMP Lentera Bangsa', 'SMP Tunas Muda'],
    3: ['SMA Negeri 1', 'SMA Negeri 5', 'SMA Cendekia Utama', 'SMA Bakti Nusa', 'SMA Bintang Timur'],
    4: ['Universitas Nusantara Raya', 'Institut Teknologi Garuda', 'Universitas Merdeka Jaya', 'Universitas Samudra Biru', 'Universitas Pelita Bangsa'],
    5: ['Pascasarjana Universitas Nusantara Raya', 'Pascasarjana Institut Teknologi Garuda', 'Pascasarjana Universitas Merdeka Jaya']
  },
  // istilah yang berubah antara sekolah dan kampus
  istilah: {
    sekolah: { teman: 'Teman sekelas', guru: 'Guru', osis: 'OSIS', club: 'Ekskul', wali: 'Wali kelas' },
    kampus: { teman: 'Teman seangkatan', guru: 'Dosen', osis: 'BEM', club: 'UKM', wali: 'Dosen wali' }
  },
  // mapel: kode -> [nama, jenis soal (topik kuis / 'pjok' / 'seni'), ikon]
  mapel: {
    mtk: ['Matematika', 'mtk', 'scroll'], ipa: ['IPA', 'ipa', 'herb'], ips: ['IPS', 'ips', 'temple'],
    bhs: ['Bahasa Indonesia', 'bhs', 'book'], pkn: ['PPKn', 'umum', 'crown'], pjok: ['PJOK', 'pjok', 'gym'],
    seni: ['Seni Budaya', 'seni', 'music'], inf: ['Informatika', 'logika', 'phone'],
    fis: ['Fisika', 'ipa', 'bolt'], bio: ['Biologi', 'ipa', 'herb'], kim: ['Kimia', 'ipa', 'cauldron'],
    eko: ['Ekonomi', 'ips', 'money'], geo: ['Geografi', 'ips', 'mount'], sej: ['Sejarah', 'ips', 'temple'],
    sas: ['Sastra Indonesia', 'bhs', 'book'], ing: ['Bahasa Inggris', 'ing', 'plane']
  },
  jadwalMapel: { 1: ['mtk', 'ipa', 'ips', 'bhs', 'pjok', 'seni'], 2: ['mtk', 'ipa', 'ips', 'bhs', 'pkn', 'pjok', 'inf'] },
  // jurusan SMA: [nama, mapel tambahan, jurusan kuliah yang cocok, keterangan]
  jurusan: [
    ['IPA', ['fis', 'bio', 'kim'], ['Kedokteran', 'Farmasi', 'Teknik Informatika', 'Penerbangan'], 'Fisika, Biologi, Kimia. Jalan ke kedokteran, farmasi, teknik, dan penerbangan.'],
    ['IPS', ['eko', 'geo', 'sej'], ['Bisnis', 'Hukum'], 'Ekonomi, Geografi, Sejarah. Jalan ke bisnis dan hukum.'],
    ['Bahasa', ['sas', 'ing', 'seni'], ['Seni', 'Hukum'], 'Sastra, Bahasa Inggris, Seni. Jalan ke seni dan hukum.']
  ],
  mapelSMA: ['mtk', 'bhs', 'pjok'],
  // mata kuliah per jurusan kuliah: [nama, jenis soal, ikon]
  matkul: {
    'Kedokteran': [['Anatomi', 'ipa', 'cross'], ['Biokimia', 'ipa', 'cauldron'], ['Statistika Medis', 'mtk', 'chart'], ['Etika Kedokteran', 'umum', 'scroll']],
    'Hukum': [['Pengantar Ilmu Hukum', 'umum', 'scroll'], ['Hukum Pidana', 'logika', 'bars'], ['Bahasa Hukum', 'bhs', 'book'], ['Sejarah Hukum', 'ips', 'temple']],
    'Teknik Informatika': [['Algoritma', 'logika', 'phone'], ['Kalkulus', 'mtk', 'scroll'], ['Basis Data', 'logika', 'chart'], ['Matematika Diskrit', 'mtk', 'dice']],
    'Bisnis': [['Akuntansi', 'mtk', 'money'], ['Manajemen', 'ips', 'chart'], ['Ekonomi Mikro', 'ips', 'money'], ['Komunikasi Bisnis', 'bhs', 'phone']],
    'Seni': [['Sejarah Seni', 'ips', 'temple'], ['Nirmana', 'seni', 'star'], ['Menggambar Bentuk', 'seni', 'book'], ['Kritik Seni', 'bhs', 'scroll']],
    'Penerbangan': [['Aerodinamika', 'ipa', 'plane'], ['Navigasi Udara', 'mtk', 'jet'], ['Meteorologi', 'ipa', 'meteor'], ['Kebugaran Pilot', 'pjok', 'gym']],
    'Farmasi': [['Kimia Farmasi', 'ipa', 'cauldron'], ['Farmakologi', 'ipa', 'pill'], ['Biostatistika', 'mtk', 'chart'], ['Etika Profesi', 'umum', 'scroll']]
  },
  hari: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
  judulPR: ['Latihan soal bab', 'Lembar kerja bab', 'Tugas rangkuman bab', 'Soal cerita bab', 'Kuis rumah bab'],

  // ekstra data untuk ekskul (indeks sama dengan CLUBS di game; 6 ke atas ditambahkan modul)
  clubBaru: [['Sepak Bola', { hea: 2 }], ['Seni Lukis', { hap: 2 }], ['Klub Sains', { sma: 2 }], ['Jurnalistik', { sma: 1, fame: 1 }], ['Band Sekolah', { hap: 1, fame: 1 }], ['PMR', { karma: 2, hea: 1 }]],
  // [deskripsi, statistik utama, nama lomba, ikon]
  clubInfo: [
    ['Berkemah, tali-temali, dan bakti sosial.', 'karma', 'Jambore Pramuka', 'mount'],
    ['Latihan dribel, tembakan tiga angka, dan turnamen antarsekolah.', 'hea', 'Turnamen Basket', 'star'],
    ['Latihan vokal dan harmoni untuk tampil di acara sekolah.', 'hap', 'Festival Paduan Suara', 'music'],
    ['Merakit dan memprogram robot.', 'sma', 'Kontes Robot', 'phone'],
    ['Jurus, kuda-kuda, dan pertandingan tanding.', 'hea', 'Kejuaraan Pencak Silat', 'fist'],
    ['Berlatih argumen, logika, dan bicara di depan umum.', 'sma', 'Lomba Debat', 'scroll'],
    ['Latihan passing, taktik, dan pertandingan persahabatan.', 'hea', 'Liga Sepak Bola Pelajar', 'star'],
    ['Melukis, sketsa, dan pameran karya.', 'hap', 'Lomba Lukis', 'book'],
    ['Eksperimen dan persiapan olimpiade.', 'sma', 'Olimpiade Sains', 'cauldron'],
    ['Menulis berita dan membuat majalah dinding.', 'sma', 'Lomba Mading & Jurnalistik', 'book'],
    ['Latihan band dan tampil di pensi.', 'hap', 'Festival Band Pelajar', 'music'],
    ['Pertolongan pertama dan bakti kesehatan.', 'karma', 'Lomba PMR', 'cross']
  ],
  jabatanClub: ['Anggota', 'Pengurus', 'Wakil ketua', 'Ketua'],
  // tingkat lomba: [nama, skor minimal, hadiah uang, ketenaran]
  lomba: [['Kecamatan', 35, 0.3e6, 1], ['Kota', 50, 1e6, 2], ['Provinsi', 62, 3e6, 4], ['Nasional', 74, 10e6, 8], ['Internasional', 86, 25e6, 15]],
  jabatanOsis: ['Bukan anggota', 'Anggota', 'Sekretaris', 'Wakil ketua', 'Ketua'],

  kantin: [
    ['Nasi goreng', 15e3, { hap: 2 }, 'Kenyang dan senang.'],
    ['Bakso urat', 12e3, { hap: 2 }, 'Kuahnya mantap.'],
    ['Salad buah', 10e3, { hea: 2 }, 'Segar dan sehat.'],
    ['Gorengan & es teh', 5e3, { hap: 1, hea: -1 }, 'Murah meriah, tapi berminyak.'],
    ['Susu & roti gandum', 8e3, { hea: 1, sma: 1 }, 'Sarapan bergizi bikin fokus.']
  ],
  buku: [
    ['Rahasia Bilangan Prima', 'mtk'], ['Atlas Dunia Bergambar', 'ips'], ['Tubuh Manusia dari Dalam', 'ipa'],
    ['Kumpulan Puisi Senja', 'bhs'], ['Sejarah Nusantara Kuno', 'ips'], ['Logika untuk Pemula', 'logika'],
    ['Ensiklopedia Hewan', 'ipa'], ['Novel Laskar Pemimpi', 'bhs'], ['Fisika Itu Asyik', 'ipa'],
    ['Cara Kerja Komputer', 'logika'], ['Ekonomi Sehari-hari', 'ips'], ['Teka-Teki Matematika', 'mtk'],
    ['Biografi Para Penemu', 'umum'], ['Mitologi Dunia', 'umum'], ['Panduan Menggambar', 'seni']
  ],
  // obrolan teman per sifat
  obrolan: {
    Ceria: ['Eh, nanti istirahat ke kantin bareng yuk!', 'Hari ini cerah banget, aku jadi semangat!'],
    Pemarah: ['Jangan ganggu, aku lagi kesal sama guru tadi.', 'Ya udah, ngomong aja. Tapi cepat.'],
    Bijak: ['Menurutku nilai bukan segalanya, yang penting paham.', 'Kalau capek, istirahat dulu. Jangan dipaksa.'],
    Pendiam: ['...oh, hai.', 'Aku lebih suka baca buku di pojok perpustakaan.'],
    Humoris: ['Kenapa buku matematika sedih? Karena banyak masalahnya! Hahaha.', 'Tadi aku lihat Pak guru salah pakai sepatu, sumpah lucu.'],
    Ambisius: ['Ujian minggu depan aku harus ranking satu.', 'Kamu belajar berapa jam sehari? Aku empat jam.'],
    Penyayang: ['Kamu udah makan? Aku bawa bekal lebih nih.', 'Kalau ada apa-apa cerita aja ya.'],
    Pelit: ['Jangan minta jajanku ya.', 'Aku nabung buat beli sepatu baru.']
  },
  guruKata: {
    Ceria: 'Ayo semangat belajarnya!', Pemarah: 'Jangan sampai Bapak/Ibu ulangi penjelasannya.', Bijak: 'Belajar itu proses, bukan perlombaan.',
    Pendiam: 'Silakan dikerjakan dengan tenang.', Humoris: 'Kalau nilainya jelek, nanti saya kasih nilai bonus... bonus PR!',
    Ambisius: 'Kelas ini harus jadi yang terbaik se-sekolah.', Penyayang: 'Kalau kesulitan, datang saja ke meja Bapak/Ibu.', Pelit: 'Nilai sempurna itu harus benar-benar diperjuangkan.'
  }
};
