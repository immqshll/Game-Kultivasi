/* Data fitur MEDIA SOSIAL. Nama aplikasi dan semua merek fiktif. {n} = nama, {k} = pekerjaan. */
window.DATA = window.DATA || {};
DATA.sosmed = {
  app: 'Kabarin',
  // id, nama, ikon, cocok dengan topik, keterangan
  jenis: [
    ['foto', 'Foto', 'star', ['rumah', 'gaya', 'kuliner', 'koleksi'], 'Cocok untuk hal yang enak dilihat'],
    ['tulis', 'Tulisan', 'scroll', ['opini', 'karier', 'amal'], 'Cocok untuk cerita dan pendapat'],
    ['video', 'Video', 'phone', ['hobi', 'kultivasi', 'kuliner'], 'Cocok untuk hal yang bergerak'],
    ['live', 'Siaran langsung', 'music', ['harian', 'usaha', 'amal'], 'Penonton setia paling suka ini']
  ],
  // id, nama, ikon, bahan postingan berasal dari
  topik: [
    ['harian', 'Keseharian', 'heart', 'kebahagiaanku'], ['hobi', 'Hobi', 'dice', 'keahlian hobiku'], ['karier', 'Karier & sekolah', 'book', 'kinerja kerjaku'],
    ['kuliner', 'Kuliner', 'cauldron', 'dapur di rumahku'], ['rumah', 'Rumah', 'house', 'kenyamanan rumahku'], ['gaya', 'Penampilan', 'crown', 'rupa dan pakaianku'],
    ['koleksi', 'Koleksi', 'ring', 'koleksi lelangku'], ['usaha', 'Usahaku', 'money', 'reputasi usahaku'], ['kultivasi', 'Kultivasi', 'yin', 'ranah kultivasiku'],
    ['opini', 'Opini', 'bolt', 'kecerdasanku'], ['amal', 'Kebaikan', 'herb', 'karmaku']
  ],
  gaya: [
    ['jujur', 'Apa adanya', 'Kepercayaan +2'], ['lucu', 'Lucu', 'Makin bahagia aku, makin lucu hasilnya'],
    ['rapi', 'Rapi & estetik', 'Hasil ikut keahlian foto'], ['panas', 'Kontroversial', 'Jangkauan ×1,6 tapi kepercayaan −4 dan suasana memanas']
  ],
  // teks: [topik][gaya]
  teks: {
    harian: ['Hari biasa, tapi aku bersyukur.', 'Niat bangun pagi. Bangunnya sih iya, siang.', 'Cahaya sore dan secangkir teh.', 'Orang yang bangun siang itu malas. Titik.'],
    hobi: ['Latihan lagi hari ini, masih banyak salahnya.', 'Hobiku mahal, hasilnya murah.', 'Satu jam yang paling tenang hari ini.', 'Hobimu itu cuma buang waktu, ini baru hobi.'],
    karier: ['Belajar hal baru dari kesalahan minggu ini.', 'Rapat yang harusnya cukup jadi satu pesan.', 'Meja rapi, pikiran rapi.', 'Kerja keras saja tidak cukup, kalian salah strategi.'],
    kuliner: ['Masakanku hari ini. Agak keasinan, tapi habis.', 'Resep ibu, rasa eksperimen.', 'Sarapan dengan plating sederhana.', 'Bubur diaduk itu kejahatan.'],
    rumah: ['Akhirnya sudut ini selesai kutata.', 'Kasurku lebih sering kutemui daripada teman.', 'Cahaya, kayu, dan tanaman.', 'Rumah minimalis itu cuma alasan tidak punya perabot.'],
    gaya: ['Pakai baju lama, ternyata masih suka.', 'Ganteng cantik itu relatif, dompet kosong itu mutlak.', 'Paduan warna minggu ini.', 'Kalau bajumu begitu, pantas saja.'],
    koleksi: ['Cerita di balik koleksi ini panjang.', 'Dompet menangis, lemari pajangan tersenyum.', 'Detailnya luar biasa dari dekat.', 'Kolektor pemula zaman sekarang asal beli.'],
    usaha: ['Di balik usaha ini ada tim yang hebat.', 'Bos juga ikut angkat galon.', 'Produk baru, foto baru.', 'Pesaing kami? Lucu juga mereka.'],
    kultivasi: ['Bermeditasi sejak subuh. Napas terasa ringan.', 'Terbang itu gampang, parkirnya susah.', 'Kabut gunung dan aliran qi.', 'Sekte besar cuma menang nama.'],
    opini: ['Aku mungkin salah, tapi begini pandanganku.', 'Teori hidupku setelah kurang tidur.', 'Tiga hal yang kupelajari, dirangkum rapi.', 'Semua orang salah soal ini.'],
    amal: ['Hari ini ikut membantu warga sekitar.', 'Niat bagi-bagi nasi, malah ikut makan.', 'Senyum mereka hari ini.', 'Kalian semua cuma bisa bicara, tidak ada yang membantu.']
  },
  // postingan orang lain menurut hobi, lalu umum
  hobi: {
    'Main bola': 'Menang 3-2! Lututku protes keras.', 'Membaca komik': 'Satu bab lagi, kataku tiga jam yang lalu.', 'Main game': 'Akhirnya tamat setelah 40 kali kalah.', 'Menggambar': 'Coretan malam ini. Jangan lihat tangannya.',
    'Bernyanyi': 'Rekaman kamar mandi, maaf gemanya.', 'Memasak': 'Rendang percobaan ketiga. Kali ini berhasil!', 'Fotografi': 'Menunggu dua jam demi satu foto ini.', 'Berkebun': 'Cabai pertamaku berbuah!',
    'Main gitar': 'Belajar lagu baru, tetangga sabar sekali.', 'Menari': 'Koreografi baru, napas lama.', 'Koleksi kartu': 'Dapat kartu langka! Aku teriak di toko.', 'Nonton film': 'Filmnya bagus, aku menangis sedikit. Banyak.',
    'Bersepeda': '40 km pagi ini. Pulangnya naik angkot.', 'Catur': 'Kalah dari anak umur sembilan tahun.', 'Memancing': 'Dapat satu ikan dan banyak kesabaran.', 'Menulis puisi': 'Hujan turun, dan aku lupa angkat jemuran.',
    'Basket': 'Tembakan terakhir masuk! Tidak ada yang merekam.', 'Badminton': 'Raket baru, kemampuan lama.', 'Merajut': 'Syal ini harusnya sweater.', 'Mendaki gunung': 'Capeknya hilang begitu lihat awan dari atas.'
  },
  umum: ['Ada yang punya rekomendasi tempat makan enak?', 'Kangen masa kecil.', 'Hari ini berat, tapi selesai juga.', 'Akhirnya libur!', 'Terima kasih untuk semua yang mendoakan.', 'Foto lama. Kok aku dulu begini?'],
  kerja: ['Lembur lagi. Demi masa depan, katanya.', 'Belajar banyak dari tempat kerja minggu ini.', 'Gajian! Lima menit kemudian: habis.'],
  // reaksi komentar menurut sifat: [hangat, bercanda, pedas]
  reaksi: { Ceria: [3, 4, -7], Pemarah: [2, -3, -12], Bijak: [4, 1, -5], Pendiam: [3, 0, -9], Humoris: [2, 5, -5], Ambisius: [4, 1, -9], Penyayang: [5, 2, -9], Pelit: [2, 2, -7] },
  komentar: {
    puji: ['Keren banget!', 'Selalu ditunggu postingannya.', 'Ini yang aku butuhkan hari ini.', 'Izin simpan ya!', 'Bangga kenal kamu.'],
    tanya: ['Caranya bagaimana, Kak?', 'Itu di mana?', 'Belajarnya dari mana?', 'Ada tips buat pemula?'],
    hujat: ['Biasa saja sih.', 'Cari perhatian ya?', 'Dulu bagus, sekarang membosankan.', 'Pencitraan.']
  },
  warganet: ['pecinta.kopi', 'anak_senja', 'kucing.oren', 'tukang.komen', 'ibu_kost', 'pejuang.diskon', 'bukan_bot', 'rakyat.jelata'],
  // DM: dari (kenal/asing), isi, [[jawaban, efek, hasil]]
  dm: [
    ['kenal', 'Lagi banyak pikiran nih. Kamu ada waktu ngobrol?', [['Dengarkan sampai malam', { rel: 7, hap: -1, karma: 1 }, 'Kami mengobrol sampai lewat tengah malam. Dia merasa lebih lega.'], ['Kirim kata semangat', { rel: 3 }, 'Dia membalas dengan emoji hati.'], ['Balas besok saja', { rel: -4 }, 'Besoknya dia sudah tidak ingin bercerita.']]],
    ['kenal', 'Bantu sebarkan usaha kecilku dong!', [['Bagikan dengan ulasan jujur', { rel: 6, per: 2 }, 'Pesanannya bertambah dan dia sangat berterima kasih.'], ['Minta bayaran', { rel: -5, uang: 5e5 }, 'Dia membayar, tapi nadanya jadi dingin.'], ['Tolak dengan sopan', { rel: -1 }, 'Dia mengerti.']]],
    ['kenal', 'Fotomu yang kemarin bagus. Ketemuan yuk!', [['Ayo, akhir pekan ini', { rel: 6, hap: 4, uang: -2e5 }, 'Kami makan dan tertawa sampai kafe tutup.'], ['Panggilan video saja', { rel: 3, hap: 1 }, 'Lumayan mengobati kangen.'], ['Lagi sibuk', { rel: -2 }, 'Dia bilang tidak apa-apa.']]],
    ['kenal', 'Aku lihat kamu ribut di kolom komentar. Kamu baik-baik saja?', [['Terima kasih, aku akan lebih tenang', { rel: 4, panas: -10 }, 'Nasihatnya membuatku berhenti membalas orang asing.'], ['Mereka yang mulai!', { rel: -1, panas: 4 }, 'Dia hanya menghela napas.'], ['Jangan ikut campur', { rel: -7 }, 'Percakapan berhenti di situ.']]],
    ['asing', 'SELAMAT! Akun Anda menang mobil. Kirim biaya administrasi Rp 2 juta.', [['Laporkan akun itu', { per: 2, karma: 1 }, 'Akunnya ditutup. Banyak orang terselamatkan.'], ['Abaikan', {}, 'Pesan kuhapus.'], ['Kirim uangnya', { uang: -2e6, hap: -6 }, 'Akunnya langsung hilang. Aku tertipu.']]],
    ['asing', 'Kak, aku pengikut lama. Kontenmu menemaniku waktu sakit.', [['Balas panjang dan tulus', { per: 4, hap: 4 }, 'Dia menangis membacanya, dan aku juga.'], ['Kirim emoji', { per: 1 }, 'Dia senang pesannya dibaca.'], ['Abaikan', { per: -2 }, 'Pesannya terkubur.']]],
    ['asing', 'Aku tahu rahasiamu. Bayar atau kusebarkan!', [['Simpan bukti dan lapor polisi', { per: 1, hap: -1 }, 'Pelakunya tertangkap. Ternyata dia tidak punya apa-apa.'], ['Blokir', { hap: -2 }, 'Tidak terjadi apa-apa setelah itu.'], ['Bayar', { uang: -5e6, hap: -6 }, 'Dia malah meminta lagi.']]],
    ['asing', 'Mau 10.000 pengikut instan? Murah!', [['Laporkan', { per: 2 }, 'Penjualnya diblokir.'], ['Tolak', {}, 'Aku memilih tumbuh pelan-pelan.'], ['Beli', { uang: -1e6, per: -15, fol: 1500 }, 'Pengikutku naik, tapi semuanya bot. Orang mulai curiga.']]]
  ],
  // sponsor: merek, topik, baik(1)/meragukan(0), pengali bayaran, keterangan
  sponsor: [
    ['Kopi Tetangga', 'harian', 1, 1, 'kopi botolan'], ['Dapur Lentera', 'kuliner', 1, 1.1, 'peralatan masak'], ['Rakjat', 'gaya', 1, 1.1, 'pakaian harian'], ['Voltra', 'hobi', 1, 1.2, 'gawai baru'],
    ['Griya Nyaman', 'rumah', 1, 1.1, 'perabot'], ['Kelas Pintar', 'karier', 1, 1, 'kursus daring'], ['Teh Seribu Kabut', 'kultivasi', 1, 1.3, 'teh herba roh'], ['Yayasan Uluran', 'amal', 1, .5, 'kampanye donasi'],
    ['Pil Langsing Kilat', 'gaya', 0, 2.6, 'suplemen tanpa izin'], ['Dana Sekejap', 'opini', 0, 3, 'pinjaman berbunga mencekik'], ['Jimat Kaya', 'kultivasi', 0, 2.4, 'jimat palsu']
  ],
  nego: [
    ['"Anggaran kami terbatas untuk kampanye ini."', ['Tunjukkan statistik akun dan hasil kerja sama lama', 'Minta sedikit tambahan', 'Ancam menjelekkan merek mereka']],
    ['"Kami mau kontennya tayang besok."', ['Tawarkan jadwal realistis dengan mutu terjaga', 'Sanggupi dengan biaya tambahan', 'Bilang terserah aku saja kapan']],
    ['"Bisa bilang produk ini yang terbaik di dunia?"', ['Usulkan ulasan jujur yang tetap menarik', 'Sebut bagus tanpa berlebihan', 'Bilang bisa asal dibayar dua kali lipat']]
  ],
  kelas: [
    ['Apa yang membuat orang berhenti menggulir?', ['Tiga detik pertama yang menarik', 'Musik yang keras', 'Judul yang menipu']],
    ['Postinganmu sepi. Langkah pertama?', ['Lihat statistik dan pelajari yang berhasil', 'Unggah ulang nanti malam', 'Marah ke pengikut']],
    ['Kapan sebaiknya ikut tren?', ['Saat cocok dengan ciri khas akunku', 'Setiap hari', 'Saat trennya sudah lewat']],
    ['Cahaya terbaik untuk memotret di luar?', ['Pagi atau menjelang sore', 'Mendung tebal', 'Tepat tengah hari']],
    ['Ada kritik yang masuk akal. Jawabannya?', ['Terima kasih, lalu perbaiki', 'Diam saja', 'Hapus dan blokir']]
  ],
  kreator: [['Pelawak dunia maya', 'harian', 25000], ['Pengulas makanan', 'kuliner', 60000], ['Pengamat serba tahu', 'opini', 120000]],
  gelar: [[0, 'Akun baru'], [1000, 'Mulai dikenal'], [1e4, 'Kreator kecil'], [1e5, 'Kreator besar'], [1e6, 'Bintang dunia maya'], [1e7, 'Legenda internet']]
};
