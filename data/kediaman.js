/* Data fitur KEDIAMAN: 6 ruang, benih, dan tempa pusaka roh */
window.DATA = window.DATA || {};
DATA.kediaman = {
  // batas tingkat: dunia fana / tanpa kediaman abadi = 3, lalu menurut kediaman terbaik (urutan CAVES)
  batas: [4, 6, 7, 8, 10], fana: 3,
  // biaya naik ke tingkat 1..10: [batu roh, bahan, jumlah]
  naik: [[100], [400], [1200], [15000, 'sutra', 3], [40000, 'bijih', 4], [1e5, 'bulu', 5], [3e5, 'mutiara', 6], [8e5, 'pecahan', 7], [2e6, 'kristal', 8], [5e6, 'kristal', 12]],
  ruang: [
    { id: 'med', n: 'Ruang meditasi', ic: 'lotus', bg: '#ddd6fe', d: 'Qi +4% tiap tingkat.' }, { id: 'keb', n: 'Kebun', ic: 'herb', bg: '#bbf7d0', d: 'Petak bertambah tiap dua tingkat, hasil panen +10% tiap tingkat.' }, { id: 'tun', n: 'Tungku pil', ic: 'cauldron', bg: '#fde68a', d: 'Api lebih mudah diatur dan risiko gosong berkurang.' },
    { id: 'ben', n: 'Bengkel', ic: 'sword', bg: '#e2e8f0', d: 'Tempaan lebih mudah berhasil.' }, { id: 'kan', n: 'Kandang', ic: 'beast', bg: '#fed7aa', d: 'Menampung 2 sampai 8 binatang roh.' }, { id: 'har', n: 'Ruang harta', ic: 'stone', bg: '#99f6e4', d: 'Tempat memajang pusaka. Satu pajangan tiap dua tingkat.' }
  ],
  // [kode, nama, tahun, kelipatan harga, penjelasan, khusus abadi]
  benih: [['herba', 'Benih herba roh', 1, .5, 'Herba'], ['ginseng', 'Ginseng seratus tahun', 2, 1.5, 'Herba tiga kali lebih banyak'], ['teratai', 'Teratai qi', 3, 4, 'Pil Pengumpul Qi'], ['awan', 'Benih awan', 2, 6, 'Bahan khas wilayah', 1]],
  mutu: ['Gagal', 'Biasa', 'Bagus', 'Sempurna'],
  angkat: [['Angkat sekarang', 'Aman, tanpa tambahan mutu', 0, 0], ['Tunggu sebentar', 'Mutu +15', 15, 15], ['Tunggu lama', 'Mutu +30', 30, 35]],
  pajang: [['tempur', 'Tempur +1%'], ['qi', 'Qi +2%'], ['batu', 'Batu roh tiap tahun']],
  bentuk: ['Pedang', 'Tombak', 'Kipas', 'Lonceng', 'Cermin', 'Zirah'],
  // kekuatan pusaka roh menurut bahannya
  roh: { maks: 3, jumlah: 6, biaya: 6, kuat: { sutra: .5, bijih: .6, bulu: .9, mutiara: 1.3, pecahan: 2, kristal: 3 } }
};
