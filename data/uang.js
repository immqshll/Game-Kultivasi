/* Data Keuangan. Logika di fitur/uang.js. Semua nominal ikut indeks harga ekonomi saat dihitung. */
window.DATA = window.DATA || {};
DATA.uang = {
  bank: 'Bank Nusa',
  // bunga tabungan per fase ekonomi [Booming, Stabil, Lesu, Resesi]
  bungaTab: [.035, .03, .025, .02],
  // deposito: [tenor (tahun), tambahan bunga di atas tabungan]
  deposito: [[1, .015], [3, .025], [5, .035]],
  // pinjaman: [kode, nama, bunga dasar/th, tenor (th), skor minimal, plafon (× penghasilan tahunan), keterangan]
  pinjaman: [
    ['kta', 'Kredit Tanpa Agunan', .12, 3, 600, 2, 'Pinjaman tunai, butuh penghasilan tetap'],
    ['usaha', 'Kredit Usaha', .10, 5, 580, 3, 'Untuk modal usaha, butuh usaha yang untung'],
    ['kpr', 'KPR / Kredit Kendaraan', .08, 15, 620, 8, 'Beli rumah atau kendaraan, uang muka 20%, aset jadi jaminan'],
    ['keluarga', 'Pinjam ke keluarga', 0, 3, 0, 0, 'Tanpa bunga, tapi telat bayar merusak hubungan'],
    ['rentenir', 'Rentenir', .6, 2, 0, 0, 'Selalu cair, bunganya mencekik']
  ],
  // barang yang bisa dibeli lewat KPR (nama di SHOP)
  kprBarang: ['Sepeda Motor', 'Mobil Keluarga', 'Mobil Sport', 'Rumah', 'Vila di Pegunungan Roh', 'Apartemen Mewah'],
  kartu: { skor: 620, limit: 3, bunga: .3, minimal: .1 }, // limit = 3 × gaji bulanan
  // saham fiktif: [kode, nama, sektor, harga awal, volatilitas, pertumbuhan/th, dividen/th]
  saham: [
    ['BNSA', 'Bank Nusa', 'bank', 4500, .14, .06, .04],
    ['TLAN', 'Telekomunikasi Andalas', 'infra', 3200, .12, .04, .05],
    ['TMBG', 'Tambang Mineral Timur', 'komoditas', 1800, .3, .03, .03],
    ['RTSJ', 'Ritel Sejahtera', 'konsumsi', 2500, .14, .05, .03],
    ['AWAN', 'Teknologi Awan', 'teknologi', 900, .38, .12, 0],
    ['CKRW', 'Properti Cakrawala', 'properti', 1200, .24, .05, .02],
    ['BNDA', 'Farmasi Bunda', 'farmasi', 2100, .1, .04, .04],
    ['SRYA', 'Energi Surya Raya', 'energi', 1500, .2, .07, .03],
    ['ROHA', 'Ramuan Roh Abadi', 'roh', 6000, .32, .06, .02]
  ],
  // pengaruh fase ekonomi per sektor [Booming, Stabil, Lesu, Resesi]
  sektor: {
    bank: [.06, .02, -.04, -.1], infra: [.04, .02, -.02, -.05], komoditas: [.08, 0, -.05, -.12], konsumsi: [.04, .02, 0, -.04],
    teknologi: [.12, .04, -.08, -.18], properti: [.08, .02, -.06, -.14], farmasi: [.02, .02, .03, .04], energi: [.05, .02, -.02, -.06], roh: [0, 0, 0, 0]
  },
  namaSektor: { bank: 'Perbankan', infra: 'Infrastruktur', komoditas: 'Tambang', konsumsi: 'Konsumsi', teknologi: 'Teknologi', properti: 'Properti', farmasi: 'Farmasi', energi: 'Energi', roh: 'Herba roh (ikut kelangkaan herba roh)' },
  prospek: [[.08, 'Cerah', '#22c55e'], [-.02, 'Biasa', '#3b82f6'], [-9, 'Suram', '#ef4444']],
  // gaya hidup: [nama, pengali biaya hidup, bahagia/th, sehat/th, keterangan]
  gaya: [
    ['Hemat', .7, -3, -1, 'Masak sendiri, jarang jalan-jalan'],
    ['Normal', 1, 0, 0, 'Secukupnya'],
    ['Nyaman', 1.4, 3, 1, 'Makan enak, sesekali liburan'],
    ['Mewah', 2.2, 6, 1, 'Barang bermerek, restoran mahal · ketenaran +1/th']
  ],
  // pajak penghasilan progresif: [batas atas (sebelum indeks harga), tarif]
  pajak: { ptkp: 54e6, lapis: [[60e6, .05], [250e6, .15], [500e6, .25], [5e9, .3], [Infinity, .35]] },
  emas: 1e6 // harga awal per gram
};
