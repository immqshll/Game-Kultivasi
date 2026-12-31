/* ============================================================
   ORGANISASI GELAP & PASAR GELAP. Dipakai fitur/perkumpulan.js dan fitur/pasar.js. Semua kelompok, tempat, dan barang fiktif.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.perkumpulan = {
  // kelompok: nama, ikon, usaha, nama minimal, ranah, keistimewaan
  kelompok: {
    payung: ['Payung Hitam', 'jubah', 'Barang antik tanpa surat', 5, 0, 'Upah tugas +20%'],
    dermaga: ['Serikat Dermaga Tua', 'ship', 'Peti yang tidak pernah tercatat', 10, 0, 'Lebih mudah menguasai wilayah'],
    dadu: ['Rumah Dadu Miring', 'dice', 'Meja permainan di ruang bawah tanah', 15, 0, 'Hasil wilayah +20%'],
    merah: ['Bayang Merah', 'yin', 'Artefak roh curian', 20, 2, 'Setiap tugas juga memberi batu roh']
  },
  pangkat: ['Pesuruh', 'Anggota', 'Kepala jalan', 'Kapten wilayah', 'Tangan kanan', 'Ketua'], butuh: [0, 18, 36, 56, 76, 90],
  wilayah: { pasar: ['Pasar Lama', 1, [58, 70]], dermaga: ['Dermaga', 1.4, [262, 84]], stasiun: ['Stasiun', 1.1, [150, 36]], kota: ['Kota Tua', 1.2, [112, 96]], lampu: ['Jalan Lampu', 1.6, [204, 58]], sungai: ['Pinggir Sungai', .8, [180, 108]] },
  tugas: {
    antar: ['Mengantar titipan', 'motor', 'Mini-game ketepatan', 6, 5, -2], jaga: ['Menjaga gang semalaman', 'moon', 'Satu situasi', 5, 3, -1], tagih: ['Menagih janji', 'scroll', 'Satu situasi', 8, 6, -4], damai: ['Menengahi pertikaian', 'jabat', 'Satu situasi', 9, 1, 1]
  },
  cerita: {
    jaga: [['Dua anak kabur dari rumah dan tidur di gang yang kujaga.', ['Beri makan, lalu antar pulang diam-diam', 'Biarkan mereka tidur', 'Usir mereka']], ['Mobil patroli lewat untuk ketiga kalinya.', ['Pura-pura memperbaiki sepeda dan menyapa', 'Bersembunyi', 'Berlari']]],
    tagih: [['Pemilik warung belum bisa menepati janjinya. Anaknya sakit.', ['Beri waktu tiga bulan, dan tanggung alasannya di depan kapten', 'Minta separuhnya', 'Ambil kursinya']], ['Orang yang kutagih ternyata teman sekolahku.', ['Bicara berdua, dan cari jalan tengah', 'Pura-pura tidak kenal', 'Mempermalukannya']]],
    damai: [['Dua kelompok berebut satu sudut jalan.', ['Bagi waktunya, dan minta keduanya bersalaman', 'Undi dengan koin', 'Ambil sudut itu untuk kami']], ['Seseorang membalik meja di tengah perundingan.', ['Dirikan lagi mejanya, lalu lanjut bicara pelan', 'Menunggu semua tenang', 'Membalik meja satunya']]]
  },
  aturan: { keras: ['Tangan besi', 'Hasil +25%, hormat −6, karma −5, kecurigaan +6', 1.25, -6, -5, 6], biasa: ['Seperti biasa', 'Tidak ada perubahan', 1, 0, 0, 0], santun: ['Jangan sakiti warga', 'Hasil −20%, hormat +2, karma +2, kecurigaan −6', .8, 2, 2, -6] },
  hasil: 2.6e8, upah: 5e6, pamit: 3e7
};
DATA.pasar = {
  // barang: nama, ikon, harga dasar, gejolak, risiko razia, keterangan, ranah (0 = rupiah, >0 = batu roh)
  barang: {
    rempah: ['Rempah tanpa cap', 'herb', 1.6e6, .5, 1, 'Ringan, wangi, dan gampang disita', 0], arloji: ['Arloji tiruan halus', 'hourglass', 4e6, .3, 2, 'Jarumnya sehalus aslinya, kadang lebih tepat', 0], kain: ['Kain kuno tanpa surat', 'jubah', 1.4e7, .4, 3, 'Tidak ada yang mau bilang dari mana', 0], patung: ['Patung dari kapal karam', 'temple', 4.5e7, .5, 5, 'Masih ada karang di telinganya', 0],
    pecahan: ['Pecahan artefak roh', 'pecahan', 70, .55, 3, 'Berdengung kalau didekatkan ke telinga', 1], telur: ['Telur binatang roh', 'telur', 320, .65, 6, 'Hangat, dan sesekali bergerak', 3]
  },
  gudang: [[10, 0], [22, 4e7], [45, 1.6e8]], palsu: 20, sewa: 2e6,
  kotak: [['Kotak kayu berpaku miring', 'Paku barunya di kayu lama. Aneh.', .8], ['Kotak timah yang dingin', 'Beratnya tidak wajar untuk ukurannya.', 1.3], ['Kotak sepatu diikat tali rafia', 'Penjualnya tersenyum terlalu lebar.', .5], ['Peti kecil beraroma dupa', 'Ada goresan nama yang dihapus.', 1.5], ['Kaleng biskuit berkarat', 'Bunyinya seperti koin, atau baut.', .7]],
  khusus: { pil: ['Pil Darah Pinjaman', 'pill', 180, 'Qi sangat besar · sehat −18 · membuat ketagihan', 1], arak: ['Arak Seribu Wajah', 'cauldron', 2.5e7, 'Kecurigaan polisi −25, karena tak ada yang ingat wajahku', 0], bocoran: ['Kabar bocoran', 'surat', 1.8e7, 'Pengintaian untuk aksi besar +1', 0] }
};
