/* ============================================================
   KEBUN BINATANG. Dipakai fitur/kebun.js. Semua penghuninya hasil penyelamatan, bukan perburuan.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.kebun = {
  tanah: 2.8e8, umur: 21, lahan: 1.1e8, awal: 4, maks: 16,
  // satwa: nama, ruang, pakan setahun, pesona, kesukaan, gambar [warna, warna perut, telinga, moncong, pola], cerita, ranah (0 = biasa)
  satwa: {
    kancil: ['Kancil', 1, 3e6, 3, 'sunyi', ['#a8714a', '#f3e0c8', 'lancip', 'biasa', ''], 'Terjebak jerat di kebun timun', 0], merak: ['Merak', 1, 4e6, 5, 'lari', ['#2d7f9d', '#bfe6df', 'jambul', 'paruh', ''], 'Disita dari halaman rumah mewah', 0], penyu: ['Penyu', 1, 4e6, 4, 'air', ['#5f8f5a', '#e6e0b8', '', 'cangkang', ''], 'Terlilit jaring nelayan', 0], beruang: ['Beruang madu', 2, 9e6, 6, 'panjat', ['#3a3230', '#e8b15a', 'bulat', 'biasa', ''], 'Dipelihara dalam kandang sempit', 0],
    komodo: ['Komodo', 2, 1.1e7, 7, 'sunyi', ['#7d7a5c', '#cfc79a', '', 'lebar', 'tutul'], 'Diselundupkan di dalam koper', 0], orangutan: ['Orang utan', 2, 1.3e7, 8, 'panjat', ['#c0602c', '#f0c9a0', '', 'lebar', ''], 'Hutannya menjadi kebun', 0], harimau: ['Harimau', 3, 2e7, 10, 'lari', ['#e08a35', '#fff3dc', 'bulat', 'biasa', 'loreng'], 'Kakinya terluka karena perangkap', 0], gajah: ['Gajah', 4, 2.6e7, 11, 'air', ['#8e98a5', '#c9d0d8', 'lebar', 'belalai', ''], 'Tertinggal dari kawanannya', 0],
    rusa: ['Rusa Tanduk Kaca', 2, 1.2e7, 11, 'sunyi', ['#9fc7d8', '#f4fbff', 'tanduk', 'biasa', ''], 'Tanduknya retak karena suara petasan', 1], kura: ['Kura-Kura Gunung', 3, 1.5e7, 12, 'air', ['#4f7f6a', '#d8d2a8', '', 'cangkang', 'tutul'], 'Punggungnya sempat dikira bukit dan dibangun warung', 2], rubah: ['Rubah Lentera', 1, 1e7, 10, 'lari', ['#f0b04c', '#fff6e0', 'lancip', 'biasa', ''], 'Ekornya padam sejak kehilangan ibunya', 1], naga: ['Naga Kolam', 4, 4e7, 18, 'air', ['#3f8f87', '#c8f0dc', 'tanduk', 'lebar', 'tutul'], 'Dijual sebagai belut langka', 4]
  },
  suka: { air: ['Bermain air', 'eAir'], panjat: ['Memanjat', 'mount'], lari: ['Berlari bebas', 'bolt'], sunyi: ['Sudut sunyi', 'moon'] },
  bangunan: { klinik: ['Klinik satwa', 'cross', 'Kesejahteraan turun lebih lambat'], kolam: ['Kolam dan sungai kecil', 'eAir', 'Penyuka air lebih bahagia, pengunjung +8%'], hutan: ['Hutan mini', 'herb', 'Pemanjat dan penyuka sunyi lebih bahagia'], kelas: ['Rumah belajar', 'book', 'Pengunjung +12%, karma naik'] },
  tiket: { gratis: ['Gratis Senin', 2e4, 1.5], biasa: ['Biasa', 4e4, 1], mahal: ['Mahal', 8e4, .55] },
  selamat: [
    ['{n} mundur ke sudut dan mendesis.', ['Duduk di tanah, dan menunggu dia mendekat lebih dulu', 'Mengulurkan makanan pelan-pelan', 'Mendekat cepat dengan jaring']],
    ['Pemiliknya tidak mau melepas {n}.', ['Tunjukkan surat perlindungan satwa, dan tawarkan jenguk kapan saja', 'Menawar dengan uang', 'Membentaknya']],
    ['Hujan turun, dan {n} semakin lemah.', ['Selimuti dengan jaketku sambil memanggil dokter hewan', 'Menggendongnya ke mobil', 'Menunggu hujan reda']]
  ],
  acara: ['Seorang anak memberi nama pada semua ikan. Semuanya bernama Budi.', 'Seekor burung mencuri topi penjaga, dan mengembalikannya setelah semua orang tertawa.', 'Rombongan kakek-nenek duduk di depan kandang yang sama selama tiga jam. Mereka bilang di sana teduh.'],
  bintang: [[0, 'Halaman belakang'], [20, 'Taman kecil'], [40, 'Kebun yang dikenal'], [60, 'Kebanggaan kota'], [80, 'Rumah bagi yang langka']]
};
