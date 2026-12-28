/* Data fitur LELANG. Semua nama barang, seniman, dan merek fiktif. */
window.DATA = window.DATA || {};
DATA.lelang = {
  // kode: [nama, ikon, warna, keterangan, barang per kelas (biasa, langka, mahakarya)]
  kategori: {
    mobil: ['Mobil klasik', 'car', '#fde68a', 'Makin terawat makin mahal', [
      ['Garda Kumbang 1968', 'Merapi Pikap 1971', 'Skuter Garda 1965'],
      ['Merapi Coupe 1959', 'Auralis Sedan Kenegaraan 1955', 'Garda Reli Juara 1973'],
      ['Auralis Roadster No. 1', 'Merapi Balap Perak 1938', 'Kereta Uap Sultan 1902']]],
    seni: ['Seni rupa', 'star', '#fbcfe8', 'Paling banyak tiruannya', [
      ['Sketsa Pasar Pagi', 'Lukisan Ombak Kecil', 'Patung Kucing Tidur'],
      ['Potret Penari karya Wiratma', 'Senja di Sawah karya Laksmi Hadi', 'Patung Perunggu Garuda'],
      ['Seribu Bangau karya Ki Suralaya', 'Badai Emas karya Laksmi Hadi', 'Dewi Tanpa Wajah']]],
    permata: ['Perhiasan', 'ring', '#ddd6fe', 'Harganya paling stabil', [
      ['Bros Melati Perak', 'Cincin Batu Kecubung', 'Gelang Giok Muda'],
      ['Kalung Mutiara Selatan', 'Tiara Putri Pesisir', 'Cincin Rubi Darah Merpati'],
      ['Berlian Biru Samudra', 'Mahkota Ratu Kidul', 'Liontin Naga Kembar']]],
    properti: ['Properti lelang', 'house', '#fed7aa', 'Menghasilkan uang sewa tiap tahun', [
      ['Kios Pasar Lama', 'Gudang Pinggir Rel', 'Tanah Kebun Kecil'],
      ['Ruko Pecinan 1930', 'Rumah Joglo Tua', 'Losmen Tepi Pantai'],
      ['Hotel Kolonial', 'Istana Musim Panas', 'Mercusuar Tua dan Pulaunya']]],
    langka: ['Barang langka', 'yin', '#bbf7d0', 'Peninggalan kuno, sebagian menyimpan qi', [
      ['Koin Kerajaan Hilang', 'Peta Laut Kuno', 'Fosil Telur Kecil'],
      ['Pedang Berkarat Tanpa Nama', 'Tungku Pil Retak', 'Gulungan Jurus Setengah'],
      ['Lonceng Penakluk Naga', 'Cermin Sembilan Langit', 'Telur Fosil Phoenix']]]
  },
  kelas: ['Biasa', 'Langka', 'Mahakarya'],
  // rentang nilai per kelas (dikali indeks harga) dan reputasi minimal untuk ikut
  nilai: [[12e6, 70e6], [150e6, 1.2e9], [3e9, 30e9]],
  repMin: [0, 25, 55],
  gelar: [[0, 'Pendatang baru'], [25, 'Kolektor dikenal'], [55, 'Kolektor terpandang'], [85, 'Legenda balai lelang']],
  // gaya menawar: [nama, keterangan, kelipatan nilai yang rela dibayar, kenaikan tiap tawaran]
  gaya: {
    agresif: ['Agresif', 'Cepat menaikkan harga, tapi kehabisan napas di tengah jalan', .74, .13],
    sabar: ['Sabar', 'Naik sedikit demi sedikit. Lompatan harga besar membuatnya mundur', .82, .05],
    gengsi: ['Gengsi tinggi', 'Tidak mau kalah. Lompatan harga malah membuatnya makin panas', .77, .1],
    hemat: ['Pemburu murah', 'Hanya mau barang di bawah harga pasar', .6, .05],
    sniper: ['Penunggu', 'Diam sampai yang lain mundur, baru menawar', .79, .08]
  },
  // kolektor: gaya, julukan, kategori favorit, kejelian 0-100, modal
  kolektor: [
    ['agresif', 'Pengusaha tambang', 'mobil', 35, 40e9], ['sabar', 'Pemilik galeri', 'seni', 80, 25e9],
    ['gengsi', 'Pewaris konglomerat', 'permata', 25, 90e9], ['hemat', 'Pedagang barang antik', 'langka', 90, 12e9],
    ['sniper', 'Investor misterius', 'properti', 65, 60e9]
  ],
  // kelas museum: [pertanyaan, [terbaik, lumayan, salah]]
  soal: {
    mobil: [
      ['Cara terbaik memastikan mobil klasik masih orisinal?', ['Cocokkan nomor rangka dan mesin dengan catatan pabrik', 'Lihat apakah catnya kusam', 'Percaya cerita penjual']],
      ['Apa yang paling menurunkan nilai mobil klasik?', ['Mesin diganti dengan yang bukan aslinya', 'Jok sedikit pudar', 'Pernah dicuci']],
      ['Cat mobil tua mulus sempurna. Artinya?', ['Kemungkinan pernah dicat ulang, tanyakan riwayatnya', 'Pemiliknya rajin', 'Pasti lebih mahal']],
      ['Dokumen apa yang paling menambah nilai?', ['Riwayat kepemilikan dan servis yang lengkap', 'Foto lama pemiliknya', 'Kuitansi bensin']]],
    seni: [
      ['Ciri lukisan tua yang asli?', ['Retakan cat alami dan mengikuti bentuk kanvas', 'Warnanya gelap', 'Bingkainya kuno']],
      ['Tanda tangan pelukis terlihat di atas retakan cat. Artinya?', ['Tanda tangannya ditambahkan belakangan', 'Perlu dilihat lagi', 'Bukti keaslian']],
      ['Bagian mana yang sering dilupakan pemalsu?', ['Belakang kanvas dan paku kayunya', 'Sudut lukisan', 'Warna langit']],
      ['Apa itu riwayat kepemilikan karya?', ['Catatan siapa saja yang pernah memilikinya', 'Daftar harga jualnya', 'Nama galeri terdekat']]],
    permata: [
      ['Cara sederhana mengenali mutiara asli?', ['Permukaannya terasa sedikit kasar di gigi', 'Dinginnya bertahan lama', 'Bentuknya bulat sempurna semua']],
      ['Batu permata tanpa cacat sama sekali dan murah. Artinya?', ['Kemungkinan besar batu buatan', 'Mungkin ukurannya kecil', 'Aku sedang beruntung']],
      ['Apa yang menentukan mutu berlian?', ['Potongan, warna, kejernihan, dan berat', 'Berat dan harga', 'Kilaunya di foto']],
      ['Cap kecil di dalam cincin emas menunjukkan?', ['Kadar emasnya', 'Nama tokonya', 'Ukuran jarinya']]],
    langka: [
      ['Koin kuno tampak berkilau seperti baru. Sebaiknya?', ['Curigai, lalu periksa berat dan pinggirannya', 'Tanya umur koinnya', 'Langsung beli']],
      ['Lapisan karat alami pada perunggu biasanya?', ['Menempel kuat dan warnanya tidak rata', 'Berwarna hijau', 'Mudah digosok sampai hilang']],
      ['Benda kuno yang masih menyimpan qi terasa?', ['Denyutnya halus dan tetap', 'Hangat', 'Bergetar keras terus-menerus']],
      ['Peta tua memakai kertas putih bersih. Artinya?', ['Kertasnya terlalu baru untuk umurnya', 'Disimpan dengan baik', 'Petanya makin berharga']]]
  },
  // [kenaikan rata-rata, gejolak] per tahun
  tren: { mobil: [.05, .12], seni: [.06, .16], permata: [.04, .05], properti: [.04, .08], langka: [.05, .14] }
};
