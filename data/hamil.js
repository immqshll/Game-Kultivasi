/* ============================================================
   RENCANA KELUARGA: peluang, persiapan, trimester, persalinan, dan nama bayi. Dipakai fitur/hamil.js.
   Angka di sini aturan permainan, bukan saran medis. Harga dikali indeks harga; di Alam Abadi dibayar batu roh.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.hamil = {
  umurMin: 20, maksAnak: 10, visi: 40, coba: 3, tabung: 2, aksi: 3,
  dasar: [[30, 40], [35, 34], [40, 24], [45, 12], [51, 4]],        // umur ibu di bawah angka pertama: peluang dasar
  dasarTabung: [[35, 45], [40, 36], [45, 24], [51, 14]], embrio2: 10,
  kembar: { alami: 3, ramuan: 8, satu: 3, dua: 35, tiga: .05 },     // persen; tiga = bagian dari kehamilan kembar yang menjadi kembar tiga
  biayaTabung: 95e6, batuTabung: 12,
  // persiapan: id, nama, ikon, biaya, tambahan peluang, keterangan, cerita, 1 = butuh kultivasi
  siap: [
    ['periksa', 'Periksa berdua', 'cross', 6e5, 6, 'Bidan memeriksa kami berdua', 'Kami duduk berdampingan seperti murid yang menunggu nilai. Hasilnya membuat kami saling menggenggam tangan.'],
    ['makan', 'Atur makanan dan tidur', 'herb', 4e5, 5, 'Sebulan tanpa begadang', 'Jam sepuluh malam lampu sudah mati. Sayur di piringku dua kali lebih banyak dari biasanya.'],
    ['libur', 'Pergi berdua ke tempat sepi', 'plane', 5e6, 6, 'Kemesraan ikut naik', 'Vila kecil di lereng, hujan sepanjang sore, dan tidak ada sinyal. Persis yang kami butuhkan.'],
    ['ramuan', 'Seduh Teratai Kembar', 'lotus', 0, 10, '15 herba · peluang kembar +8%', 'Dua kuncup mekar bersamaan di dalam teko. Kata kitab, itu pertanda baik.', 1]
  ],
  herba: 15,
  // kegiatan tiap trimester: id, nama, ikon, trimester mulai, biaya, efek, keterangan, [cerita kalau aku yang mengandung, kalau pasangan]
  kegiatan: [
    ['periksa', 'Periksa ke bidan', 'cross', 1, 6e5, { kuat: 11, siap: 4 }, 'Mulai trimester 2 terlihat jumlah bayinya', ['Detak kecil itu terdengar cepat sekali, seperti kuda berlari di kejauhan.', '{n} menatapku saat detak kecil itu terdengar. Tidak ada yang berani bicara duluan.']],
    ['makan', 'Masak makanan bergizi', 'cauldron', 1, 4e5, { gizi: 20 }, 'Gizi naik banyak', ['Sayur bening, ikan, tempe, dan buah. Untuk pertama kali aku menghabiskan semuanya.', 'Aku memasak sayur bening dan ikan. {n} minta tambah dua kali.']],
    ['jalan', 'Jalan pagi berdua', 'mount', 1, 0, { tenang: 8, kuat: 7 }, 'Kemesraan ikut naik', ['Kami berjalan pelan keliling kampung. Semua tetangga menyapa perutku, bukan aku.', 'Kami berjalan pelan keliling kampung. Semua tetangga menyapa perut {n}, bukan aku.']],
    ['istirahat', 'Kurangi pekerjaan', 'hourglass', 1, 0, { tenang: 17 }, 'Tenang naik banyak', ['Aku tidur siang tanpa rasa bersalah. Piring kotor bisa menunggu.', 'Aku mengambil alih semua pekerjaan rumah. {n} tertidur sebelum sempat protes.']],
    ['bicara', 'Ajak si kecil bicara', 'music', 1, 0, { tenang: 6, rel: 5 }, 'Bayi lahir lebih dekat denganku', ['Aku bercerita tentang hari ini, lalu bernyanyi pelan. Ada tendangan kecil sebagai jawabannya.', 'Aku menempelkan mulut ke perut {n} dan bercerita. Ada tendangan kecil sebagai jawabannya.']],
    ['empat', 'Syukuran empat bulanan', 'temple', 2, 4e6, { tenang: 11, siap: 6, kel: 3 }, 'Keluarga makin dekat', ['Tetangga datang membawa doa dan pulang membawa berkat. Rumah terasa hangat sampai malam.', 'Tetangga datang membawa doa dan pulang membawa berkat. {n} tersenyum sepanjang malam.']],
    ['kamar', 'Siapkan kamar bayi', 'house', 2, 5e6, { siap: 24 }, 'Kesiapan naik banyak', ['Aku mengecat dinding dua kali karena warna pertama terlalu mirip kantor.', 'Kami merakit tempat tidur bayi tiga jam. Tersisa dua sekrup, dan kami sepakat tidak membahasnya.']],
    ['kelas', 'Ikut kelas persalinan', 'book', 2, 1e6, { siap: 26, tenang: 6 }, 'Pilih sikap terbaik di dua situasi', ['', '']],
    ['mitoni', 'Tujuh bulanan', 'crown', 3, 7e6, { tenang: 15, siap: 8, kel: 4 }, 'Tradisi mitoni bersama keluarga', ['Air kembang tujuh rupa, tujuh kain, dan tujuh ibu yang menyiramku sambil berdoa. Air mataku ikut jatuh.', 'Air kembang tujuh rupa, tujuh kain, dan tujuh ibu yang menyiram {n} sambil berdoa. Aku berjualan rujak dibayar pecahan genting.']],
    ['cuti', 'Ajukan cuti melahirkan', 'scroll', 3, 0, { tenang: 11, siap: 10 }, 'Stres kerja turun, kinerja sedikit turun', ['Aku menyerahkan daftar pekerjaan setebal tiga halaman, lalu pulang tanpa menoleh.', 'Atasanku mengangguk. "Dampingi dia. Pekerjaan bisa menunggu, bayi tidak."']],
    ['qi', 'Alirkan qi hangat', 'yin', 1, 0, {}, 'Mini-game · bakat akar roh dan daya tahan bayi', ['', '']]
  ],
  // keluhan yang perlu perhatian, satu tiap trimester: [ucapan, [terbaik, lumayan, buruk]] untuk [aku yang mengandung, pasangan]
  keluhan: [
    [[['Bau bawang goreng membuatku mual sejak subuh.', ['Makan sedikit tapi sering, dan minta dapur diangin-anginkan', 'Minum teh hangat lalu berbaring', 'Paksa bekerja seperti biasa']], ['{n} mual setiap kali aku menumis bawang.', ['Masak yang tidak berbau dan siapkan camilan kering', 'Pesan makanan dari luar', 'Bilang itu cuma perasaan']]],
      [['Jam dua pagi aku ingin rujak mangga muda.', ['Bangunkan dia baik-baik dan cari bersama', 'Tunggu sampai pasar buka', 'Marah karena dia tidak menebak']], ['Jam dua pagi {n} ingin rujak mangga muda.', ['Ambil jaket dan cari warung yang masih buka', 'Janji besok pagi-pagi', 'Pura-pura tidur']]]],
    [[['Punggungku pegal dan aku gampang menangis.', ['Bilang apa yang kurasakan dan minta ditemani', 'Tidur lebih awal', 'Simpan sendiri']], ['{n} menangis karena sandalnya terbalik.', ['Balikkan sandalnya, lalu peluk tanpa bertanya', 'Tanya apakah dia lapar', 'Tertawa']]],
      [['Semua orang memberi nasihat yang saling bertentangan.', ['Tanya bidan dan pegang satu pegangan', 'Dengarkan lalu lupakan', 'Ikuti semuanya sekaligus']], ['Keluarga besar berdebat soal pantangan {n}.', ['Tengahi dengan sopan dan ajak {n} bertanya ke bidan', 'Diam dan biarkan reda', 'Ikut berdebat']]]],
    [[['Aku takut tidak bisa menjadi ibu yang baik.', ['Ceritakan ketakutanku dan susun rencana kecil bersama', 'Baca buku sampai larut', 'Bandingkan diriku dengan orang lain']], ['{n} takut tidak bisa menjadi ibu yang baik.', ['Dengarkan, lalu sebutkan hal kecil yang sudah dia lakukan dengan baik', 'Bilang semua akan baik-baik saja', 'Bilang itu berlebihan']]],
      [['Perutku mengencang di tengah malam.', ['Atur napas, hitung jaraknya, lalu telepon bidan', 'Berbaring miring dan tunggu', 'Panik dan menyalahkan diri']], ['Perut {n} mengencang di tengah malam.', ['Temani atur napas, hitung jaraknya, lalu telepon bidan', 'Siapkan tas ke rumah sakit', 'Panik keliling rumah']]]]
  ],
  kelas: [
    ['Pelatih bertanya apa yang dilakukan saat rasa sakit datang.', ['Bernapas pelan dan saling menatap', 'Mengalihkan perhatian dengan bercanda', 'Menahan napas']],
    ['Boneka latihan harus digendong.', ['Topang kepala dan lehernya', 'Gendong tegak seperti karung beras', 'Pegang di ujung kakinya']],
    ['Siapa yang bangun kalau bayi menangis malam-malam?', ['Buat giliran yang adil', 'Siapa yang dengar duluan', 'Pasti bukan aku']],
    ['Mertua ingin memberi madu ke bayi baru lahir.', ['Tolak dengan sopan dan jelaskan alasannya', 'Alihkan pembicaraan', 'Terima saja supaya tidak ribut']]
  ],
  susut: { gizi: 12, tenang: 10, kuat: 3, kembar: 4 }, // penurunan tiap pindah trimester; kembar = tambahan
  // tempat persalinan: id, nama, ikon, biaya, risiko dikali, keterangan, dunia
  tempat: [
    ['bidan', 'Rumah bidan', 'heart', 4e6, 1, 'Hangat dan dekat rumah · hanya untuk risiko sampai 25% dan bayi tunggal', 'fana'],
    ['rs', 'Rumah sakit', 'cross', 14e6, .6, 'Dokter dan bidan siaga', 'fana'],
    ['lengkap', 'Rumah sakit rujukan', 'house', 45e6, .3, 'Tim lengkap untuk risiko tinggi dan bayi kembar', 'fana'],
    ['kolam', 'Kolam Teratai Kehidupan', 'lotus', 14e6, .4, 'Air hangat berpendar menjaga ibu dan bayi', 'abadi'],
    ['qi', 'Di rumah dengan perisai qi', 'yin', 0, .5, 'Butuh Jiwa Baru Lahir · mini-game lebih sulit', '']
  ],
  rawat: 9e6, selapanan: 4e6,
  nama: {
    m: [['Banyu', 'air'], ['Damar', 'pelita'], ['Gilang', 'cemerlang'], ['Jati', 'sejati'], ['Langit', 'langit'], ['Lintang', 'bintang'], ['Panji', 'bendera'], ['Samudra', 'lautan'], ['Surya', 'matahari'], ['Wira', 'pemberani'], ['Satya', 'setia'], ['Guntur', 'petir'], ['Elang', 'elang'], ['Rimba', 'hutan']],
    f: [['Kirana', 'sinar'], ['Mentari', 'matahari'], ['Laras', 'selaras'], ['Sekar', 'bunga'], ['Wening', 'jernih'], ['Candra', 'bulan'], ['Embun', 'embun'], ['Gita', 'nyanyian'], ['Nirmala', 'tanpa cela'], ['Arum', 'harum'], ['Tirta', 'air suci'], ['Ratri', 'malam'], ['Puspa', 'kembang'], ['Padma', 'teratai']]
  }
};
