/* Data fitur ALAM RAHASIA. Urutan alam sama dengan daftar SECRET di index.html.
   alam: j = jenis musuh biasa, p = [nama penjaga, jenis], c = cerita persimpangan. Kelipatan hadiah (batu) memakai satuan 25 × 1,1^tingkat alam. */
window.DATA = window.DATA || {};
DATA.rahasia = {
  energi: 30, bonus: .1, rugi: .6, kabur: .15, otomatis: .4,
  kuat: { musuh: .4, pilihan: .62, penjaga: .8 },
  batu: { musuh: .13, pilihan: .28, segel: .13, harta: .2, penjaga: .38 },
  pintu: {
    musuh: ['Musuh', 'sword', '#fecaca'], pilihan: ['Musuh pilihan', 'skull', '#fca5a5'], segel: ['Segel', 'yin', '#ddd6fe'], harta: ['Ruang harta', 'stone', '#fde68a'], istirahat: ['Tempat istirahat', 'lotus', '#bbf7d0'], penjaga: ['Penjaga akhir', 'crown', '#fbcfe8']
  },
  segel: { kuis: 'Teka-teki di dinding', tepat: 'Mekanisme berputar', ingat: 'Urutan cahaya' },
  // tanda pada peti: bacalah baik-baik
  peti: {
    jebakan: ['Engselnya basah oleh cairan hijau', 'Ada tulang jari terjepit di tutupnya', 'Terdengar desis pelan dari dalam', 'Lantai di depannya sedikit lebih rendah', 'Tidak berdebu, seolah baru saja menutup sendiri', 'Lubang kecil berjajar di sisi depannya'],
    biasa: ['Kayunya lapuk dan ringan', 'Tutupnya sudah pernah dibuka orang', 'Catnya mengelupas, ukurannya kecil', 'Terikat tali biasa', 'Bekas peti perbekalan', 'Isinya bergemerincing pelan'],
    bagus: ['Segel lilinnya masih utuh', 'Terasa hangat dan berdengung lembut', 'Debu tebal menutupi ukiran naga', 'Cahaya tipis keluar dari celahnya', 'Kuncinya dari giok murni', 'Berat, dan berbau dupa kuno']
  },
  alam: [
    { j: ['binatang', 'racun'], p: ['Induk Serigala Roh', 'binatang'], c: ['Gua bercabang, dan udara hangat bertiup dari satu sisi.', 'Bekas cakaran di dinding makin tinggi.', 'Tulang-tulang kecil tersusun rapi di lantai.', 'Napas berat terdengar dari ujung lorong.'] },
    { j: ['bayangan', 'racun', 'binatang'], p: ['Rubah Kabut Seribu Wajah', 'bayangan'], c: ['Kabut membentuk wajah orang yang kukenal.', 'Jejak kakiku sendiri muncul di depanku.', 'Pohon-pohon bertukar tempat saat aku berkedip.', 'Kabut menipis. Seseorang sedang menungguku.'] },
    { j: ['batu', 'iblis', 'pendekar'], p: ['Jenderal Tanah Liat', 'batu'], c: ['Obor menyala sendiri satu per satu.', 'Barisan prajurit tanah liat menoleh bersamaan.', 'Peti-peti mati kosong berjajar di kedua sisi.', 'Pintu giok di depanku diukir dengan peringatan.'] },
    { j: ['pendekar', 'petir', 'batu'], p: ['Penjaga Istana Tanpa Kepala', 'pendekar'], c: ['Tangga istana melayang tanpa penyangga.', 'Musik pesta terdengar dari aula yang kosong.', 'Lukisan di dinding berganti saat kulewati.', 'Pintu aula takhta sudah setengah terbuka.'] },
    { j: ['iblis', 'racun', 'bayangan'], p: ['Ratu Iblis Jurang', 'iblis'], c: ['Api hijau menjilat tebing tanpa panas.', 'Suara memanggil namaku dari bawah.', 'Rantai sebesar pohon menjuntai ke kegelapan.', 'Kursi dari tulang berdiri di dasar jurang.'] },
    { j: ['es', 'petir', 'binatang'], p: ['Paus Bintang Mati', 'binatang'], c: ['Bangkai bintang mengapung seperti pulau hitam.', 'Permukaan laut memantulkan langit yang salah.', 'Sesuatu yang besar lewat tepat di bawahku.', 'Air laut surut dengan sendirinya.'] },
    { j: ['petir', 'pendekar', 'es'], p: ['Penjaga Celah', 'petir'], c: ['Langit robek seperti kain tua.', 'Waktu berjalan mundur selama tiga langkah.', 'Aku melihat diriku yang lebih tua, dan dia menggeleng.', 'Cahaya abadi menyilaukan dari ujung celah.'] },
    { j: ['batu', 'iblis', 'petir'], p: ['Dewa Purba yang Terlupa', 'batu'], c: ['Patung-patung dewa berlutut menghadap kekosongan.', 'Doa kuno masih bergema di antara pilar.', 'Altar ini masih hangat.', 'Mata patung terbesar terbuka perlahan.'] },
    { j: ['binatang', 'racun', 'bayangan'], p: ['Kera Pencuri Persik', 'binatang'], c: ['Harum persik membuat langkahku ringan.', 'Kulit persik berserakan, bekas pesta seseorang.', 'Ranting-ranting bergerak padahal tidak ada angin.', 'Pohon tertua berdiri di tengah kebun.'] },
    { j: ['iblis', 'petir', 'bayangan'], p: ['Pusaran yang Berpikir', 'petir'], c: ['Atas dan bawah bertukar tanpa memberi tahu.', 'Warna yang tidak punya nama mengalir di kakiku.', 'Pikiranku terdengar nyaring di sini.', 'Kekacauan mulai membentuk wajah.'] },
    { j: ['pendekar', 'batu', 'es'], p: ['Kaisar Abadi yang Terbaring', 'pendekar'], c: ['Nisan-nisan ini lebih tua dari langit.', 'Seribu pedang ditancapkan sebagai penghormatan.', 'Lilin makam menyala biru saat aku lewat.', 'Tutup peti di depanku bergeser.'] },
    { j: ['es', 'bayangan', 'binatang'], p: ['Penjaga Hulu', 'es'], c: ['Sungai mengalir ke atas menuju hari kemarin.', 'Aku melihat masa kecilku di permukaan air.', 'Tetesan air berhenti di udara.', 'Mata air pertama berkilau di balik kabut.'] },
    { j: ['bayangan', 'iblis', 'batu'], p: ['Yang Menunggu di Batas', 'bayangan'], c: ['Tidak ada cahaya, tapi aku bisa melihat.', 'Langkahku tidak lagi berbunyi.', 'Namaku terasa asing di sini.', 'Garis terakhir dunia terbentang di depanku.'] },
    { j: ['petir', 'iblis', 'es', 'pendekar'], p: ['Gema Dao Pertama', 'petir'], c: ['Setiap langkah melahirkan dunia kecil.', 'Aku mendengar kata pertama yang pernah diucapkan.', 'Semua jalan di sini menuju ke tengah.', 'Di pusatnya, sesuatu bertanya siapa aku.'] }
  ]
};
