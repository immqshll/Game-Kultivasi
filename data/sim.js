/* ============================================================
   SIM & IZIN TERBANG PEDANG. Dipakai fitur/sim.js. Lembaganya fiktif. Bank soal ditambahkan ke DATA.soal.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.sim = {
  jenis: { C: ['SIM motor', 'motor', 'motor', 150e3], A: ['SIM mobil', 'car', 'car', 300e3] }, umur: 17, berlaku: 5,
  kursus: 1500000, sesi: 3, benar: 4, // kursus, jatah latihan tiap tahun, jawaban benar minimal dari 5
  denda: { C: 1e6, A: 3e6 }, poin: 12, cabut: 2,
  terbang: [null, ['Melayang rendah', 2, 30, 'Terbang menyusuri sungai'], ['Lintas kota', 3, 60, 'Mengantar surat kilat, perjalanan ke luar negeri 40% lebih murah'], ['Lintas awan', 5, 90, 'Ikut Lomba Pedang Awan']],
  // buku aturan langit; soalnya diambil dari sini
  aturan: ['Burung selalu didahulukan, sekecil apa pun.', 'Lampu giok wajib menyala setelah matahari terbenam.', 'Terbang di atas jemuran orang harus memutar.', 'Pedang yang turun memberi jalan pada pedang yang naik.', 'Jarak antar pedang minimal tiga tombak.', 'Dilarang berdiri dengan satu kaki, kecuali sedang melompat turun.', 'Saat petir terlihat, mendarat di atap terdekat dan meminta izin pemiliknya.', 'Penumpang memegang jubah, bukan rambut.'],
  lawan: ['Si Cambuk Angin', 'Nona Pedang Tipis', 'Kakek Awan Miring', 'Bocah Layang-Layang'],
  touring: [
    ['Hujan turun saat kami baru setengah jalan.', ['Berteduh di warung dan memesan mi rebus untuk semua', 'Pelan-pelan jalan terus', 'Menantang siapa yang paling cepat sampai']],
    ['Motor salah satu teman mogok di tanjakan.', ['Semua berhenti dan mendorong bergantian', 'Menelepon bengkel, lalu menunggu', 'Meninggalkannya supaya tidak kemalaman']],
    ['Dua jalan bercabang, dan sinyal hilang.', ['Bertanya pada ibu penjual jagung', 'Memilih jalan yang lebih ramai', 'Memilih jalan yang terlihat keren']]
  ]
};
Object.assign(DATA.soal, {
  lalin: [
    ['Lampu lalu lintas berubah kuning. Artinya...', ['Bersiap berhenti', 'Menambah kecepatan', 'Lampunya rusak', 'Khusus belok kiri'], 0],
    ['Ada pejalan kaki di zebra cross. Aku harus...', ['Berhenti dan mendahulukannya', 'Membunyikan klakson panjang', 'Menyalip dari kiri', 'Menyalakan lampu jauh'], 0],
    ['Ambulans dengan sirene datang dari belakang. Aku harus...', ['Menepi memberi jalan', 'Mengikutinya supaya cepat', 'Tetap di tengah', 'Berhenti mendadak'], 0],
    ['Jalan basah setelah hujan. Jarak dengan kendaraan depan sebaiknya...', ['Diperlebar', 'Dipersempit', 'Sama saja', 'Tidak perlu dijaga'], 0],
    ['Mobil mogok di pinggir jalan. Benda yang dipasang di belakangnya adalah...', ['Segitiga pengaman', 'Payung', 'Ember', 'Bendera pesta'], 0],
    ['Garis tengah jalan utuh tanpa putus. Artinya...', ['Dilarang menyalip melewati garis', 'Boleh menyalip kapan saja', 'Jalan khusus sepeda', 'Tempat parkir'], 0],
    ['Mata terasa berat saat menyetir. Pilihan paling aman...', ['Menepi dan beristirahat', 'Membuka jendela lalu lanjut', 'Menaikkan volume musik', 'Menambah kecepatan supaya cepat sampai'], 0],
    ['Rambu lingkaran bertepi merah biasanya berarti...', ['Larangan', 'Petunjuk arah', 'Tempat makan', 'Selamat datang'], 0],
    ['Siapa yang wajib memakai helm di atas motor?', ['Pengendara dan pembonceng', 'Pengendara saja', 'Pembonceng saja', 'Hanya saat hujan'], 0],
    ['Sebelum berbelok, yang dilakukan lebih dulu adalah...', ['Melihat spion dan menyalakan sein', 'Membunyikan klakson', 'Menutup jendela', 'Mematikan lampu'], 0],
    ['Kendaraan di Indonesia berjalan di lajur...', ['Kiri', 'Kanan', 'Tengah', 'Bebas'], 0]
  ],
  langit: [
    ['Menurut buku aturan langit, siapa yang didahulukan di udara?', ['Burung', 'Pedang paling mahal', 'Tetua sekte', 'Yang paling cepat'], 0],
    ['Kapan lampu giok wajib menyala?', ['Setelah matahari terbenam', 'Saat lapar', 'Saat menyalip', 'Hanya di pasar'], 0],
    ['Ada jemuran di bawah jalur terbang. Aku harus...', ['Memutar', 'Terbang lebih rendah', 'Mengambil satu', 'Meniupnya sampai kering'], 0],
    ['Pedang yang naik bertemu pedang yang turun. Siapa yang memberi jalan?', ['Pedang yang turun', 'Pedang yang naik', 'Yang lebih muda', 'Tidak ada'], 0],
    ['Jarak minimal antar pedang adalah...', ['Tiga tombak', 'Satu jengkal', 'Seratus tombak', 'Selebar jubah'], 0],
    ['Petir mulai terlihat. Yang benar adalah...', ['Mendarat di atap terdekat dan meminta izin', 'Terbang lebih tinggi', 'Mengacungkan pedang', 'Bersembunyi di dalam awan'], 0],
    ['Penumpang sebaiknya memegang...', ['Jubah pengemudi', 'Rambut pengemudi', 'Ujung pedang', 'Seekor burung'], 0]
  ]
});
Object.assign(DATA.soal.topik || {}, { lalin: 'lalu lintas', langit: 'aturan langit' });
