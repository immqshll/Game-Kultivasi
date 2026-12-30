/* Data fitur BELANJA. Semua merek fiktif. Harga barang dikalikan indeks harga ekonomi, kecuali kendaraan & properti. */
window.DATA = window.DATA || {};
DATA.belanja = {
  // id, nama, ikon, warna, umur minimal, pekerjaan penjual, keterangan, bisa dicicil
  toko: [
    ['super', 'Supermarket', 'cauldron', '#bbf7d0', 6, 'Kasir senior', 'Makanan, vitamin, dan kebutuhan harian', 0],
    ['baju', 'Toko pakaian', 'crown', '#fbcfe8', 8, 'Penata gaya', 'Baju, sepatu, jas, dan tas', 1],
    ['elek', 'Toko elektronik', 'phone', '#bfdbfe', 8, 'Teknisi toko', 'HP, laptop, kamera, jam pintar', 1],
    ['furnitur', 'Toko furnitur', 'house', '#fed7aa', 15, 'Pengrajin kayu', 'Perabot untuk menambah kenyamanan rumah', 0],
    ['dealer', 'Dealer kendaraan', 'car', '#fde68a', 17, 'Sales kendaraan', 'Motor dan mobil baru', 1],
    ['properti', 'Agen properti', 'mount', '#ddd6fe', 18, 'Agen properti', 'Rumah, vila, apartemen, pulau', 0],
    ['mewah', 'Butik barang mewah', 'ring', '#fde68a', 18, 'Konsultan butik', 'Jam, tas, perhiasan, kapal, jet', 1],
    ['bekas', 'Toko barang bekas', 'hourglass', '#e5e7eb', 8, 'Pemilik toko loak', 'Murah, tapi periksa dulu kondisinya', 0]
  ],
  // toko: [nama merek, kualitas 1-3, pengali harga]
  merek: {
    super: [['Hematku', 1, 1], ['Pilihan Dapur', 2, 1.8], ['Organika', 3, 3]],
    baju: [['Rakjat', 1, 1], ['Lentera', 2, 2.2], ['Maison Arunika', 3, 5]],
    elek: [['Kompak', 1, 1], ['Voltra', 2, 1.9], ['Zenitia', 3, 3.4]],
    dealer: [['Garda', 1, 1], ['Merapi Motor', 2, 1.4], ['Auralis', 3, 2]],
    mewah: [['Kencana', 2, 1], ['Mahadewi', 3, 2.2]]
  },
  kualitas: ['', 'Standar', 'Bagus', 'Premium'],
  // id, nama, slot, harga dasar, efek per tahun saat dipakai, ikon, aus per tahun
  barang: {
    baju: [
      ['kaos', 'Pakaian harian', 'baju', 400e3, { loo: 1 }, 'jubah', 22],
      ['pesta', 'Pakaian pesta', 'baju', 1.5e6, { loo: 1, hap: 1 }, 'crown', 16],
      ['jas', 'Setelan kerja', 'kerja', 2e6, { perf: 1 }, 'scroll', 14],
      ['lari', 'Sepatu lari', 'sepatu', 700e3, { hea: 1 }, 'gym', 26],
      ['formal', 'Sepatu kulit', 'sepatu', 900e3, { perf: 1 }, 'fist', 16],
      ['tas', 'Tas ransel', 'tas', 350e3, { sma: 1 }, 'book', 18]
    ],
    elek: [
      ['hp', 'HP', 'hp', 2.5e6, { hap: 1 }, 'phone', 22],
      ['laptop', 'Laptop', 'laptop', 7e6, { perf: 1, sma: 1 }, 'chart', 18],
      ['kamera', 'Kamera', 'kamera', 6e6, { kanal: 1 }, 'foto', 14],
      ['jamfit', 'Jam pintar', 'tangan', 1.5e6, { hea: 1 }, 'hourglass', 20],
      ['headset', 'Headset', 'telinga', 600e3, { hap: 1 }, 'music', 24],
      ['tablet', 'Tablet belajar', 'tablet', 4e6, { sma: 1 }, 'book', 18]
    ],
    mewah: [
      ['jamewah', 'Jam tangan mewah', 'tangan', 80e6, { fame: 1, hap: 1 }, 'hourglass', 3],
      ['tasmewah', 'Tas desainer', 'tas', 60e6, { loo: 1, fame: 1 }, 'gate', 5],
      ['kalung', 'Kalung berlian', 'leher', 250e6, { loo: 2, fame: 1 }, 'ring', 1],
      ['pena', 'Pena emas', 'pena', 30e6, { perf: 1 }, 'scroll', 4]
    ]
  },
  // barang habis pakai: id, nama, harga, efek sekali pakai, ikon, batas pakai per tahun, keterangan
  habis: [
    ['sayur', 'Paket sayur & buah', 300e3, { hea: 2 }, 'herb', 2, 'Sehat'],
    ['vitamin', 'Vitamin', 250e3, { hea: 1 }, 'pill', 1, 'Sehat'],
    ['camilan', 'Camilan', 100e3, { hap: 2 }, 'heart', 2, 'Bahagia'],
    ['kopi', 'Kopi bubuk', 150e3, { perf: 2 }, 'cauldron', 1, 'Kinerja kerja'],
    ['sabun', 'Perlengkapan bersih', 200e3, { keb: 12 }, 'fish', 2, 'Kebersihan rumah'],
    ['oleh', 'Bingkisan keluarga', 500e3, { kel: 2 }, 'heart', 1, 'Hubungan semua keluarga']
  ],
  // kendaraan dan barang besar memakai harga & nama dari daftar SHOP lama
  dealer: ['Sepeda Motor', 'Mobil Keluarga', 'Mobil Sport'],
  properti: ['Rumah', 'Vila di Pegunungan Roh', 'Apartemen Mewah', 'Pulau Pribadi'],
  mewahBesar: ['Kapal Pesiar', 'Jet Pribadi'],
  namaEfek: { loo: 'Rupawan', hap: 'Bahagia', hea: 'Sehat', sma: 'Cerdas', perf: 'Kinerja kerja', fame: 'Ketenaran', kanal: 'Pengikut kanal %', keb: 'Kebersihan rumah', kel: 'Hubungan keluarga' },
  // total belanja (juta, sebelum indeks harga): [batas, nama, diskon]
  langganan: [[0, 'Pembeli biasa', 0], [20e6, 'Pelanggan Perak', .03], [150e6, 'Pelanggan Emas', .06]],
  // menawar: [ucapan penjual, [terbaik, lumayan, buruk]]
  nego: [
    ['"Harganya sudah pas, Kak. Barangnya bagus."', ['Sebutkan harga pembanding dengan sopan', 'Minta potongan sedikit saja', 'Bilang barangnya jelek']],
    ['"Kalau kurang segitu saya rugi."', ['Tawarkan jadi pelanggan tetap', 'Diam sambil terlihat ragu', 'Tuduh dia berbohong']],
    ['"Ini stok terakhir, banyak yang mau."', ['Tetap tenang dan tanya bonusnya', 'Langsung setuju asal ada diskon', 'Pura-pura marah lalu pergi']],
    ['"Mau yang mana? Semuanya laku keras."', ['Tunjukkan sudah tahu spesifikasinya', 'Minta rekomendasi yang murah', 'Tawar seperlima harga']],
    ['"Bayarnya bagaimana, Kak?"', ['Bayar langsung hari ini kalau harganya cocok', 'Tanya apakah bisa kurang', 'Minta bawa dulu, bayar kapan-kapan']]
  ],
  bungaCicil: .12, tenorCicil: 3, garansiPlus: .1
};
