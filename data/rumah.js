/* Data fitur RUMAH. Harga dalam rupiah, dikalikan indeks harga ekonomi di logika. */
window.DATA = window.DATA || {};
DATA.rumah = {
  // id: [nama, suasana, pekerjaan tetangga, jumlah tetangga, bonus nyaman]
  lingkungan: {
    kampung: ['Gang kampung', 'Ramai dan akrab, sering kerja bakti', ['Ibu warung', 'Tukang bengkel', 'Pensiunan guru', 'Mahasiswa', 'Pedagang bakso'], 4, 0],
    kompleks: ['Kompleks perumahan', 'Tenang, jalannya rapi', ['Pegawai bank', 'Guru SMA', 'Ketua RT', 'Perawat', 'Pemilik toko'], 3, 3],
    kota: ['Apartemen tengah kota', 'Dekat ke mana-mana, tetangga cuek', ['Desainer', 'Dokter muda', 'Pegawai startup', 'Fotografer'], 3, 2],
    elite: ['Kawasan elite', 'Sepi, asri, dan aman', ['Pengusaha', 'Pengacara', 'Artis', 'Diplomat'], 3, 6],
    gunung: ['Pegunungan Roh', 'Qi melimpah, tetangganya para pertapa', ['Pertapa tua', 'Peracik pil', 'Penjaga kuil', 'Pemburu herba'], 3, 5]
  },
  // id, nama, sewa/tahun, lingkungan, daya tampung perabot, ruang bawaan, nyaman dasar, keterangan
  sewa: [
    ['kos', 'Kamar kos', 8e6, 'kampung', 3, { kamar: 1 }, 14, 'Satu kamar, kamar mandi bersama'],
    ['petak', 'Kontrakan petak', 20e6, 'kampung', 6, { kamar: 1, dapur: 1, mandi: 1 }, 20, 'Kecil tapi punya dapur sendiri'],
    ['studio', 'Apartemen studio', 48e6, 'kota', 8, { kamar: 1, dapur: 1, mandi: 1, kerja: 1 }, 25, 'Ada pojok kerja dengan pemandangan kota'],
    ['kontrak', 'Rumah kontrakan', 96e6, 'kompleks', 12, { kamar: 2, dapur: 1, mandi: 1, tamu: 1, taman: 1 }, 28, 'Rumah utuh dengan halaman kecil'],
    ['penthouse', 'Penthouse', 720e6, 'elite', 18, { kamar: 3, dapur: 2, mandi: 3, tamu: 3, kerja: 2 }, 36, 'Lantai teratas, lift pribadi']
  ],
  // nama barang di toko: [lingkungan, daya tampung, ruang bawaan, nyaman dasar]
  milik: {
    'Rumah': ['kompleks', 14, { kamar: 1, dapur: 1, mandi: 1, tamu: 1, taman: 1 }, 30],
    'Vila di Pegunungan Roh': ['gunung', 16, { kamar: 1, dapur: 1, mandi: 1, taman: 2, latih: 1 }, 32],
    'Apartemen Mewah': ['elite', 18, { kamar: 2, dapur: 2, mandi: 2, tamu: 2, kerja: 1 }, 34]
  },
  // rumah orang tua per tingkat ekonomi keluarga: [lingkungan], [nyaman dasar]
  ortu: [['kampung', 'kompleks', 'elite', 'elite'], [22, 29, 36, 38]],
  tingkat: ['Belum ada', 'Sederhana', 'Bagus', 'Mewah'],
  // id, nama, ikon, efek, biaya tingkat 1-3
  ruang: [
    ['kamar', 'Kamar tidur', 'hourglass', 'Tidur nyenyak: sehat +1 per tingkat tiap tahun', [20e6, 60e6, 180e6]],
    ['dapur', 'Dapur', 'cauldron', 'Masak sendiri: biaya hidup −4% per tingkat', [25e6, 70e6, 200e6]],
    ['mandi', 'Kamar mandi', 'fish', 'Rumah lebih lama bersih', [15e6, 50e6, 150e6]],
    ['tamu', 'Ruang tamu', 'heart', 'Pesta lebih meriah, hubungan naik lebih banyak', [25e6, 75e6, 220e6]],
    ['kerja', 'Ruang kerja', 'book', 'Kinerja kerja +2 per tingkat tiap tahun', [25e6, 80e6, 240e6]],
    ['taman', 'Taman', 'herb', 'Bahagia +1 per tingkat tiap tahun', [15e6, 50e6, 160e6]],
    ['latih', 'Ruang meditasi', 'lotus', 'Kultivasi +4% per tingkat', [50e6, 180e6, 600e6]]
  ],
  // id, nama, harga, nyaman, ruang yang dibutuhkan, efek, keterangan efek, ikon
  perabot: [
    ['tanaman', 'Tanaman hias', 5e5, 2, null, 'hap', 'Bahagia +1/th', 'herb'],
    ['kasur', 'Kasur busa', 2e6, 4, 'kamar', null, '', 'house'],
    ['bantal', 'Bantal meditasi', 3e6, 2, null, 'qi', 'Kultivasi +2%', 'lotus'],
    ['lemari', 'Lemari pakaian', 4e6, 3, 'kamar', null, '', 'gate'],
    ['rak', 'Rak buku penuh', 6e6, 4, null, 'sma', 'Cerdas +1/th', 'book'],
    ['akuarium', 'Akuarium', 7e6, 4, null, 'hap', 'Bahagia +1/th', 'fish'],
    ['ac', 'Pendingin ruangan', 8e6, 6, null, null, '', 'bolt'],
    ['konsol', 'Konsol game', 9e6, 5, null, 'game', 'Keahlian game +2/th', 'dice'],
    ['meja', 'Meja kerja ergonomis', 9e6, 4, 'kerja', 'perf', 'Kinerja kerja +2/th', 'scroll'],
    ['kulkas', 'Kulkas dan kompor', 10e6, 5, 'dapur', 'hidup', 'Biaya hidup −3%', 'cauldron'],
    ['sofa', 'Sofa empuk', 12e6, 6, 'tamu', null, '', 'heart'],
    ['tv', 'Televisi besar', 15e6, 6, 'tamu', 'hap', 'Bahagia +1/th', 'phone'],
    ['fitness', 'Alat fitness', 18e6, 3, null, 'hea', 'Sehat +1/th', 'gym'],
    ['lukisan', 'Lukisan', 20e6, 6, 'tamu', null, '', 'kuas'],
    ['ranjang', 'Ranjang premium', 25e6, 9, 'kamar', 'hea', 'Sehat +1/th', 'crown'],
    ['piano', 'Piano', 60e6, 7, 'tamu', 'music', 'Keahlian musik +2/th', 'music'],
    ['formasi', 'Formasi pengumpul qi', 2e9, 8, 'latih', 'qi2', 'Kultivasi +12%', 'yin']
  ],
  jasa: [
    ['art', 'Asisten rumah tangga', 30e6, 'Rumah selalu bersih', 'herb'],
    ['kebun', 'Tukang kebun', 20e6, 'Kondisi rumah turun lebih lambat', 'herb']
  ],
  asuransi: .003,
  sewakan: .045
};
