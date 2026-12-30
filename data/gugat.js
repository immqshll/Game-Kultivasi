/* ============================================================
   GUGATAN HUKUM (perdata). Dipakai fitur/gugat.js. Semua lembaga dan perusahaan fiktif.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.gugat = {
  daftar: 5e6, aksi: 3, ahli: 12e6,
  // jenis perkara: nama, ikon, tuntutan dasar, bukti awal, kekuatan lawan [min, maks], lawan, cerita, batu roh?
  jenis: {
    produk: ['Barang cacat', 'gate', 6e7, 25, [35, 55], ['Toko Serba Kilat', 'Pabrik Jempol Emas', 'Bengkel Tiga Roda'], 'Barangnya rusak jauh sebelum waktunya, dan garansinya "sedang libur".'],
    phk: ['PHK sepihak', 'palu', 1.5e8, 30, [40, 65], ['Bagian personalia kantor lamaku'], 'Surat pemberhentian datang tanpa pesangon yang benar.'],
    nama: ['Pencemaran nama baik', 'toa', 2e8, 20, [35, 60], ['Akun Gosip Tengah Malam', 'Tabloid Kata Orang'], 'Berita itu bohong, dan sudah dibaca satu juta orang.'],
    rumah: ['Sengketa batas rumah', 'house', 9e7, 28, [30, 55], ['Tetangga sebelah', 'Pengembang Bukit Rata'], 'Pagar mereka bergeser satu meter, setiap tahun.'],
    medis: ['Salah penanganan medis', 'cross', 2.5e8, 18, [45, 70], ['Klinik Senyum Lebar'], 'Aku diobati untuk penyakit yang tidak pernah kupunya.'],
    urat: ['Sengketa urat roh', 'yin', 400, 25, [40, 65], ['Sekte Batu Pinjaman', 'Klan Air Keruh'], 'Mereka mengalirkan urat roh di bawah halamanku tanpa izin.', 1]
  },
  tuntut: { simbolis: ['Permintaan maaf', .15, 14, 'Uang kecil, karma +3'], wajar: ['Ganti rugi wajar', 1, 0, 'Sesuai kerugian'], tinggi: ['Tuntutan besar', 2.2, -14, 'Lebih sulit dimenangkan'] },
  wakil: [['Membela diri sendiri', 0, 0], ['Pengacara langganan', 1e7, 0], ['Firma Hukum Tiga Menara', 7e7, 24]],
  saksi: [
    ['Saksi bersedia bicara, tapi takut namanya disebut.', ['Jelaskan perlindungan saksi, dan temani dia', 'Minta keterangan tertulis saja', 'Mendesaknya sampai setuju']],
    ['Dua saksi mengingat tanggal yang berbeda.', ['Cocokkan dengan foto dan struk belanja', 'Pilih yang paling yakin', 'Minta mereka menyamakan cerita']],
    ['Saksi meminta uang untuk bicara.', ['Tolak dengan sopan, dan cari saksi lain', 'Ganti ongkos perjalanannya saja', 'Bayar saja']]
  ],
  sidang: [
    ['Lawan menunjukkan dokumen yang belum pernah kulihat.', ['Minta waktu memeriksa keasliannya', 'Membantah langsung', 'Bilang itu tidak penting']],
    ['Hakim bertanya apa kerugianku yang sebenarnya.', ['Rinci angkanya, lalu ceritakan akibatnya pada hidupku', 'Sebut angkanya saja', 'Bilang tidak ternilai']],
    ['Pengacara lawan memancing emosiku.', ['Tarik napas, dan jawab pertanyaannya saja', 'Diam', 'Membalas dengan nada tinggi']],
    ['Kata-kata penutup.', ['Minta keadilan, bukan balas dendam', 'Berterima kasih, lalu duduk', 'Menunjuk wajah lawan']]
  ],
  // tuntutan terhadapku: [alasan, syarat, tuntutan]
  dituntut: [['Seorang pelanggan jatuh di depan usahaku.', 'biz', 8e7], ['Seseorang mengaku unggahanku merugikannya.', 'tenar', 1.2e8], ['Kendaraanku menyerempet pagar orang, katanya.', 'mobil', 4e7], ['Mantan rekan kerja menuduhku mengambil idenya.', 'kerja', 6e7]],
  peluangDituntut: 3
};
