/* Data fitur HUBUNGAN & KELUARGA. Harga dikali indeks harga ekonomi di logika. */
window.DATA = window.DATA || {};
DATA.hubungan = {
  // tempat kencan: id, nama, biaya, sifat yang suka, hobi yang cocok, ikon, cerita
  kencan: [
    ['taman', 'Piknik di taman', 1e5, ['Pendiam', 'Bijak', 'Pelit', 'Penyayang'], ['Bersepeda', 'Menulis puisi', 'Fotografi', 'Berkebun'], 'herb', 'Kami duduk di tikar, berbagi roti, dan menebak bentuk awan.'],
    ['kaki5', 'Wisata kuliner kaki lima', 2e5, ['Humoris', 'Ceria', 'Pelit'], ['Memasak', 'Main bola'], 'cauldron', 'Kami mencoba lima warung dan menertawakan perut kami sendiri.'],
    ['buku', 'Toko buku dan kafe', 3e5, ['Bijak', 'Pendiam', 'Ambisius'], ['Membaca komik', 'Catur', 'Menulis puisi', 'Menggambar'], 'book', 'Kami saling memilihkan satu buku, lalu membacanya di meja yang sama.'],
    ['main', 'Arena permainan', 4e5, ['Ceria', 'Humoris', 'Pemarah'], ['Main game', 'Basket', 'Badminton', 'Koleksi kartu'], 'dice', 'Aku kalah tiga kali. Dia tidak berhenti menyombongkannya sampai rumah.'],
    ['konser', 'Konser musik', 15e5, ['Ceria', 'Ambisius', 'Pemarah'], ['Main gitar', 'Bernyanyi', 'Menari'], 'music', 'Kami menyanyi sampai serak dan pulang dengan telinga berdenging.'],
    ['gunung', 'Mendaki melihat matahari terbit', 8e5, ['Ambisius', 'Bijak', 'Penyayang'], ['Mendaki gunung', 'Fotografi', 'Memancing'], 'mount', 'Kami menggigil di puncak, lalu diam bersama saat matahari muncul.'],
    ['resto', 'Makan malam istimewa', 3e6, ['Penyayang', 'Ambisius'], ['Nonton film', 'Memasak'], 'cauldron', 'Lilin, musik pelan, dan obrolan yang tidak ingin kuakhiri.']
  ],
  tahap: ['Pacaran', 'Hubungan serius', 'Bertunangan', 'Menikah'],
  // obrolan: [ucapan, [terbaik, lumayan, buruk]]
  obrolan: {
    visi: [
      ['"Lima tahun lagi kamu ingin kita ada di mana?"', ['Ceritakan rencanaku lalu tanya impiannya', 'Bilang kita lihat saja nanti', 'Bilang itu terserah aku']],
      ['"Bagaimana kalau aku dapat kerja di kota lain?"', ['Bahas pilihan yang adil untuk berdua', 'Dukung, tapi akui aku khawatir', 'Larang dia pergi']],
      ['"Kamu ingin punya anak?"', ['Jujur, lalu dengarkan pendapatnya', 'Ikut saja maunya dia', 'Alihkan pembicaraan']],
      ['"Uang kita nanti diatur bagaimana?"', ['Usulkan rekening bersama dan uang pribadi', 'Masing-masing saja', 'Semua harus lewat aku']]],
    percaya: [
      ['"Kamu pernah menyembunyikan sesuatu dariku?"', ['Ceritakan dengan jujur', 'Bilang tidak ada yang penting', 'Balik menuduh dia']],
      ['Dia bercerita tentang masa lalunya yang berat.', ['Dengarkan sampai selesai tanpa menghakimi', 'Beri nasihat', 'Bandingkan dengan masalahku']],
      ['Dia terlihat murung sejak pagi.', ['Tanya pelan dan temani', 'Beri ruang sendiri', 'Suruh dia ceria']],
      ['Teman lamanya mengirim pesan. Dia menunjukkannya padaku.', ['Berterima kasih karena terbuka', 'Mengangguk saja', 'Minta dia menghapus nomor itu']]]
  },
  konflik: [
    ['Dia merasa aku terlalu sibuk.', ['Minta maaf dan sepakati waktu khusus berdua', 'Janji akan berubah', 'Bilang dia terlalu menuntut']],
    ['Kami berbeda pendapat soal pengeluaran.', ['Duduk bersama dan buat anggaran', 'Mengalah kali ini', 'Belanja diam-diam']],
    ['Dia tersinggung karena candaanku.', ['Akui salah dan tanya batasannya', 'Bilang aku tidak bermaksud', 'Bilang dia terlalu sensitif']],
    ['Pekerjaan rumah menumpuk dan kami saling menyalahkan.', ['Bagi tugas yang adil', 'Kerjakan sendiri malam ini', 'Tunggu dia yang mulai']]
  ],
  lamaran: [['rumah', 'Sederhana di rumah', 5e5, 0, 'Dengan suara gemetar aku berlutut di ruang tamu.'], ['tempat', 'Di tempat kencan pertama', 5e6, 5, 'Aku membawanya kembali ke tempat semuanya dimulai.'], ['mewah', 'Kejutan mewah', 60e6, 9, 'Musik mengalun, lampu menyala, dan semua orang menoleh.']],
  nikah: [['kua', 'Akad sederhana', 8e6, 8, 30, 'Sederhana, khidmat, dan penuh air mata bahagia.'], ['gedung', 'Resepsi gedung', 9e7, 13, 300, 'Antrean salaman mengular sampai ke parkiran.'], ['pantai', 'Pernikahan tepi pantai', 2.5e8, 17, 120, 'Kaki kami berpasir, dan matahari terbenam tepat saat janji diucapkan.'], ['istana', 'Pesta di istana', 3e9, 22, 1000, 'Seluruh kota membicarakan pernikahan kami.']],
  tugas: [['Aku lebih banyak', -2, 6], ['Dibagi rata', 0, 3], ['Dia lebih banyak', 2, -7]],
  // aktivitas anak: id, nama, umur min, umur maks, biaya, efek, ikon, cerita
  asuh: [
    ['timang', 'Menimang dan bernyanyi', 0, 3, 0, { hap: 5, rel: 5 }, 'music', '{n} tertidur di pelukanku. Aku tidak berani bergerak satu jam.'],
    ['dongeng', 'Bacakan dongeng', 1, 9, 0, { cer: 4, rel: 4 }, 'book', '"Lagi! Lagi!" kata {n} setelah cerita kelima.'],
    ['imun', 'Imunisasi dan cek kesehatan', 0, 6, 5e5, { man: 2, hap: 2 }, 'cross', '{n} menangis sebentar, lalu bangga memamerkan plesternya.'],
    ['main', 'Main di luar', 3, 12, 0, { hap: 6, man: 2, rel: 4 }, 'bola', 'Kami pulang penuh lumpur. {n} tertawa sepanjang jalan.'],
    ['pr', 'Bantu mengerjakan PR', 6, 15, 0, { cer: 3, rel: 2 }, 'scroll', 'Soalnya ternyata tidak semudah yang kukira.'],
    ['tugasr', 'Ajari tugas rumah', 5, 17, 0, { man: 6, hap: -2 }, 'house', '{n} mengeluh, tapi piringnya bersih semua.'],
    ['kebun', 'Jalan-jalan ke tempat pilihannya', 4, 17, 1e6, { hap: 8, rel: 6 }, 'plane', '{n} memilih rutenya sendiri. Kami tersesat dan itu bagian terbaiknya.'],
    ['bicara', 'Ngobrol soal masalahnya', 11, 25, 0, { rel: 5, hap: 4 }, 'phone', 'Awalnya hanya "biasa aja". Setelah setengah jam, semuanya keluar.'],
    ['batas', 'Buat aturan bersama', 8, 17, 0, { man: 5, cer: 2 }, 'gate', 'Kami menulis aturan di kertas dan sama-sama menandatanganinya.']
  ],
  remaja: [
    ['"Nilaiku jelek. Jangan marah."', ['Tanya bagian mana yang sulit dan cari cara bersama', 'Bilang tidak apa-apa', 'Bandingkan dengan anak tetangga']],
    ['"Semua temanku boleh pulang malam."', ['Sepakati jam pulang dan alasannya', 'Boleh sekali ini saja', 'Tidak boleh, titik']],
    ['"Ada yang menggangguku di sekolah."', ['Dengarkan lalu temui gurunya bersama', 'Ajari cara menghadapinya', 'Bilang jangan cengeng']],
    ['"Aku tidak mau ikut cita-citamu."', ['Tanya apa impiannya sendiri', 'Minta dia memikirkannya lagi', 'Bilang dia akan menyesal']],
    ['"Aku memecahkan vas kesayangan Ibu."', ['Hargai kejujurannya dan perbaiki bersama', 'Suruh dia minta maaf', 'Hukum sebulan']]
  ],
  minat: { ilmu: ['Ilmu pengetahuan', 'book', ['Guru', 'Programmer', 'Dokter']], seni: ['Seni', 'music', ['Desainer', 'Fotografer', 'Seniman terkenal']], olah: ['Olahraga', 'gym', ['Pelatih olahraga', 'Atlet', 'Atlet nasional']], usaha: ['Berdagang', 'money', ['Pedagang', 'Pegawai bank', 'Pengusaha']], alam: ['Alam & hewan', 'herb', ['Petani', 'Dokter hewan', 'Peneliti alam']] },
  biaya: [['Hemat', 5e6, { hap: -3, man: 3 }], ['Cukup', 1e7, { cer: 1 }], ['Lengkap', 25e6, { cer: 2, hap: 3, man: -2 }]],
  acara: [['makan', 'Makan bersama di rumah', 1.5e6, 4, 'cauldron', 'Meja penuh, suara lebih penuh lagi.'], ['mudik', 'Mudik bersama', 8e6, 7, 'car', 'Dua belas jam di jalan, semua terbayar begitu sampai.'], ['reuni', 'Reuni keluarga besar', 3e7, 10, 'teman', 'Tiga generasi berfoto dalam satu bingkai. Butuh dua puluh kali jepret.']],
  kirim: [['Tidak kirim', 0, 0], ['Rp 6 jt per tahun', 6e6, 3], ['Rp 24 jt per tahun', 24e6, 6]],
  nongkrong: [['warung', 'Warung kopi', 2e5, 3], ['futsal', 'Olahraga bareng', 4e5, 4], ['vila', 'Menginap di vila', 5e6, 7]],
  janji: [['ultah', 'Datang ke ulang tahunnya', 5e5], ['temani', 'Menemani saat dia butuh', 0], ['trip', 'Jalan-jalan berdua', 3e6]],
  kesan: [[8, 'selalu bisa diandalkan'], [3, 'orang baik'], [-2, 'biasa saja'], [-7, 'sering mengecewakan'], [-99, 'orang yang menyakitinya']]
};
