/* ============================================================
   KARIER KHUSUS: musisi, aktor, atlet, model, tentara, agen rahasia, astronot. Dipakai fitur/panggung.js (mesin bersama) dan fitur/profesi.js (halaman khas).
   Semua nama lembaga, karya, dan misi fiktif.
   sk: tiga keahlian; risiko: [nama, akibat saat 80]; proyek: [nama, ikon, sulit 1-5, bayaran x gaji setahun, reputasi minimal, keterangan]
   fase: [nama, ikon, mesin, param, indeks keahlian, keterangan]; judul: dua daftar kata untuk nama proyek
   ============================================================ */
window.DATA = window.DATA || {};
DATA.panggung = {
  // pekerjaan -> karier
  peta: { 'Musisi': 'musik', 'Aktor / Aktris': 'aktor', 'Atlet Profesional': 'atlet', 'Model': 'model', 'Tentara': 'tentara', 'Agen Rahasia': 'agen', 'Astronot': 'antariksa' },
  // pekerjaan baru yang ditambahkan ke daftar lowongan
  kerja: [
    { n: 'Musisi', s: 7e7, e: 0, a: 17 }, { n: 'Model', s: 11e7, e: 0, a: 18, l: 65 }, { n: 'Agen Rahasia', s: 26e7, e: 4, a: 23, h: 70, i: 70 }, { n: 'Astronot', s: 42e7, e: 4, a: 26, h: 80, i: 80 }
  ],
  jabatan: { 'Musisi': ['Pengamen Kafe', 'Musisi Pembuka', 'Musisi Panggung', 'Bintang Musik', 'Maestro Muda', 'Legenda Musik'], 'Model': ['Model Baru', 'Model Katalog', 'Model Panggung', 'Wajah Merek', 'Model Internasional', 'Ikon Mode'], 'Agen Rahasia': ['Calon Agen', 'Agen Lapangan', 'Agen Senior', 'Kepala Sandi', 'Wakil Direktur Bayangan', 'Direktur Bayangan'], 'Astronot': ['Calon Astronot', 'Awak Cadangan', 'Spesialis Misi', 'Pilot Wahana', 'Komandan Misi', 'Legenda Antariksa'] },
  jenis: { 'Musisi': 'art', 'Model': 'art', 'Agen Rahasia': 'sec', 'Astronot': 'fly' }, kategori: { 'Musisi': 'musisi', 'Model': 'model', 'Agen Rahasia': 'agen', 'Astronot': 'astronot' },
  tugas: {
    musisi: [['Studio Musik', 'bhs'], [['latihan', 'Latihan band', 'Mini-game irama', 'tepat', 18, 4, 'music'], ['aransemen', 'Menyusun aransemen', 'Mini-game ingat nada', 'ingat', 3, 4, 'suara'], ['acara', 'Tampil di acara', 'Hadapi penonton', 'skenario', 'musik', 5, 'toa']]],
    model: [['Agensi Model', 'umum'], [['jalan', 'Latihan berjalan', 'Mini-game ketepatan', 'tepat', 18, 3, 'panji'], ['potret', 'Sesi foto katalog', 'Mini-game ingat pose', 'ingat', 3, 4, 'foto'], ['klien', 'Bertemu klien', 'Hadapi dengan tepat', 'skenario', 'model', 4, 'jabat']]],
    agen: [['Biro Cakrawala', 'logika'], [['sandi', 'Memecahkan sandi', 'Mini-game ingatan', 'ingat', 4, 5, 'scroll'], ['analisis', 'Analisis laporan', 'Soal logika', 'kuis', 'logika', 4, 'kaca'], ['lapangan', 'Latihan lapangan', 'Ambil keputusan', 'skenario', 'agen', 6, 'mask']]],
    astronot: [['Badan Antariksa Khatulistiwa', 'ipa'], [['simulasi', 'Simulator wahana', 'Mini-game sulit', 'tepat', 12, 5, 'jet'], ['sains', 'Percobaan sains', 'Soal IPA', 'kuis', 'ipa', 4, 'cauldron'], ['darurat', 'Latihan darurat', 'Ambil keputusan', 'skenario', 'antariksa', 6, 'meteor']]]
  },
  maks: 2, latih: 3, piala: 82,
  karier: {
    musik: {
      n: 'Studio & panggung', ic: 'music', px: 'Album dan konser', sk: ['Vokal', 'Instrumen', 'Panggung'], risiko: ['Suara lelah', 'Suaraku hilang tepat sebelum konser. Dokter melarangku bicara sebulan.', { hea: -8, hap: -6 }], piala: 'Piala Gema Nusantara', pembina: ['Produser', 'Produser musik', 'Tahu lagu mana yang akan disukai orang, dan tidak pernah menyukai lagu itu sendiri.'],
      proyek: [['Mini album', 'suara', 1, .3, 0, 'Empat lagu, satu mikrofon pinjaman'], ['Tur kafe', 'cauldron', 1, .28, 0, 'Dua belas kota, satu mobil tua'], ['Album penuh', 'music', 2, .55, 20, 'Sepuluh lagu dan satu intro yang aneh'], ['Lagu tema serial', 'foto', 2, .45, 15, 'Diputar setiap malam jam tujuh'], ['Konser stadion', 'toa', 4, 1.1, 50, 'Empat puluh ribu orang hafal liriknya'], ['Album orkestra', 'lonceng', 3, .8, 35, 'Tujuh puluh pemain, satu denyut'], ['Tur dunia', 'plane', 5, 1.8, 70, 'Tiga puluh negara dan satu koper hilang']],
      fase: [['Merekam lagu', 'suara', 'tepat', 18, 0, 'Mini-game ketepatan nada'], ['Menyusun aransemen', 'music', 'ingat', 4, 1, 'Mini-game ingatan'], ['Malam panggung', 'toa', 'skenario', 'musik', 2, 'Dua situasi di atas panggung']],
      judul: [['Hujan', 'Rumah', 'Lampu', 'Surat', 'Peron', 'Senja', 'Angin'], ['di Ujung Gang', 'Tanpa Alamat', 'Jam Tiga', 'untuk Ibu', 'yang Tertinggal', 'Musim Kelima']],
      roh: ['Konser Roh Tengah Malam', 'yin', 2, 'Penontonnya melayang, dan tepuk tangannya terasa seperti angin dingin yang hangat.']
    },
    aktor: {
      n: 'Layar & panggung', ic: 'mask', px: 'Film dan pertunjukan', sk: ['Ekspresi', 'Dialog', 'Karisma'], risiko: ['Sorotan media', 'Satu foto lama membuat semua tabloid menulis cerita yang sama dengan judul berbeda.', { hap: -10, fame: -4 }], piala: 'Piala Layar Khatulistiwa', pembina: ['Sutradara', 'Sutradara', 'Meminta pengambilan gambar ulang untuk adegan orang tidur.'],
      proyek: [['Sinetron pagi', 'phone', 1, .22, 0, 'Seratus episode, tiga kali hilang ingatan'], ['Film pendek', 'foto', 1, .15, 0, 'Dana kecil, ide besar'], ['Drama keluarga', 'heart', 2, .4, 15, 'Adegan makan malam yang membuat semua orang menelepon ibunya'], ['Film laga', 'fist', 3, .7, 30, 'Tanpa pemeran pengganti, kata sutradara'], ['Teater keliling', 'mask', 2, .3, 20, 'Tidak ada pengulangan, hanya keberanian'], ['Film kolosal', 'temple', 4, 1.1, 50, 'Dua ribu pemeran figuran dan satu gajah yang gugup'], ['Film pedang terbang', 'sword', 4, 1.3, 60, 'Sutradara mencari orang yang benar-benar bisa terbang']],
      fase: [['Membaca naskah', 'scroll', 'ingat', 4, 1, 'Mini-game ingatan dialog'], ['Mendalami peran', 'mask', 'skenario', 'aktor', 0, 'Dua adegan yang sulit'], ['Hari pengambilan gambar', 'foto', 'tepat', 16, 2, 'Mini-game ketepatan']],
      judul: [['Rahasia', 'Janji', 'Bayangan', 'Kampung', 'Musim', 'Pintu'], ['Terakhir', 'di Balik Kabut', 'Kedua', 'Tanpa Nama', 'Pukul Tujuh', 'Seberang Sungai']],
      roh: ['Memerankan leluhur sendiri', 'yin', 2, 'Kameranya menangkap dua orang di tempatku berdiri. Sutradara menangis dan tidak mau memotongnya.']
    },
    atlet: {
      n: 'Lapangan & musim', ic: 'medali', px: 'Kejuaraan', sk: ['Tenaga', 'Teknik', 'Mental'], risiko: ['Cedera', 'Lututku berbunyi, dan seluruh stadion mendengarnya. Aku menepi berbulan-bulan.', { hea: -14, hap: -8 }], piala: 'Medali Garuda Emas', pembina: ['Pelatih', 'Pelatih kepala', 'Peluitnya lebih sering bicara daripada mulutnya.'],
      proyek: [['Kejuaraan daerah', 'panji', 1, .15, 0, 'Penontonnya keluarga pemain dan dua ekor ayam'], ['Piala gubernur', 'crown', 2, .25, 10, 'Trofinya lebih tinggi dari wasit'], ['Kejuaraan nasional', 'medali', 3, .5, 30, 'Semua yang terbaik di satu gedung'], ['Laga amal', 'heart', 1, .1, 0, 'Hasilnya untuk sekolah yang atapnya bocor'], ['Kejuaraan benua', 'dunia', 4, .9, 50, 'Lagu kebangsaan diputar sebelum lututku berhenti gemetar'], ['Kejuaraan dunia', 'medali', 5, 1.6, 70, 'Empat tahun latihan untuk dua puluh menit']],
      fase: [['Pemusatan latihan', 'gym', 'tepat', 18, 0, 'Mini-game ketepatan'], ['Babak penyisihan', 'fist', 'skenario', 'atlet', 1, 'Dua keputusan di lapangan'], ['Final', 'medali', 'tepat', 12, 2, 'Mini-game sulit']],
      judul: [['Piala', 'Kejuaraan', 'Turnamen'], ['Matahari', 'Tiga Samudra', 'Gunung Kembar', 'Angin Timur', 'Bintang Selatan']],
      roh: ['Turnamen tanpa qi', 'yin', 2, 'Aku mengikat qi-ku dengan benang merah supaya adil. Keringatku rasanya jujur sekali.']
    },
    model: {
      n: 'Panggung mode', ic: 'jubah', px: 'Peragaan dan kampanye', sk: ['Langkah', 'Ekspresi foto', 'Ketahanan'], risiko: ['Kelelahan', 'Aku pingsan di belakang panggung. Dokter menyuruhku makan yang benar dan tidur, dan dia benar.', { hea: -10, hap: -5 }], piala: 'Bros Sutra Emas', pembina: ['Manajer agensi', 'Manajer agensi model', 'Selalu membawa bekal untuk semua modelnya, dan memeriksa apakah dimakan.'],
      proyek: [['Katalog batik', 'jubah', 1, .22, 0, 'Dua ratus foto, dan tiga yang dipakai'], ['Peragaan kampus', 'panji', 1, .15, 0, 'Panggungnya dari meja kantin'], ['Kampanye sepatu', 'phone', 2, .4, 15, 'Berlari di tempat selama enam jam'], ['Pekan Mode Kota', 'cermin', 3, .65, 30, 'Tujuh ganti baju dalam sebelas menit'], ['Sampul majalah', 'foto', 3, .6, 35, 'Satu foto yang dipandang setahun penuh'], ['Pekan Mode Dunia', 'plane', 4, 1.2, 55, 'Lampu yang sangat putih dan lagu yang sangat pelan'], ['Gaun cahaya roh', 'jubah', 5, 1.6, 70, 'Kainnya ditenun dari kabut, dan hanya patuh pada orang yang tenang']],
      fase: [['Mengepas busana', 'gunting', 'ingat', 4, 1, 'Mini-game ingatan pose'], ['Gladi langkah', 'panji', 'tepat', 18, 0, 'Mini-game ketepatan'], ['Malam peragaan', 'cermin', 'skenario', 'model', 2, 'Dua kejadian di belakang panggung']],
      judul: [['Koleksi', 'Peragaan', 'Kampanye'], ['Kabut Pagi', 'Akar', 'Kota Tenggelam', 'Benang Pulang', 'Tujuh Musim']],
      roh: ['Berjalan di atas danau', 'yin', 2, 'Panggungnya permukaan air. Setiap langkahku meninggalkan lingkaran, dan ikan-ikan mengikutinya.']
    },
    tentara: {
      n: 'Barak & penugasan', ic: 'panji', px: 'Penugasan', sk: ['Fisik', 'Taktik', 'Kepemimpinan'], risiko: ['Kelelahan tugas', 'Aku terbangun di rumah sakit lapangan dengan infus dan surat dari seluruh regu.', { hea: -14, hap: -6 }], piala: 'Bintang Bakti Samudra', pembina: ['Komandan', 'Komandan batalion', 'Hafal nama anak semua prajuritnya.'],
      proyek: [['Tanggap banjir', 'eAir', 1, .18, 0, 'Perahu karet, senter, dan seekor kucing yang menolak dievakuasi'], ['Jaga perbatasan', 'gate', 2, .28, 0, 'Enam bulan, satu bukit, dan kopi yang selalu dingin'], ['Bangun jembatan desa', 'palu', 1, .2, 0, 'Anak-anak sekolah tidak perlu lagi menyeberangi sungai'], ['Penyelamatan gunung', 'mount', 3, .45, 25, 'Kabut tebal dan peluit yang terdengar jauh'], ['Misi perdamaian', 'dunia', 4, .8, 45, 'Helm biru, bahasa isyarat, dan permen untuk anak-anak'], ['Menutup celah gerbang iblis', 'gate', 5, 1.4, 65, 'Garnisun rahasia tempat senapan tidak banyak berguna']],
      fase: [['Menyusun rencana', 'scroll', 'skenario', 'tentara', 1, 'Dua keputusan taktik'], ['Bergerak bersama regu', 'panji', 'ingat', 4, 2, 'Mini-game mengingat isyarat'], ['Saat paling genting', 'fist', 'tepat', 15, 0, 'Mini-game ketepatan']],
      judul: [['Operasi'], ['Payung Teduh', 'Lentera Pagi', 'Akar Bakau', 'Langit Bersih', 'Tangan Terbuka', 'Batu Karang']],
      roh: ['Berjaga bersama prajurit lama', 'yin', 2, 'Barisan samar berdiri di sampingku sampai subuh. Yang paling tua memberi hormat, dan aku membalasnya.']
    },
    agen: {
      n: 'Ruang tanpa jendela', ic: 'mask', px: 'Operasi', sk: ['Penyamaran', 'Analisis', 'Kelincahan'], risiko: ['Kecurigaan', 'Seseorang menyebut nama asliku di pasar. Aku harus menghilang berbulan-bulan.', { hap: -10, hea: -4 }], piala: 'Medali Tanpa Nama', pembina: ['Atasan rahasia', 'Kepala operasi', 'Aku tidak pernah tahu nama aslinya. Dia tahu nama kucing masa kecilku.'],
      proyek: [['Mengantar amplop', 'surat', 1, .2, 0, 'Jangan dibuka. Jangan bertanya'], ['Menjaga saksi', 'perisai', 2, .3, 0, 'Dia cerewet, penakut, dan pandai memasak'], ['Menyusup ke pesta', 'pesta', 2, .4, 15, 'Hafalkan dua belas nama palsu dan satu dansa'], ['Mencari pembocor', 'kaca', 3, .55, 30, 'Seseorang di kantor ini berbohong'], ['Kapal tanpa bendera', 'ship', 4, .9, 50, 'Muatannya bukan ikan'], ['Menyusup ke sekte sesat', 'temple', 5, 1.5, 65, 'Jubah hitam, mantra palsu, dan qi yang harus disembunyikan']],
      fase: [['Mempelajari berkas', 'kaca', 'kuis', 'logika', 1, 'Tiga soal logika'], ['Masuk dengan nama lain', 'mask', 'skenario', 'agen', 0, 'Dua percakapan berbahaya'], ['Keluar tanpa jejak', 'moon', 'tepat', 14, 2, 'Mini-game ketepatan']],
      judul: [['Berkas'], ['Merpati Kertas', 'Teh Dingin', 'Kancing Ketiga', 'Pintu Putar', 'Payung Hitam', 'Jam Mundur']],
      roh: ['Bertukar bayangan', 'yin', 2, 'Bayanganku berjalan ke utara membawa semua mata yang mengikuti. Aku berjalan ke selatan dan membeli gorengan.']
    },
    antariksa: {
      n: 'Pusat antariksa', ic: 'jet', px: 'Misi antariksa', sk: ['Kendali wahana', 'Sains', 'Ketenangan'], risiko: ['Beban tubuh', 'Tulangku terasa seperti kapur. Dokter antariksa memarkirku di bumi setahun.', { hea: -14, hap: -6 }], piala: 'Bintang Khatulistiwa', pembina: ['Direktur penerbangan', 'Direktur penerbangan', 'Memakai rompi yang sama tiap peluncuran. Tidak ada yang berani mencucinya.'],
      proyek: [['Uji kapsul', 'telur', 1, .2, 0, 'Dijatuhkan ke laut, dengan sengaja'], ['Terbang orbit', 'dunia', 2, .35, 0, 'Enam belas matahari terbit dalam sehari'], ['Merawat stasiun', 'palu', 3, .5, 20, 'Mengganti baut dengan sarung tangan setebal roti'], ['Menangkap satelit', 'cakram', 3, .55, 30, 'Berputar, mahal, dan tidak punya pegangan'], ['Mendarat di bulan', 'moon', 4, 1, 50, 'Debunya berbau seperti kembang api'], ['Retakan di belakang bulan', 'meteor', 5, 1.6, 70, 'Radar melihat pintu. Pusat meminta kami tidak menyebutnya pintu']],
      fase: [['Hitung mundur', 'hourglass', 'ingat', 4, 1, 'Mini-game urutan tombol'], ['Berlabuh', 'jet', 'tepat', 14, 0, 'Mini-game ketepatan'], ['Keadaan darurat', 'meteor', 'skenario', 'antariksa', 2, 'Dua keputusan tanpa waktu']],
      judul: [['Misi'], ['Kunang-Kunang', 'Garuda Kecil', 'Layang-Layang', 'Mutiara', 'Jendela Timur', 'Pulang']],
      roh: ['Bermeditasi tanpa berat', 'yin', 2, 'Di sini qi tidak tahu mana atas dan mana bawah. Ia mengalir ke segala arah, dan aku tertawa pelan.']
    }
  },
  // situasi untuk mesin karier dan tugas harian
  skenario: {
    musik: [
      ['Gitar putus senar di tengah lagu.', ['Lanjutkan tanpa gitar, dan ajak penonton bernyanyi', 'Berhenti sebentar dan menggantinya', 'Melempar gitarnya']],
      ['Penonton depan sibuk dengan ponselnya.', ['Turun dan bernyanyi di sampingnya sambil tersenyum', 'Menutup mata dan terus bernyanyi', 'Menegurnya lewat mikrofon']],
      ['Lampu padam total.', ['Bernyanyi tanpa pengeras, pelan-pelan', 'Menunggu sambil bercanda', 'Turun panggung']],
      ['Produser minta lirikku diganti supaya lebih laku.', ['Tawarkan dua versi, dan jelaskan alasannya', 'Ganti semuanya', 'Keluar dari studio']]
    ],
    aktor: [
      ['Lawan mainku lupa dialognya.', ['Lempar kalimat pancingan yang masih sesuai peran', 'Menunggu dia ingat', 'Tertawa dan minta ulang']],
      ['Adegan menangis, dan air mataku tidak keluar.', ['Ingat aroma rumah lama, lalu diam sebentar', 'Memakai obat tetes', 'Menutup wajah saja']],
      ['Sutradara meminta pengambilan ke-31.', ['Tanya apa yang ingin dia lihat, lalu coba cara baru', 'Mengulang persis yang tadi', 'Mengeluh keras-keras']],
      ['Peranku jahat, dan aku tidak menyukainya.', ['Cari satu alasan yang membuatnya manusiawi', 'Mainkan sejahat mungkin', 'Buat dia lucu']]
    ],
    atlet: [
      ['Skor tertinggal, waktu tinggal sedikit.', ['Kembali ke pola yang paling kami kuasai', 'Mempercepat tempo', 'Menyerang sendirian']],
      ['Wasit membuat keputusan yang keliru.', ['Biarkan kapten bicara, dan siapkan bola berikutnya', 'Menggeleng', 'Berteriak pada wasit']],
      ['Lawan terus memancing emosiku.', ['Senyum, dan mainkan ritmeku sendiri', 'Menghindarinya', 'Membalas dengan kasar']],
      ['Lutut terasa aneh saat pemanasan.', ['Bilang pada pelatih dan tim medis', 'Memakai pelindung saja', 'Diam dan tetap bermain']]
    ],
    model: [
      ['Resleting busana macet tiga puluh detik sebelum tampil.', ['Pakai peniti dan jadikan bagian dari gaya', 'Bertukar urutan dengan model lain', 'Panik dan memanggil semua orang']],
      ['Fotografer meminta pose yang membuatku tidak nyaman.', ['Tolak dengan jelas, dan usulkan pose lain', 'Panggil manajer', 'Diam dan melakukannya']],
      ['Hak sepatu patah di tengah panggung.', ['Lepas keduanya dan lanjut berjalan tanpa alas kaki', 'Berjalan pincang sampai selesai', 'Berhenti dan kembali']],
      ['Seseorang menyuruhku berhenti makan demi satu acara.', ['Tolak. Tubuh sehat adalah syarat kerjaku', 'Bilang akan memikirkannya', 'Menurutinya']]
    ],
    tentara: [
      ['Sungai naik lebih cepat dari perkiraan.', ['Pindahkan warga lebih dulu, barang belakangan', 'Menunggu perahu tambahan', 'Menyeberang sendirian']],
      ['Seorang anggota regu ketakutan dan membeku.', ['Pegang bahunya, dan beri satu tugas kecil', 'Menggantikannya', 'Membentaknya']],
      ['Peta tidak cocok dengan medan di depan kami.', ['Tanya warga setempat dan perbarui rencana', 'Ikuti peta', 'Memilih arah dengan firasat']],
      ['Bekal tinggal untuk dua hari.', ['Bagi rata, termasuk untuk warga', 'Menghemat untuk regu', 'Menyimpan bagianku']]
    ],
    agen: [
      ['"Bukankah kita pernah bertemu?" tanya seorang tamu.', ['Tertawa, dan sebut acara yang memang ada di berkas penyamaran', 'Bilang wajahku pasaran', 'Pergi ke toilet dengan cepat']],
      ['Informanku datang terlambat dan berkeringat.', ['Batalkan pertemuan, dan pakai tempat cadangan', 'Tetap bicara sebentar', 'Memarahinya di tempat']],
      ['Pintu keluar dijaga orang baru.', ['Lewat dapur sambil membawa nampan', 'Menunggu pergantian jaga', 'Berlari']],
      ['Sandi hari ini ternyata sudah diganti.', ['Balas dengan sandi darurat, lalu mundur perlahan', 'Menebak', 'Bertanya sandinya apa']]
    ],
    antariksa: [
      ['Alarm oksigen menyala. Layar lain normal.', ['Periksa sensor cadangan sambil memakai masker', 'Mematikan alarm lalu memeriksa', 'Mengabaikannya karena layar lain normal']],
      ['Sampah antariksa mendekat dalam tujuh menit.', ['Geser orbit sesuai prosedur dan kabari pusat', 'Menunggu perintah', 'Melihatnya dari jendela']],
      ['Rekan satu awak rindu rumah dan berhenti bicara.', ['Ajak dia memasak makanan bumi berdua', 'Memberinya ruang', 'Melaporkannya ke pusat saja']],
      ['Hubungan radio putus di sisi jauh bulan.', ['Jalankan rencana mandiri langkah demi langkah', 'Mencoba memanggil terus', 'Mengubah jalur pulang']]
    ]
  },

  /* ---------- halaman khas tiap profesi ---------- */
  lagu: { tema: { patah: ['Patah hati', 9], hujan: ['Hujan', 6], rumah: ['Pulang ke rumah', 7], kota: ['Kota yang sibuk', 4], cinta: ['Jatuh cinta', 8], alam: ['Laut dan gunung', 5] }, aliran: { pop: 'Pop', dangdut: 'Dangdut', keroncong: 'Keroncong', rok: 'Rock', sunyi: 'Akustik', elektro: 'Elektronik' }, saingan: ['Nada Kelana', 'Trio Kabel Putus', 'Senja Berkarat', 'Mbak Tiga Oktaf', 'Orkes Kapal Miring', 'DJ Pasar Malam', 'Kopi Tanpa Kata', 'Anak Lantai Dua', 'Gerimis Elektrik'] },
  festival: [['Festival Film Kota Tua', 25, 45, .15], ['Festival Tiga Lautan', 45, 60, .4], ['Malam Piala Layar Khatulistiwa', 65, 72, .9]], // nama, reputasi minimal, nilai film minimal, hadiah x gaji
  cabang: { bulu: ['Bulu tangkis', 'bola'], sepak: ['Sepak bola', 'bola'], silat: ['Pencak silat', 'fist'], renang: ['Renang', 'eAir'], basket: ['Bola basket', 'bola'], panah: ['Panahan', 'tombak'] }, gaya: { serang: ['Menyerang', 'cepat'], cepat: ['Bermain cepat', 'tahan'], tahan: ['Bertahan rapat', 'serang'] }, // tiap gaya mengalahkan gaya kedua
  lawan: ['Banteng Utara', 'Elang Pelabuhan', 'Macan Kapur', 'Hiu Teluk', 'Garda Bukit', 'Kijang Kota'],
  merek: [['Batik Rembulan', 'tradisi'], ['Sepatu Lompat', 'jalan'], ['Kain Kabut', 'anggun'], ['Laboratorium Baja', 'masa'], ['Teh Pagi Hari', 'anggun'], ['Jaket Hujan Kota', 'jalan'], ['Tenun Tujuh Pulau', 'tradisi'], ['Kacamata Orbit', 'masa']], gayaModel: { anggun: 'Anggun', jalan: 'Jalanan', tradisi: 'Tradisi baru', masa: 'Masa depan' },
  regu: { nama: ['Kopral', 'Sersan muda', 'Prajurit', 'Prajurit muda'], bidang: ['Medis', 'Perintis jalan', 'Komunikasi', 'Juru masak merangkap semuanya'] },
  samaran: [['Penjual bunga', 'herb', 60], ['Turis tersesat', 'plane', 45], ['Guru musik', 'music', 70], ['Tukang servis pendingin', 'palu', 75], ['Kritikus makanan', 'cauldron', 55], ['Pemain catur taman', 'dice', 65]],
  program: [['Pusat latihan', 0, 0], ['Orbit bumi', 30, 1], ['Stasiun Melati', 50, 3], ['Bulan', 70, 6], ['Planet merah', 88, 10]] // tahap, rata-rata keahlian, misi selesai
};
