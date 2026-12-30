/* Data Pekerjaan. Logika ada di fitur/kerja.js.
   Setiap profesi punya kategori; setiap kategori punya 3 tugas khas.
   Mesin tugas: diagnosa, obat, triase, dapur, kode, kasus, konten, urut, order, skenario, kuis, tepat, ingat. */
window.DATA = window.DATA || {};
DATA.kerja = {
  kategori: {
    'Dokter': 'med', 'Tabib Ajaib': 'med', 'Perawat': 'rawat', 'Apoteker': 'apotek',
    'Koki': 'dapur', 'Pelayan Kafe': 'kafe', 'Programmer': 'it',
    'Polisi': 'aman', 'Satpam': 'aman', 'Tentara': 'aman', 'Pengawal Konglomerat': 'aman',
    'Influencer': 'kreator', 'Aktor / Aktris': 'aktor', 'Atlet Profesional': 'atlet',
    'Guru': 'guru', 'Pilot': 'pilot', 'Kasir Minimarket': 'kasir', 'Admin Kantor': 'admin', 'Akuntan': 'akuntan',
    'Manajer': 'manajer', 'CEO Perusahaan': 'manajer', 'Ketua Aliansi Kultivator': 'manajer', 'Arsitek': 'arsitek', 'Desainer': 'desain',
    'Pengacara': 'hukum', 'Hakim': 'hukum', 'Diplomat': 'diplomat', 'Penasihat Rahasia Negara': 'diplomat',
    'Jurnalis': 'jurnalis', 'Ilmuwan': 'ilmuwan', 'Petani': 'tani', 'Nelayan': 'nelayan', 'Ojek Online': 'ojek'
  },
  // kategori: [nama tempat kerja contoh, topik soal wawancara, [tugas: [id, nama, keterangan, mesin, param, stres, ikon]]]
  tugas: {
    med: [['Rumah Sakit', 'ipa'], [['periksa', 'Periksa pasien', 'Baca gejala, tentukan diagnosis dan obat', 'diagnosa', null, 6, 'cross'], ['ronde', 'Ronde pasien', 'Pilih pasien yang paling darurat', 'triase', null, 5, 'heart'], ['rekam', 'Tulis rekam medis', 'Soal IPA', 'kuis', 'ipa', 3, 'scroll']]],
    rawat: [['Rumah Sakit', 'ipa'], [['triase', 'Triase IGD', 'Tentukan pasien yang ditangani duluan', 'triase', null, 6, 'cross'], ['infus', 'Pasang infus', 'Mini-game ketepatan', 'tepat', 14, 4, 'pill'], ['edukasi', 'Edukasi pasien', 'Pilih cara menjelaskan yang tepat', 'skenario', 'rawat', 3, 'book']]],
    apotek: [['Apotek', 'ipa'], [['resep', 'Racik resep', 'Pilih obat sesuai diagnosis dokter', 'obat', null, 4, 'pill'], ['konsul', 'Konsultasi obat', 'Jawab pertanyaan pembeli', 'skenario', 'apotek', 3, 'phone'], ['stok', 'Stok opname', 'Hitung stok obat', 'kuis', 'stok', 3, 'chart']]],
    dapur: [['Restoran', 'umum'], [['masak', 'Masak pesanan', 'Pilih bahan sesuai resep', 'dapur', 'makan', 6, 'cauldron'], ['menu', 'Kreasi menu', 'Putuskan arah menu baru', 'skenario', 'dapur', 4, 'cauldron'], ['belanja', 'Hitung belanja bahan', 'Soal hitungan', 'kuis', 'belanja', 2, 'money']]],
    kafe: [['Kafe', 'umum'], [['racik', 'Racik minuman', 'Pilih bahan sesuai pesanan', 'dapur', 'minum', 4, 'cauldron'], ['layan', 'Layani pelanggan', 'Hadapi pelanggan dengan tepat', 'skenario', 'kafe', 4, 'heart'], ['ingat', 'Ingat pesanan meja', 'Mini-game ingat urutan', 'ingat', 3, 3, 'scroll']]],
    it: [['Perusahaan Teknologi', 'logika'], [['bug', 'Perbaiki bug', 'Temukan baris kode yang salah', 'kode', null, 6, 'phone'], ['fitur', 'Kerjakan fitur', 'Soal logika', 'kuis', 'logika', 5, 'chart'], ['rapat', 'Rapat teknis', 'Ambil keputusan teknis', 'skenario', 'it', 3, 'chart']]],
    aman: [['Markas', 'umum'], [['kasus', 'Selidiki kasus', 'Kumpulkan bukti, tunjuk pelakunya', 'kasus', null, 7, 'mask'], ['patroli', 'Patroli', 'Mini-game refleks', 'tepat', 16, 4, 'fist'], ['situasi', 'Tangani situasi', 'Ambil tindakan yang tepat', 'skenario', 'aman', 5, 'bars']]],
    kreator: [['Agensi Kreator', 'umum'], [['video', 'Buat video', 'Pilih konten, rekam, edit, lihat statistik', 'konten', null, 5, 'phone'], ['komen', 'Balas komentar', 'Kelola komunitas', 'skenario', 'kreator', 3, 'heart'], ['live', 'Live streaming', 'Mini-game ketepatan', 'tepat', 18, 4, 'music']]],
    aktor: [['Rumah Produksi', 'bhs'], [['casting', 'Casting peran', 'Pilih cara membawakan peran', 'skenario', 'aktor', 4, 'mask'], ['naskah', 'Hafalkan naskah', 'Mini-game ingat urutan', 'ingat', 3, 4, 'scroll'], ['syuting', 'Syuting adegan', 'Mini-game ketepatan', 'tepat', 16, 5, 'foto']]],
    atlet: [['Klub Olahraga', 'umum'], [['latih', 'Latihan teknik', 'Mini-game ketepatan', 'tepat', 18, 5, 'gym'], ['tanding', 'Pertandingan', 'Mini-game sulit', 'tepat', 11, 7, 'crown'], ['strategi', 'Strategi tim', 'Pilih strategi', 'skenario', 'atlet', 3, 'scroll']]],
    guru: [['Sekolah', 'bhs'], [['ajar', 'Mengajar kelas', 'Pilih metode mengajar', 'skenario', 'guru', 5, 'book'], ['koreksi', 'Koreksi ujian', 'Nilai jawaban murid', 'kuis', 'koreksi', 3, 'scroll'], ['soal', 'Buat soal ujian', 'Soal matematika', 'kuis', 'mtk', 3, 'scroll']]],
    pilot: [['Maskapai', 'ipa'], [['cek', 'Cek pra-terbang', 'Urutkan prosedur', 'urut', null, 4, 'plane'], ['darat', 'Pendaratan', 'Mini-game, cuaca memengaruhi', 'tepat', 13, 7, 'jet'], ['atc', 'Komunikasi ATC', 'Ambil keputusan', 'skenario', 'pilot', 4, 'phone']]],
    kasir: [['Minimarket', 'mtk'], [['kembali', 'Hitung kembalian', 'Soal hitungan cepat', 'kuis', 'kembalian', 3, 'money'], ['antre', 'Layani antrean', 'Hadapi pembeli', 'skenario', 'kasir', 4, 'heart'], ['tutup', 'Tutup kas', 'Hitung total penjualan', 'kuis', 'stok', 3, 'chart']]],
    admin: [['Kantor', 'bhs'], [['surat', 'Susun surat', 'Soal bahasa', 'kuis', 'bhs', 3, 'scroll'], ['jadwal', 'Atur jadwal', 'Tentukan prioritas', 'skenario', 'admin', 4, 'hourglass'], ['rekap', 'Rekap data', 'Soal hitungan', 'kuis', 'stok', 3, 'chart']]],
    akuntan: [['Kantor Akuntan', 'mtk'], [['jurnal', 'Rekonsiliasi', 'Soal akuntansi', 'kuis', 'akun', 4, 'money'], ['audit', 'Audit transaksi', 'Temukan kejanggalan', 'skenario', 'akuntan', 5, 'mask'], ['pajak', 'Laporan pajak', 'Soal persen', 'kuis', 'akun', 4, 'scroll']]],
    manajer: [['Perusahaan', 'logika'], [['rapat', 'Rapat keputusan', 'Ambil keputusan bisnis', 'skenario', 'manajer', 6, 'chart'], ['anggaran', 'Rencana anggaran', 'Soal hitungan', 'kuis', 'akun', 4, 'money'], ['presentasi', 'Presentasi ke direksi', 'Soal bahasa & umum', 'kuis', 'bhs', 4, 'crown']]],
    arsitek: [['Biro Arsitek', 'mtk'], [['luas', 'Hitung luas & bahan', 'Soal hitungan', 'kuis', 'luas', 4, 'house'], ['klien', 'Desain untuk klien', 'Pilih konsep', 'skenario', 'arsitek', 5, 'temple'], ['struktur', 'Cek struktur', 'Soal IPA', 'kuis', 'ipa', 4, 'mount']]],
    desain: [['Studio Desain', 'umum'], [['brief', 'Kerjakan brief klien', 'Pilih konsep visual', 'skenario', 'desain', 5, 'kuas'], ['warna', 'Komposisi warna', 'Mini-game ingat pola', 'ingat', 3, 3, 'book'], ['tipo', 'Teks iklan', 'Soal bahasa', 'kuis', 'bhs', 3, 'scroll']]],
    hukum: [['Kantor Hukum', 'logika'], [['argumen', 'Susun argumen', 'Pilih argumen terkuat', 'skenario', 'hukum', 6, 'scroll'], ['pasal', 'Riset pasal', 'Soal pengetahuan', 'kuis', 'umum', 4, 'book'], ['sidang', 'Sidang', 'Soal logika', 'kuis', 'logika', 6, 'bars']]],
    diplomat: [['Kementerian Luar Negeri', 'ips'], [['nego', 'Negosiasi', 'Pilih langkah diplomasi', 'skenario', 'diplomat', 6, 'ring'], ['pidato', 'Pidato bahasa asing', 'Soal bahasa Inggris', 'kuis', 'ing', 4, 'plane'], ['geo', 'Analisis geopolitik', 'Soal IPS', 'kuis', 'ips', 4, 'temple']]],
    jurnalis: [['Media Berita', 'bhs'], [['cek', 'Verifikasi berita', 'Pisahkan fakta dan hoaks', 'skenario', 'jurnalis', 4, 'phone'], ['artikel', 'Tulis artikel', 'Soal bahasa', 'kuis', 'bhs', 4, 'book'], ['foto', 'Liputan lapangan', 'Mini-game potret momen', 'tepat', 16, 4, 'foto']]],
    ilmuwan: [['Lembaga Riset', 'ipa'], [['eksperimen', 'Eksperimen', 'Soal IPA', 'kuis', 'ipa', 5, 'cauldron'], ['data', 'Analisis data', 'Soal matematika', 'kuis', 'mtk', 5, 'chart'], ['dana', 'Ajukan dana riset', 'Pilih strategi proposal', 'skenario', 'riset', 4, 'money']]],
    tani: [['Kelompok Tani', 'ipa'], [['tanam', 'Tanam sesuai musim', 'Pilih keputusan bertani', 'skenario', 'tani', 5, 'herb'], ['hama', 'Usir hama', 'Mini-game ketepatan', 'tepat', 18, 4, 'beast'], ['jual', 'Jual panen', 'Soal hitungan', 'kuis', 'belanja', 2, 'money']]],
    nelayan: [['Koperasi Nelayan', 'ipa'], [['laut', 'Pilih lokasi melaut', 'Baca cuaca dan laut', 'skenario', 'nelayan', 5, 'ship'], ['jaring', 'Tarik jaring', 'Mini-game ketepatan', 'tepat', 16, 5, 'fish'], ['jual', 'Jual tangkapan', 'Soal hitungan', 'kuis', 'belanja', 2, 'money']]],
    ojek: [['Aplikasi Ojek', 'mtk'], [['order', 'Ambil orderan', 'Pilih order paling menguntungkan', 'order', null, 4, 'motor'], ['antar', 'Antar penumpang', 'Mini-game menyalip kemacetan', 'tepat', 17, 4, 'motor'], ['rewel', 'Penumpang rewel', 'Hadapi dengan tepat', 'skenario', 'ojek', 4, 'heart']]]
  },
  perusahaan: ['Nusantara', 'Garuda', 'Mentari', 'Samudra', 'Cakrawala', 'Bintang', 'Mandala', 'Permata', 'Harapan', 'Sentosa', 'Rajawali', 'Pelangi'],
  jabatanRekan: ['Senior', 'Rekan satu tim', 'Rekan satu tim', 'Junior'],

  // [penyakit, gejala, obat yang tepat, tingkat darurat 1-5]
  penyakit: [
    ['Flu', ['Bersin-bersin', 'Hidung tersumbat', 'Demam ringan'], 'Parasetamol & istirahat', 1],
    ['Demam berdarah', ['Demam tinggi 3 hari', 'Bintik merah di kulit', 'Trombosit turun'], 'Cairan infus & pantau trombosit', 4],
    ['Tifus', ['Demam naik di malam hari', 'Lidah kotor', 'Sakit perut'], 'Antibiotik & diet lunak', 3],
    ['Maag', ['Perih di ulu hati', 'Kembung', 'Mual setelah telat makan'], 'Antasida & makan teratur', 1],
    ['Asma', ['Sesak napas', 'Napas berbunyi ngik', 'Kambuh saat debu'], 'Inhaler bronkodilator', 3],
    ['Usus buntu', ['Nyeri perut kanan bawah', 'Demam', 'Nyeri saat ditekan lalu dilepas'], 'Operasi usus buntu', 5],
    ['Diare', ['BAB cair berkali-kali', 'Lemas', 'Haus terus'], 'Oralit & zinc', 2],
    ['Cacar air', ['Bintil berisi air', 'Gatal', 'Demam ringan'], 'Obat antivirus & bedak gatal', 2],
    ['Serangan jantung', ['Nyeri dada menjalar ke lengan', 'Keringat dingin', 'Sesak'], 'Tindakan darurat jantung', 5],
    ['Migrain', ['Sakit kepala sebelah', 'Silau terhadap cahaya', 'Mual'], 'Obat pereda migrain & ruangan gelap', 1],
    ['Patah tulang', ['Bengkak setelah jatuh', 'Tidak bisa digerakkan', 'Bentuk tulang janggal'], 'Rontgen & gips', 3],
    ['Alergi makanan berat', ['Bibir bengkak', 'Gatal seluruh badan', 'Sesak setelah makan udang'], 'Suntikan epinefrin', 5]
  ],
  // menu: [nama, bahan benar (3), bahan pengecoh (3)]
  menu: {
    makan: [
      ['Nasi goreng spesial', ['Nasi', 'Kecap manis', 'Telur'], ['Susu', 'Cokelat', 'Selai stroberi']],
      ['Soto ayam', ['Ayam', 'Kunyit', 'Serai'], ['Keju', 'Saus tomat', 'Gula aren']],
      ['Rendang', ['Daging sapi', 'Santan', 'Cabai'], ['Mayones', 'Susu', 'Kacang polong']],
      ['Gado-gado', ['Sayur rebus', 'Bumbu kacang', 'Lontong'], ['Daging asap', 'Krim kocok', 'Keju']],
      ['Spageti bolognese', ['Pasta', 'Daging cincang', 'Saus tomat'], ['Santan', 'Kecap ikan', 'Tempe']],
      ['Sup buntut', ['Buntut sapi', 'Wortel', 'Kentang'], ['Cokelat', 'Nanas', 'Selai kacang']],
      ['Pempek', ['Ikan tenggiri', 'Tepung sagu', 'Cuko'], ['Susu', 'Keju', 'Daging sapi']],
      ['Ayam geprek', ['Ayam tepung', 'Sambal bawang', 'Nasi'], ['Saus keju', 'Gula halus', 'Santan']]
    ],
    minum: [
      ['Es kopi susu gula aren', ['Espreso', 'Susu', 'Gula aren'], ['Teh hijau', 'Sirup melon', 'Soda']],
      ['Matcha latte', ['Bubuk matcha', 'Susu', 'Es batu'], ['Espreso', 'Cokelat', 'Air jeruk']],
      ['Cokelat panas', ['Bubuk cokelat', 'Susu hangat', 'Krim kocok'], ['Teh hitam', 'Lemon', 'Soda']],
      ['Es teh lemon', ['Teh hitam', 'Perasan lemon', 'Es batu'], ['Susu', 'Espreso', 'Bubuk cokelat']],
      ['Jus alpukat', ['Alpukat', 'Susu kental manis', 'Es batu'], ['Espreso', 'Teh', 'Garam']],
      ['Americano', ['Espreso', 'Air panas', 'Tanpa gula'], ['Susu kental manis', 'Matcha', 'Sirup']]
    ]
  },
  // bug: [judul, baris kode, indeks baris salah, penjelasan]
  bug: [
    ['Total belanja selalu salah', ['let total = 0;', 'for (const h of harga) {', '  total = h;', '}'], 2, 'Seharusnya total += h, bukan total = h.'],
    ['Tombol login tidak pernah berhasil', ['if (sandi = sandiBenar) {', '  masuk();', '} else {', '  tolak(); }'], 0, 'Pakai === untuk membandingkan, bukan = (itu mengisi nilai).'],
    ['Daftar terakhir tidak tampil', ['for (let i = 0; i < daftar.length - 1; i++) {', '  tampil(daftar[i]);', '}', 'selesai();'], 0, 'Batasnya harus i < daftar.length, bukan length - 1.'],
    ['Umur pengguna jadi aneh', ['const lahir = 2000;', 'const sekarang = 2025;', 'const umur = lahir - sekarang;', 'tampil(umur);'], 2, 'Urutannya terbalik: sekarang - lahir.'],
    ['Diskon membuat harga naik', ['const harga = 100000;', 'const diskon = 0.2;', 'const akhir = harga * (1 + diskon);', 'bayar(akhir);'], 2, 'Diskon mengurangi: harga * (1 - diskon).'],
    ['Aplikasi macet selamanya', ['let n = 10;', 'while (n > 0) {', '  proses(n);', '}'], 3, 'n tidak pernah dikurangi, perulangan tidak berhenti. Perlu n-- di dalam loop.'],
    ['Nama tampil "undefined"', ['const user = { nama: "Sari" };', 'const n = user.name;', 'sapa(n);', 'simpan(user);'], 1, 'Properti yang benar user.nama, bukan user.name.'],
    ['Rata-rata nilai keliru', ['const nilai = [80, 90, 70];', 'let jml = 0;', 'nilai.forEach(v => jml += v);', 'const rata = jml / 2;'], 3, 'Harus dibagi jumlah data: jml / nilai.length.']
  ],
  // kasus: [judul, [tersangka], [[lokasi, petunjuk, menunjuk ke indeks tersangka atau -1]], indeks pelaku]
  kasus: [
    ['Pencurian kotak amal masjid', ['Penjaga parkir', 'Marbot masjid', 'Pedagang kaki lima'],
      [['Rekaman CCTV', 'Sosok berjaket oranye terekam pukul 2 pagi.', 0], ['Pos parkir', 'Jaket oranye basah tergantung di pos.', 0], ['Gudang masjid', 'Kunci gudang lengkap, tidak ada yang hilang.', -1], ['Warung sekitar', 'Pedagang tutup sejak jam 9 malam.', -1], ['Dompet tersangka', 'Penjaga parkir membawa uang receh dalam jumlah besar.', 0]], 0],
    ['Laptop kantor hilang', ['Kurir paket', 'Staf IT', 'Petugas kebersihan'],
      [['Log akses pintu', 'Kartu staf IT dipakai jam 11 malam.', 1], ['Meja kerja', 'Kabel pengisi daya dicabut rapi, bukan terburu-buru.', 1], ['Buku tamu', 'Kurir hanya datang siang hari.', -1], ['Gudang alat kebersihan', 'Tidak ada barang mencurigakan.', -1], ['Situs jual beli', 'Laptop dengan nomor seri sama dijual akun milik staf IT.', 1]], 1],
    ['Tabrak lari di persimpangan', ['Sopir truk', 'Pengendara mobil merah', 'Pemotor ojek'],
      [['Saksi mata', 'Saksi melihat mobil merah melaju kencang.', 1], ['Serpihan di jalan', 'Pecahan lampu mobil berwarna merah.', 1], ['Bengkel terdekat', 'Mobil merah masuk bengkel minta ganti bumper pagi ini.', 1], ['Rekaman dasbor truk', 'Truk berhenti di lampu merah saat kejadian.', -1], ['Pangkalan ojek', 'Pemotor ojek sedang mengantar penumpang di kota lain.', -1]], 1],
    ['Perhiasan toko emas raib', ['Pegawai toko', 'Pelanggan bertopi', 'Pemilik toko'],
      [['Etalase', 'Etalase dibuka dengan kunci asli, bukan dicongkel.', -1], ['Asuransi', 'Pemilik toko baru menaikkan nilai asuransi bulan lalu.', 2], ['CCTV', 'Kamera dimatikan dari ruang pemilik.', 2], ['Pegawai', 'Pegawai sedang cuti di luar kota.', -1], ['Rekening', 'Pemilik toko punya utang besar ke rentenir.', 2]], 2],
    ['Sepeda motor warga dicuri', ['Remaja tetangga', 'Tukang parkir liar', 'Montir bengkel'],
      [['Lokasi parkir', 'Bekas kunci T tertinggal di tanah.', 2], ['Bengkel', 'Ditemukan kunci T dan pelat nomor yang dicopot.', 2], ['Rumah tetangga', 'Remaja itu menginap di rumah neneknya.', -1], ['Pos ronda', 'Tukang parkir terlihat berjaga di pos sepanjang malam.', -1], ['Grup jual beli', 'Montir menawarkan suku cadang motor yang sama.', 2]], 2],
    ['Pemalsuan tanda tangan kontrak', ['Sekretaris', 'Manajer keuangan', 'Klien'],
      [['Analisis tulisan', 'Tekanan pena seperti orang kidal; manajer keuangan kidal.', 1], ['Email', 'Manajer keuangan mengirim draf kontrak ke rekening pribadi.', 1], ['Jadwal', 'Sekretaris sedang rapat di lantai lain.', -1], ['Rekening', 'Ada transfer besar ke rekening manajer keuangan.', 1], ['Ruang arsip', 'Map kontrak diambil dua hari sebelumnya.', -1]], 1]
  ],
  // prosedur urut
  urut: {
    pilot: [['Periksa cuaca & rencana terbang', 'Inspeksi luar pesawat', 'Cek bahan bakar', 'Daftar periksa kokpit', 'Minta izin ATC'],
      ['Briefing kru', 'Hitung berat & keseimbangan', 'Nyalakan mesin', 'Taksi ke landasan', 'Lepas landas']]
  },
  konten: {
    jenis: ['Vlog harian', 'Tutorial', 'Gaming', 'Review produk', 'Komedi', 'Edukasi', 'Masak-masak', 'Musik cover'],
    judul: [['Judul jujur & jelas', 1, 'Penonton percaya, retensi tinggi.'], ['Judul clickbait', 1.35, 'Klik naik, tapi kalau berlebihan bisa dibenci.'], ['Judul lucu', 1.15, 'Cocok untuk konten santai.']],
    thumb: [['Wajah ekspresif', 1.2], ['Teks besar', 1.1], ['Foto polos', .85]]
  },
  // sertifikasi per kategori: [nama, keahlian minimal, biaya (× gaji)]
  sertif: [['Sertifikat Dasar', 0, .03], ['Sertifikat Profesional', 35, .06], ['Sertifikat Ahli', 60, .1]],

  // Skenario: [situasi, [jawaban terbaik, jawaban lumayan, jawaban buruk]]. Urutan diacak saat ditampilkan.
  skenario: {
    hrd: [
      ['"Ceritakan kelemahan terbesarmu."', ['Mengaku kurang sabar dan cerita usahaku memperbaikinya', '"Saya terlalu perfeksionis."', '"Saya tidak punya kelemahan."']],
      ['"Kenapa kami harus menerima kamu?"', ['Kaitkan keahlianku dengan kebutuhan perusahaan', 'Bilang aku pekerja keras', 'Bilang aku butuh uang']],
      ['"Bagaimana kalau kamu berbeda pendapat dengan atasan?"', ['Diskusikan baik-baik dengan data', 'Ikuti saja perintahnya', 'Abaikan atasan dan kerjakan caraku']],
      ['"Di mana kamu lihat dirimu lima tahun lagi?"', ['Berkembang dan memimpin tim di sini', 'Belum tahu, lihat nanti', 'Sudah pindah ke perusahaan saingan']],
      ['"Pernah gagal? Apa yang kamu lakukan?"', ['Cerita kegagalan nyata dan pelajarannya', 'Bilang jarang gagal', 'Menyalahkan orang lain']]
    ],
    rawat: [
      ['Pasien lansia bingung cara minum obat.', ['Jelaskan pelan, tulis jadwal, minta dia mengulang', 'Berikan brosur saja', 'Suruh tanya ke apotek']],
      ['Keluarga pasien marah karena menunggu lama.', ['Minta maaf, jelaskan prioritas, beri perkiraan waktu', 'Diam saja dan lanjut kerja', 'Balas membentak']],
      ['Anak kecil takut disuntik.', ['Ajak ngobrol, alihkan perhatian, lalu suntik cepat', 'Minta orang tuanya memegangi', 'Tunda suntikan sampai besok']]
    ],
    apotek: [
      ['Pembeli minta antibiotik tanpa resep untuk flu.', ['Tolak sopan, jelaskan flu disebabkan virus', 'Beri antibiotik dosis kecil', 'Jual saja, kan dia yang minta']],
      ['Ibu hamil menanyakan obat sakit kepala.', ['Sarankan parasetamol dan konsultasi dokter kandungan', 'Beri obat apa saja yang paling laku', 'Bilang tidak tahu']],
      ['Pasien minum obat pengencer darah dan ingin beli aspirin.', ['Peringatkan risiko perdarahan dan sarankan alternatif', 'Jual tanpa komentar', 'Sarankan dosis dobel']]
    ],
    dapur: [
      ['Musim hujan, pengunjung sepi.', ['Tambah menu berkuah hangat & paket hemat', 'Tetap pakai menu lama', 'Naikkan harga semua menu']],
      ['Pelanggan alergi kacang memesan.', ['Masak di peralatan terpisah dan beri tahu pelayan', 'Kurangi kacangnya saja', 'Abaikan, pasti tidak apa-apa']],
      ['Harga cabai melonjak tiga kali lipat.', ['Ganti sementara dengan cabai kering & atur porsi sambal', 'Tetap beli, rugi sedikit tidak apa', 'Hilangkan semua menu pedas']]
    ],
    kafe: [
      ['Pelanggan bilang kopinya terlalu pahit.', ['Minta maaf dan tawarkan buat ulang sesuai selera', 'Tawarkan gula saja', 'Bilang memang begitu rasanya']],
      ['Antrean panjang di jam makan siang.', ['Ambil pesanan sambil antre dan siapkan minuman cepat', 'Kerja seperti biasa', 'Tutup pesanan sementara']],
      ['Pelanggan tetap ulang tahun hari ini.', ['Beri kue kecil gratis dan ucapan', 'Ucapkan selamat saja', 'Tidak usah peduli']]
    ],
    it: [
      ['Fitur harus rilis besok, tapi masih ada bug kecil.', ['Rilis tanpa fitur itu dan perbaiki di versi berikut', 'Rilis saja, nanti ditambal', 'Tunda seluruh rilis sebulan']],
      ['Kode rekan sangat berantakan.', ['Beri masukan sopan di code review & contoh perbaikan', 'Perbaiki diam-diam', 'Sindir di grup kantor']],
      ['Server lambat saat banyak pengguna.', ['Pasang cache & ukur bagian yang lambat', 'Beli server dua kali lebih mahal', 'Biarkan saja']]
    ],
    aman: [
      ['Dua pemuda berkelahi di pasar.', ['Lerai, pisahkan, tanya duduk perkaranya', 'Panggil bantuan lalu menunggu', 'Pukul keduanya']],
      ['Warga melapor ada tas mencurigakan.', ['Amankan area dan panggil tim penjinak', 'Buka tasnya sendiri', 'Bilang itu bukan urusanku']],
      ['Pengendara menyogok agar tidak ditilang.', ['Tolak dan proses sesuai aturan', 'Beri peringatan saja', 'Terima uangnya']]
    ],
    kreator: [
      ['Komentar pedas menyerang penampilanmu.', ['Abaikan atau balas santai dengan humor', 'Hapus komentarnya', 'Balas dengan makian']],
      ['Penonton minta konten yang sama terus.', ['Buat seri baru yang tetap segar', 'Turuti saja selamanya', 'Marahi penonton']],
      ['Merek meminta review positif padahal produknya jelek.', ['Review jujur atau tolak kerja samanya', 'Review biasa-biasa saja', 'Puji habis-habisan demi bayaran']]
    ],
    aktor: [
      ['Peran ayah yang kehilangan anaknya.', ['Dalami lewat riset & pengalaman pribadi', 'Tiru gaya aktor terkenal', 'Baca naskah datar saja']],
      ['Sutradara meminta adegan diulang 20 kali.', ['Tetap profesional, minta masukan spesifik', 'Mengeluh ke kru', 'Pulang duluan']],
      ['Lawan main sering lupa dialog.', ['Ajak latihan bersama di luar jadwal', 'Laporkan ke produser', 'Sengaja ikut lupa']]
    ],
    atlet: [
      ['Lawan sangat kuat di babak pertama.', ['Bertahan rapat dan serang lewat celah', 'Serang habis-habisan', 'Menyerah saja']],
      ['Rekan setim cedera.', ['Ubah formasi dan beri semangat tim', 'Main seperti biasa', 'Salahkan rekan itu']],
      ['Wasit memberi keputusan merugikan.', ['Protes lewat kapten dengan tenang', 'Diam dan kesal', 'Dorong wasit']]
    ],
    guru: [
      ['Kelas mengantuk setelah jam olahraga.', ['Mulai dengan permainan singkat lalu materi', 'Lanjut ceramah biasa', 'Hukum yang tertidur']],
      ['Separuh kelas belum paham pecahan.', ['Ulang dengan contoh benda nyata & kerja kelompok', 'Lanjut ke bab berikutnya', 'Beri PR sebanyak-banyaknya']],
      ['Murid pintar sering bosan.', ['Beri tantangan tambahan dan jadikan tutor sebaya', 'Biarkan saja', 'Tegur karena tidak fokus']]
    ],
    pilot: [
      ['Ada awan badai di jalur terbang.', ['Minta izin ATC untuk memutar menghindari badai', 'Terobos saja', 'Turunkan ketinggian tanpa izin']],
      ['Penumpang sakit di tengah penerbangan.', ['Cari dokter di kabin & siapkan pendaratan darurat terdekat', 'Lanjutkan, sebentar lagi sampai', 'Abaikan']],
      ['ATC memberi instruksi yang tidak jelas.', ['Minta ATC mengulang (say again)', 'Tebak maksudnya', 'Diam saja']]
    ],
    kasir: [
      ['Uang pembeli kurang Rp 2.000.', ['Beri tahu sopan dan tawarkan kurangi barang', 'Tombok sendiri', 'Bentak pembeli']],
      ['Pembeli marah karena promo sudah habis.', ['Jelaskan dan tawarkan promo lain', 'Bilang bukan salah saya', 'Abaikan dan layani berikutnya']],
      ['Ada anak kecil yang tersesat di toko.', ['Tenangkan, umumkan lewat pengeras suara', 'Suruh dia menunggu di pintu', 'Biarkan saja']]
    ],
    admin: [
      ['Tiga rapat penting di jam yang sama.', ['Prioritaskan sesuai urgensi & tawarkan jadwal ulang', 'Pilih acak', 'Biarkan bentrok']],
      ['Atasan minta laporan dalam 1 jam.', ['Kerjakan inti dulu, kirim, lalu lengkapi', 'Bilang tidak sempat', 'Kirim data asal-asalan']],
      ['Arsip penting hilang dari lemari.', ['Cek log peminjaman & tanya terakhir yang memegang', 'Buat ulang dari ingatan', 'Diam saja']]
    ],
    akuntan: [
      ['Ada pengeluaran rapat Rp 50 jt tanpa nota.', ['Minta bukti dan laporkan kalau tidak ada', 'Catat saja sebagai rapat', 'Hapus dari catatan']],
      ['Klien minta laporan dibuat terlihat untung.', ['Tolak, laporan harus sesuai fakta', 'Bulatkan sedikit angkanya', 'Ikuti permintaannya']],
      ['Saldo kas selisih Rp 3 jt.', ['Telusuri transaksi satu per satu', 'Tutup dengan akun lain-lain', 'Abaikan']]
    ],
    manajer: [
      ['Penjualan turun 20% kuartal ini.', ['Analisis penyebab & uji promosi kecil', 'Potong gaji semua karyawan', 'Tunggu saja membaik']],
      ['Dua anggota tim terus bertengkar.', ['Ajak bicara bersama dan tetapkan peran jelas', 'Pecat salah satu', 'Pura-pura tidak tahu']],
      ['Pesaing meluncurkan produk lebih murah.', ['Tonjolkan keunggulan kualitas & layanan', 'Banting harga sampai rugi', 'Tiru persis produknya']]
    ],
    arsitek: [
      ['Klien ingin rumah sejuk tanpa AC.', ['Bukaan silang, plafon tinggi, dan tanaman', 'Dinding kaca penuh', 'Rumah tertutup rapat']],
      ['Anggaran klien terbatas.', ['Desain bertahap yang bisa diperluas', 'Pakai bahan termurah semua', 'Paksa naikkan anggaran']],
      ['Lahan sempit di tengah kota.', ['Bangunan vertikal dengan ruang multifungsi', 'Bangun satu lantai penuh lahan', 'Tolak proyeknya']]
    ],
    desain: [
      ['Brief: logo kafe yang hangat dan ramah.', ['Warna cokelat-oranye, bentuk bulat, huruf membulat', 'Hitam-putih tegas', 'Neon hijau futuristik']],
      ['Brief: poster acara anak-anak.', ['Warna cerah, ilustrasi lucu, teks besar', 'Warna gelap elegan', 'Teks kecil padat']],
      ['Klien minta "logonya dibesarkan" terus.', ['Jelaskan ruang kosong & beri dua alternatif', 'Turuti sampai memenuhi poster', 'Abaikan revisinya']]
    ],
    hukum: [
      ['Kliennya dituduh mencuri, tapi punya alibi lemah.', ['Fokus pada bukti CCTV yang tidak jelas', 'Minta hakim kasihan', 'Mengarang saksi palsu']],
      ['Saksi lawan memberi keterangan berubah-ubah.', ['Tunjukkan perbedaan keterangannya dengan tenang', 'Bentak saksi', 'Biarkan saja']],
      ['Klien ingin damai tapi lawan menolak.', ['Siapkan mediasi dengan tawaran yang adil', 'Ancam lawan', 'Menyerah']]
    ],
    diplomat: [
      ['Negara tetangga protes soal batas laut.', ['Ajak dialog bilateral dengan peta resmi', 'Kirim kapal perang', 'Abaikan protesnya']],
      ['Delegasi asing tersinggung karena candaan.', ['Minta maaf tulus dan jelaskan maksudnya', 'Bilang mereka terlalu sensitif', 'Pura-pura tidak tahu']],
      ['Kesepakatan dagang macet.', ['Cari kepentingan bersama & usulkan kompromi', 'Ancam embargo', 'Tinggalkan meja perundingan']]
    ],
    jurnalis: [
      ['Video viral "banjir di ibu kota" beredar.', ['Cek metadata & bandingkan dengan sumber resmi', 'Langsung tayangkan', 'Tambahkan judul heboh']],
      ['Narasumber minta identitasnya dirahasiakan.', ['Lindungi identitasnya & verifikasi info dari sumber lain', 'Tulis namanya', 'Tolak beritanya']],
      ['Atasan minta judul yang lebih "menjual".', ['Buat judul menarik tapi tetap akurat', 'Judul clickbait menyesatkan', 'Tolak menulis']]
    ],
    riset: [
      ['Proposal dana riset bersaing ketat.', ['Tonjolkan manfaat nyata & data awal yang kuat', 'Tulis panjang dengan istilah rumit', 'Salin proposal orang lain']],
      ['Hasil eksperimen tidak sesuai hipotesis.', ['Laporkan apa adanya & analisis penyebabnya', 'Ulang sampai hasilnya cocok', 'Ubah datanya']],
      ['Rekan menawarkan kolaborasi internasional.', ['Terima dengan pembagian peran yang jelas', 'Terima tanpa perjanjian', 'Tolak karena takut disaingi']]
    ],
    tani: [
      ['Awal musim hujan tiba.', ['Tanam padi dan perbaiki saluran air', 'Tanam cabai di lahan becek', 'Biarkan lahan kosong']],
      ['Wereng mulai menyerang sawah.', ['Pakai musuh alami & pestisida sesuai takaran', 'Semprot pestisida sebanyak-banyaknya', 'Biarkan saja']],
      ['Harga gabah anjlok saat panen raya.', ['Simpan di lumbung koperasi & jual saat harga naik', 'Jual semua langsung', 'Bakar sisa panen']]
    ],
    nelayan: [
      ['Angin barat kencang, ombak 3 meter.', ['Tunda melaut, perbaiki jaring di darat', 'Tetap melaut jauh', 'Melaut sendirian tanpa pelampung']],
      ['Laut tenang, bulan gelap.', ['Melaut malam dengan lampu untuk cumi', 'Melaut siang hari saja', 'Tidak melaut']],
      ['Kapal lain memakai bom ikan.', ['Laporkan ke petugas & menjauh', 'Ikut memakai bom ikan', 'Diam saja']]
    ],
    ojek: [
      ['Penumpang minta ngebut karena telat.', ['Tetap aman, cari jalan pintas yang legal', 'Ngebut terobos lampu merah', 'Turunkan di jalan']],
      ['Penumpang lupa dompetnya di jok.', ['Hubungi lewat aplikasi dan kembalikan', 'Simpan dulu, tunggu dia sadar', 'Ambil isinya']],
      ['Hujan deras di tengah perjalanan.', ['Menepi, beri jas hujan, lanjut saat aman', 'Terobos hujan deras', 'Batalkan order']]
    ]
  }
};
