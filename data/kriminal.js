/* Data fitur DUNIA GELAP & PENJARA. Semua kejadian fiktif dan disederhanakan. */
window.DATA = window.DATA || {};
DATA.kriminal = {
  // kerja kecil: id, nama, ikon, syarat licin, hasil, kecurigaan, cerita
  kecil: [['copet', 'Mencopet', 'money', 0, 3e6, 9, 'Jari-jariku bergerak sebelum pikiranku sempat ragu.'], ['palsu', 'Jual barang tiruan', 'gate', 15, 9e6, 11, 'Pembelinya yakin. Aku hampir ikut yakin.'], ['tipu', 'Tipu orang kaya', 'mask', 40, 35e6, 16, 'Satu setelan sewaan dan banyak percaya diri.']],
  // aksi besar: id, nama, ikon, keamanan, hasil, hukuman, keterangan
  besar: [['emas', 'Toko emas', 'ring', 45, 3e8, 4, 'Alarm tua, satu penjaga'], ['museum', 'Museum malam hari', 'temple', 62, 9e8, 6, 'Kamera di tiap sudut'], ['kasino', 'Brankas kasino', 'dice', 78, 3e9, 9, 'Dijaga orang-orang yang tidak ramah'], ['bank', 'Bank pusat', 'bars', 92, 9e9, 14, 'Belum pernah ada yang berhasil']],
  peran: [['otak', 'Perencana', 'Pengintaian lebih matang'], ['kunci', 'Ahli brankas', 'Perlengkapan lebih ampuh'], ['sopir', 'Pengemudi', 'Jalur kabur lebih aman']],
  siap: [['intai', 'Pengintaian', 'mata', 2e6], ['alat', 'Perlengkapan', 'fist', 8e6], ['rute', 'Jalur kabur', 'car', 4e6]],
  gelar: [[0, 'Bukan siapa-siapa'], [20, 'Dikenal di gang'], [45, 'Pemain lama'], [70, 'Nama yang ditakuti'], [90, 'Raja bayangan']],
  // penjara: id, nama, ikon, efek, cerita
  sel: [['kerja', 'Kerja di bengkel', 'fist', 'Upah kecil · kelakuan baik +8', 'Aku membuat bangku kayu. Lurus, untuk pertama kalinya dalam hidupku.'], ['baca', 'Membaca di perpustakaan', 'book', 'Cerdas +2 · kelakuan baik +5', 'Buku-bukunya tua, tapi pikiranku terasa bebas.'], ['fit', 'Olahraga di halaman', 'gym', 'Sehat +4 · bahagia +2', 'Seratus push-up dan langit seluas lapangan.'], ['ibadah', 'Kegiatan rohani', 'temple', 'Karma +4 · bahagia +4', 'Aku memikirkan semua orang yang pernah kurugikan.']],
  kabur: [['Pelajari jadwal penjaga', 'Aku menghafal langkah kaki mereka tiap malam.'], ['Kumpulkan barang yang dibutuhkan', 'Satu sendok, satu seprai, dan banyak kesabaran.'], ['Cari orang dalam', 'Seseorang mengangguk pelan di ruang makan.']]
};
