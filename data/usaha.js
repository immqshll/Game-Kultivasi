/* Data Usaha. Logika di fitur/usaha.js.
   Indeks jenis sama dengan BIZ lama (0 Warung Kopi ... 4 Konglomerasi) supaya save lama tetap cocok.
   Harga & biaya ikut indeks harga ekonomi saat dihitung. */
window.DATA = window.DATA || {};
DATA.usaha = {
  // jenis: modal, stok (sebutan), basi (sisa stok yang rusak di akhir tahun), sewa dasar/th, utilitas/th, maks karyawan, cabang: biaya buka = modal × 0.6
  // produk: [nama, modal per unit, harga acuan, permintaan dasar per tahun]
  // peran: [nama, kapasitas penjualan Rp/th, gaji pasar/th, keterangan]
  jenis: [
    { n: 'Warung Kopi', modal: 50e6, stok: 'Stok bahan', basi: .5, sewa: 18e6, util: 6e6, maks: 6, ic: 'cauldron',
      produk: [['Kopi hitam', 4000, 10000, 7250], ['Es kopi susu', 8000, 20000, 8700], ['Teh manis', 2000, 6000, 5080], ['Roti bakar', 6000, 15000, 3620]],
      peran: [['Barista', 100e6, 22e6, 'Racik minuman'], ['Kasir', 120e6, 20e6, 'Layani pembayaran'], ['Manajer Toko', 80e6, 34e6, 'Restok otomatis tiap tahun']],
      up: [['Mesin espreso', 'q', 25e6, 'Kualitas +12'], ['Kursi & Wi-Fi nyaman', 't', 15e6, 'Pengunjung +12%'], ['Kasir digital', 'c', 10e6, 'Kapasitas layanan +15%'], ['Kontrak biji kopi petani', 'h', 20e6, 'Modal per unit −8%']],
      lok: [['Gang kecil', .6, .45], ['Pinggir jalan', 1, 1], ['Dekat kampus', 1.35, 1.6], ['Mal', 1.7, 3]] },
    { n: 'Toko Online', modal: 200e6, stok: 'Stok barang', basi: 0, sewa: 40e6, util: 20e6, maks: 8, ic: 'phone',
      produk: [['Kaos', 40000, 90000, 2180], ['Tas', 90000, 200000, 1020], ['Sepatu', 150000, 350000, 650], ['Aksesori', 15000, 45000, 3190]],
      peran: [['Admin Toko', 260e6, 40e6, 'Balas chat & proses pesanan'], ['Staf Gudang', 300e6, 36e6, 'Kemas & kirim'], ['Manajer Toko', 200e6, 70e6, 'Restok otomatis tiap tahun']],
      up: [['Foto produk profesional', 'q', 40e6, 'Kualitas +12'], ['Iklan marketplace permanen', 't', 60e6, 'Pengunjung +12%'], ['Sistem gudang', 'c', 50e6, 'Kapasitas layanan +15%'], ['Pabrik konveksi langganan', 'h', 80e6, 'Modal per unit −8%']],
      lok: [['Gudang di rumah', .7, .4], ['Gudang sewa', 1, 1], ['Gudang dekat ekspedisi', 1.3, 1.7], ['Gudang besar kota', 1.6, 2.8]] },
    { n: 'Restoran', modal: 1e9, stok: 'Stok bahan', basi: .7, sewa: 120e6, util: 50e6, maks: 12, ic: 'cauldron',
      produk: [['Nasi goreng', 12000, 30000, 17400], ['Ayam bakar', 20000, 45000, 13050], ['Sop buntut', 45000, 95000, 5800], ['Es campur', 6000, 18000, 11600]],
      peran: [['Koki', 220e6, 50e6, 'Masak pesanan'], ['Pelayan', 260e6, 35e6, 'Layani meja'], ['Manajer Restoran', 180e6, 90e6, 'Restok otomatis tiap tahun']],
      up: [['Koki bintang tamu', 'q', 150e6, 'Kualitas +12'], ['Renovasi interior', 't', 200e6, 'Pengunjung +12%'], ['Dapur modern', 'c', 180e6, 'Kapasitas layanan +15%'], ['Kebun sayur sendiri', 'h', 250e6, 'Modal per unit −8%']],
      lok: [['Pinggiran kota', .7, .5], ['Jalan raya', 1, 1], ['Kawasan wisata', 1.4, 1.8], ['Pusat kota', 1.8, 3]] },
    { n: 'Startup Teknologi', modal: 5e9, stok: 'Kapasitas server', basi: 1, sewa: 400e6, util: 250e6, maks: 20, ic: 'phone',
      produk: [['Langganan Basic', 20000, 50000, 52200], ['Langganan Pro', 60000, 150000, 20300], ['Paket Bisnis', 300000, 900000, 3340], ['Proyek kustom', 5e6, 15e6, 80]],
      peran: [['Programmer', 700e6, 150e6, 'Kembangkan aplikasi'], ['Customer Success', 900e6, 90e6, 'Jaga pelanggan'], ['CTO', 500e6, 400e6, 'Atur kapasitas server otomatis']],
      up: [['Fitur AI unggulan', 'q', 800e6, 'Kualitas +12'], ['Kampanye pemasaran nasional', 't', 1e9, 'Pengguna +12%'], ['Infrastruktur cloud', 'c', 700e6, 'Kapasitas layanan +15%'], ['Kontrak server jangka panjang', 'h', 900e6, 'Modal per unit −8%']],
      lok: [['Ruko kecil', .7, .4], ['Coworking space', 1, 1], ['Gedung perkantoran', 1.3, 1.8], ['Kawasan teknologi', 1.6, 3]] },
    { n: 'Konglomerasi', modal: 100e9, stok: 'Kapasitas produksi', basi: .3, sewa: 3e9, util: 2e9, maks: 15, ic: 'bars',
      produk: [['Unit properti', 600e6, 1e9, 58], ['Waralaba ritel', 2e6, 3.2e6, 13050], ['Kontrak iklan media', 50e6, 110e6, 410], ['Proyek energi', 1e9, 1.6e9, 32]],
      peran: [['Direktur Divisi', 12e9, 1.5e9, 'Pimpin divisi'], ['Staf Ahli', 8e9, 600e6, 'Analisis & operasi'], ['CEO Grup', 10e9, 3e9, 'Restok otomatis tiap tahun']],
      up: [['Riset & pengembangan', 'q', 5e9, 'Kualitas +12'], ['Merek nasional', 't', 8e9, 'Permintaan +12%'], ['Digitalisasi grup', 'c', 6e9, 'Kapasitas layanan +15%'], ['Integrasi rantai pasok', 'h', 10e9, 'Modal per unit −8%']],
      lok: [['Kota kecil', .7, .5], ['Kota besar', 1, 1], ['Ibu kota', 1.3, 1.8], ['Kantor pusat regional Asia', 1.6, 3]] }
  ],
  namaUsaha: {
    0: ['Kopi Senja', 'Kopi Kenangan Lama', 'Warkop Bahagia', 'Kopi Pojok', 'Kopi Tetangga'],
    1: ['Lapak Ceria', 'Toko Serba Gaya', 'Gaya Kita Store', 'Barang Bagus', 'Pilih Sendiri'],
    2: ['Rumah Makan Selera', 'Dapur Nusantara', 'Warung Bu Tini', 'Resto Sambal Juara', 'Meja Makan'],
    3: ['Aplikasi Kita', 'Satu Klik', 'Teknologi Awan', 'Cepat.id', 'Solusi Pintar'],
    4: ['Grup Nusantara Raya', 'Cakrawala Holding', 'Garuda Grup', 'Mandala Corp', 'Samudra Group']
  },
  // promosi: [nama, biaya (× modal jenis), kesadaran +, keterangan]
  promosi: [
    ['Sebar brosur', .02, 8, 'Murah, efek kecil'],
    ['Iklan media sosial', .06, 16, 'Lebih kuat kalau aku terkenal'],
    ['Diskon besar seminggu', .04, 12, 'Reputasi +3, menarik pembeli baru'],
    ['Endorse influencer', .15, 30, 'Mahal, efek besar. Gratis kalau temanku influencer'],
    ['Promosi di kanalku sendiri', 0, 0, 'Pakai pengikut kanal videoku (fitur pekerjaan)']
  ],
  pemasok: ['CV Sumber Rejeki', 'PT Tani Makmur', 'UD Maju Bersama', 'PT Distribusi Jaya', 'CV Berkah Abadi'],
  // skenario: [situasi, [terbaik, lumayan, buruk]]
  skenario: {
    nego: [
      ['Pemasok mau menaikkan harga 10%.', ['Tunjukkan data belanja rutin & minta kontrak setahun', 'Terima tapi minta bonus barang', 'Ancam pindah pemasok tanpa alasan']],
      ['Pemasok menawarkan diskon kalau beli dalam jumlah besar.', ['Hitung dulu kebutuhan dan ambil yang cukup', 'Ambil jumlah besar sekalian', 'Tolak tanpa melihat angkanya']],
      ['Kiriman pemasok telat dua hari.', ['Bicarakan baik-baik & sepakati denda keterlambatan', 'Maklumi saja', 'Marah-marah di telepon']]
    ],
    rapat: [
      ['Karyawan mengeluh jadwal kerja terlalu padat.', ['Atur ulang jadwal bergilir & dengarkan usulan mereka', 'Janji akan dipikirkan', 'Bilang yang tidak suka silakan keluar']],
      ['Ada karyawan yang sering telat.', ['Ajak bicara empat mata, cari tahu penyebabnya', 'Tegur di depan semua orang', 'Abaikan saja']],
      ['Penjualan turun, semangat tim ikut turun.', ['Tetapkan target kecil bersama & beri penghargaan', 'Minta semua kerja lebih keras', 'Salahkan tim']]
    ],
    toko: [
      ['Pelanggan komplain pesanan salah.', ['Minta maaf, ganti pesanan, beri voucher', 'Ganti pesanannya saja', 'Bilang itu salah pelanggan']],
      ['Pelanggan minta menu yang tidak ada.', ['Catat sebagai ide produk baru', 'Bilang tidak ada', 'Diam saja']],
      ['Antrean panjang saat jam ramai.', ['Turun tangan membantu & buka jalur tambahan', 'Minta pelanggan bersabar', 'Biarkan saja']]
    ]
  }
};
