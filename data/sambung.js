/* ============================================================
   ORANG TUA, MERTUA, DAN KELUARGA TIRI: watak, oleh-oleh, situasi, dan peluang. Dipakai fitur/sambung.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.sambung = {
  // watak mertua: nama, cara membuktikan diri, oleh-oleh kesukaan, sapaan pertama, bantuan yang bisa dia beri
  gaya: {
    adat: ['Penjaga adat', 'tata', ['batik', 'kue'], '"Salammu sudah benar, tapi dudukmu terlalu dekat pintu."', 'Restu leluhur: karma dan kemesraan naik'],
    dagang: ['Juragan pasar', 'hitung', ['kopi', 'buah'], '"Kamu beli ini berapa? Kemahalan. Lain kali ajak saya."', 'Modal uang'],
    dapur: ['Juru masak kampung', 'bumbu', ['buah', 'kue'], '"Makan dulu. Bicaranya nanti. Kurus begitu."', 'Resep turun-temurun: sehat dan bahagia naik'],
    guru: ['Pensiunan guru', 'tanya', ['buku', 'kopi'], '"Coba sebutkan tiga alasan kamu pantas untuk anak saya."', 'Pelajaran: cerdas naik'],
    burung: ['Pencinta burung', 'siul', ['burung', 'kopi'], '"Ssst. Jangan keras-keras. Si Jalak sedang mau bunyi."', 'Sore yang tenang: bahagia dan sehat naik'],
    tapa: ['Pertapa tua', 'jurus', ['teh', 'buku'], '"Napasmu dangkal. Anak saya pilih kamu, jadi pasti ada yang belum saya lihat."', 'Ajaran napas: qi dan herba']
  },
  // cara membuktikan diri: nama, keterangan
  uji: { tata: ['Jaga tata krama di rumahnya', 'Dua situasi unggah-ungguh'], hitung: ['Bantu menjaga lapaknya', 'Tiga soal hitungan'], bumbu: ['Bantu memasak rendang', 'Ingat urutan bumbu'], tanya: ['Jawab ujiannya', 'Tiga soal pengetahuan umum'], siul: ['Latih burungnya bersiul', 'Mini-game ketepatan'], jurus: ['Adu jurus di halaman', 'Pertarungan persahabatan, tidak melukai'] },
  // oleh-oleh: id, nama, ikon, harga
  oleh: [['kue', 'Kue lapis legit', 'kue', 35e4], ['buah', 'Keranjang buah', 'herb', 2e5], ['kopi', 'Kopi gunung', 'cauldron', 25e4], ['buku', 'Buku tua', 'book', 3e5], ['batik', 'Kain batik tulis', 'jubah', 12e5], ['burung', 'Sangkar burung ukir', 'bird', 9e5], ['teh', 'Teh daun roh', 'lotus', 0]],
  tehHerba: 5, sowan: 2, peduli: 3, tiri: 2,
  tata: [
    ['Mertua mempersilakan makan duluan.', ['Tunggu yang tua mengambil, lalu makan bersama', 'Ambil sedikit sebagai tanda hormat', 'Langsung ambil potongan terbesar']],
    ['Tamu lain datang dan kursi habis.', ['Berdiri dan persilakan tamu duduk', 'Geser supaya cukup berdua', 'Pura-pura membaca ponsel']],
    ['Ada pecahan piring di dapur.', ['Bereskan sambil bilang tidak apa-apa', 'Panggil orang rumah', 'Diam saja']],
    ['Mertua bercerita hal yang sama untuk ketiga kalinya.', ['Dengarkan dan tanyakan bagian yang belum pernah kutanya', 'Tersenyum dan mengangguk', 'Bilang aku sudah hafal']],
    ['Waktunya pamit pulang.', ['Cium tangan, pamit satu per satu, dan janji kembali', 'Pamit dari pintu', 'Kirim pesan setelah sampai rumah']]
  ],
  // gesekan dengan mertua: [situasi, [terbaik, lumayan, buruk]]
  gesekan: [
    ['Mertua menata ulang dapur kami tanpa bilang.', ['Berterima kasih, lalu tunjukkan letak yang kami biasa pakai', 'Kembalikan diam-diam', 'Marah di depan semua orang']],
    ['"Kapan naik jabatan? Anak tetangga sudah punya dua mobil."', ['Jawab dengan tenang soal rencana kami sendiri', 'Tertawa dan ganti topik', 'Balas menyinggung tetangga itu']],
    ['Mertua ingin cucunya dirawat dengan cara lama.', ['Dengarkan alasannya, lalu cari jalan tengah bersama', 'Iyakan, lalu lakukan dengan caraku', 'Larang dia ikut campur']],
    ['Mertua meminjam uang dan lupa mengembalikan.', ['Bicarakan berdua dengan pasangan dulu, lalu tanya baik-baik', 'Anggap saja hadiah', 'Tagih di grup keluarga']],
    ['Pasanganku terjepit di antara aku dan orang tuanya.', ['Temui mertua sendiri supaya dia tidak harus memilih', 'Diam sampai reda', 'Suruh dia memilih']],
    ['Masakanku dibilang kurang garam di depan tamu.', ['Minta diajari resepnya setelah tamu pulang', 'Tambahkan garam', 'Berhenti memasak untuk mereka']]
  ],
  // orang tuaku: curhat Ayah atau Ibu
  curhat: [
    ['"Uang belanja selalu jadi bahan ribut."', ['Usulkan mereka menulis pengeluaran bersama', 'Bilang semua keluarga begitu', 'Bilang yang satu memang boros']],
    ['"Dia sudah lama tidak bertanya aku lelah atau tidak."', ['Dengarkan sampai selesai, lalu ajak bicara bertiga', 'Pijat bahunya sebentar', 'Suruh dia sabar saja']],
    ['"Kami diam-diaman sejak kemarin."', ['Buat alasan supaya mereka duduk di meja yang sama', 'Sampaikan pesan mereka bolak-balik', 'Ikut diam']],
    ['"Dulu kami suka jalan sore. Sekarang tidak pernah."', ['Tawarkan menjaga rumah supaya mereka bisa jalan', 'Tanya cerita jalan sore itu', 'Kembali bermain']],
    ['"Kadang aku lupa kenapa kami menikah."', ['Buka album foto lama bersama mereka', 'Peluk dia', 'Bilang jangan bicara begitu']]
  ],
  // orang tua tiri
  ayahIbuTiri: [
    ['Dia memasak makanan kesukaanku, tapi rasanya aneh.', ['Habiskan, lalu ajak masak bersama lain kali', 'Makan setengah dan bilang terima kasih', 'Bilang masakan orang tuaku lebih enak']],
    ['Dia mengetuk kamarku dan berdiri canggung.', ['Persilakan masuk dan tanya harinya', 'Jawab dari balik pintu', 'Pura-pura tidur']],
    ['Foto keluarga lama masih tergantung. Dia menatapnya lama.', ['Ceritakan foto itu, lalu usulkan foto baru di sebelahnya', 'Bilang foto itu boleh tetap di sana', 'Suruh dia jangan menyentuhnya']],
    ['Dia salah menyebut hari ulang tahunku.', ['Tertawa dan beri tahu tanggal yang benar', 'Diam dan memaafkannya', 'Sindir di depan semua orang']],
    ['Dia bertanya aku ingin memanggilnya apa.', ['Bilang aku butuh waktu, dan menghargai pertanyaannya', 'Terserah saja', 'Tidak usah dipanggil']]
  ],
  // saudara tiri
  saudara: [
    ['Dia memakai barangku tanpa izin.', ['Bilang boleh pinjam asal minta dulu', 'Ambil lagi tanpa bicara', 'Ambil barangnya sebagai balasan']],
    ['Teman-temannya mengejekku "bukan saudara asli".', ['Jawab bahwa rumah kami satu, itu cukup', 'Tidak menggubris', 'Menyalahkan dia']],
    ['Dia menangis diam-diam di tangga.', ['Duduk di sebelahnya tanpa memaksa bercerita', 'Beri tisu dan pergi', 'Melapor ke orang tua']],
    ['Nilainya lebih bagus dan semua orang membandingkan.', ['Ucapkan selamat dan minta diajari', 'Diam di kamar', 'Bilang dia menyontek']],
    ['Kami berebut kamar yang ada jendelanya.', ['Usulkan bergantian tiap bulan', 'Undi dengan koin', 'Kunci pintunya duluan']]
  ],
  kerja: ['Guru', 'Pedagang', 'Penjahit', 'Sopir travel', 'Pegawai kantor pos', 'Tukang kayu', 'Perawat', 'Pemilik warung', 'Petani kopi', 'Penyiar radio'],
  // hubungan orang tua: rapuh = bagian keluarga yang rawan sejak awal, batas = angka perceraian
  rumah: { rapuh: .22, kuat: [68, 86], lemah: [14, 30], batas: 10, goyah: 9, tarik: .16, umur: 72 },
  nikahLagi: { cerai: 10, wafat: 6, dukung: 12, tunggu: -8, maks: 40, umur: 74, kali: 2 },
  gesek: { dasar: 10, renggang: 14, serumah: 16 }, biayaSerumah: 6e6, bantu: 10,
  mudik: [['aku', 'Pulang ke rumah orang tuaku', 'house', 3e6], ['mertua', 'Pulang ke rumah mertua', 'car', 3e6], ['semua', 'Undang semua ke rumah kami', 'cauldron', 12e6]]
};
