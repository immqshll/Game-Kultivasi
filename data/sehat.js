/* Data fitur KESEHATAN. Harga dikali indeks harga ekonomi. Angka di sini aturan permainan, bukan saran medis. */
window.DATA = window.DATA || {};
DATA.sehat = {
  bugar: [['kuat', 'Kekuatan', '#ef4444'], ['jantung', 'Daya tahan', '#3b82f6'], ['lentur', 'Kelenturan', '#a855f7']],
  // id, nama, ikon, umur min, biaya, efek bugar, efek lain, cerita
  latihan: [
    ['lari', 'Lari', 'gym', 7, 0, { jantung: 9 }, { hap: 1 }, 'Napasku memburu, tapi kakiku terus melangkah.'],
    ['beban', 'Angkat beban', 'gym', 15, 3e5, { kuat: 10 }, { loo: 1 }, 'Satu hitungan lagi. Selalu satu hitungan lagi.'],
    ['yoga', 'Yoga', 'lotus', 8, 2e5, { lentur: 9, kuat: 2 }, { hap: 2 }, 'Tubuhku melipat dengan cara yang tidak kukira bisa.'],
    ['renang', 'Renang', 'fish', 6, 2e5, { jantung: 6, lentur: 4 }, { hap: 1 }, 'Air dingin, pikiran jernih.'],
    ['senam', 'Senam bersama warga', 'music', 6, 0, { jantung: 4, lentur: 4 }, { hap: 2 }, 'Gerakanku selalu telat satu ketukan. Tidak ada yang peduli.'],
    ['sepeda', 'Bersepeda', 'motor', 8, 1e5, { jantung: 7, kuat: 3 }, { hap: 1 }, 'Tanjakan terakhir hampir membuatku menyerah.']
  ],
  makan: [['Seadanya', 0, 30, {}, 'Mi instan, gorengan, apa saja yang ada'], ['Gizi seimbang', 6e6, 80, {}, 'Sayur, buah, dan masakan rumah'], ['Tinggi protein', 1e7, 70, { kuat: 3 }, 'Cocok untuk yang rajin angkat beban'], ['Diet ketat', 4e6, 50, { loo: 2, hap: -2 }, 'Badan ringan, hati sering lapar']],
  tidur: [['Begadang', 25, { perf: 3, hap: -2 }, 'Kerja lebih banyak, tubuh menagih belakangan'], ['Cukup', 80, {}, 'Tujuh sampai delapan jam'], ['Banyak istirahat', 90, { perf: -2, hap: 1 }, 'Tubuh pulih, pekerjaan sedikit tertinggal']],
  // penyakit: nama (sama dengan daftar lama), gejala, faktor risiko, bisa operasi
  penyakit: {
    'diabetes': ['Aku sering haus dan cepat lelah.', ['gizi', 'umur'], 0],
    'asma': ['Napasku berbunyi setiap malam.', ['rumah', 'jantung'], 0],
    'hipertensi': ['Kepalaku sering berat di pagi hari.', ['stres', 'tidur', 'gizi'], 0],
    'penyakit jantung': ['Dadaku sesak setelah naik tangga.', ['jantung', 'stres', 'umur'], 1],
    'tifus kronis': ['Demamku datang dan pergi.', ['rumah', 'gizi'], 0],
    'radang sendi': ['Lututku nyeri saat bangun tidur.', ['lentur', 'umur'], 1]
  },
  faktor: { gizi: 'pola makan', umur: 'usia', rumah: 'kebersihan rumah', jantung: 'daya tahan', stres: 'stres kerja', tidur: 'kurang tidur', lentur: 'kelenturan' },
  // terapi: nama, biaya per tahun, pemulihan, efek, keterangan
  terapi: [['Obat rutin', 4e6, 22, {}, 'Pelan tapi murah'], ['Terapi intensif', 22e6, 45, { hap: -2 }, 'Lebih cepat, jadwalnya padat'], ['Operasi', 12e7, 80, { hea: -8 }, 'Hanya untuk penyakit tertentu yang sudah tahap 2']],
  tahap: ['', 'ringan', 'sedang', 'berat'],
  asuransi: [['Tanpa asuransi', 0, 0], ['Asuransi dasar', 3e6, .5], ['Asuransi lengkap', 1e7, .85]],
  cek: 25e5
};
