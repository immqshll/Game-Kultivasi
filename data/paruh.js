/* ============================================================
   KERJA PARUH WAKTU. Dipakai fitur/paruh.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.paruh = {
  // kerja: [nama, ikon, umur, upah tiap giliran, lelah, mesin, param, keterangan, syarat {sma, r}, seragam/tempat]
  kerja: {
    kopi: ['Pelayan warung kopi', 'cauldron', 15, 2.6e6, 16, 'cerita', 'kopi', 'Mengantar pesanan dan mendengar curhat', {}, 'Warung Kopi Sore'],
    buku: ['Penjaga toko buku bekas', 'book', 15, 2.3e6, 10, 'cerita', 'buku', 'Sepi, wangi kertas, boleh membaca', {}, 'Toko Buku Halaman Dua'],
    cuci: ['Penjaga tempat cuci', 'sapu', 15, 2.4e6, 14, 'ingat', 3, 'Mengingat cucian milik siapa', {}, 'Cuci Kilat Bu Rum'],
    kurir: ['Kurir sepeda', 'motor', 16, 3e6, 20, 'tepat', 18, 'Dengan motor dan SIM, upah +25%', {}, 'Antar Cepat'],
    les: ['Guru les privat', 'murid', 16, 3.6e6, 14, 'kuis', 'mtk', 'Butuh Cerdas 60', { sma: 60 }, 'Rumah murid'],
    wisata: ['Pemandu wisata', 'gate', 17, 4e6, 18, 'kuis', 'ips', 'Berjalan sambil bercerita', {}, 'Jalan Kota Tua'],
    jamu: ['Peracik jamu roh', 'herb', 14, 45, 14, 'ingat', 3, 'Dibayar batu roh', { r: 1 }, 'Kedai Jamu Embun'],
    jaga: ['Penjaga gerbang malam', 'gate', 16, 110, 20, 'tepat', 14, 'Butuh Pondasi · dibayar batu roh', { r: 2 }, 'Gerbang belakang sebuah sekte']
  },
  cerita: {
    kopi: [
      ['Kopi pelanggan tumpah ke kemejanya sendiri, tapi dia menyalahkanku.', ['Bersihkan, ganti kopinya, dan ajak bercanda', 'Minta maaf lalu pergi', 'Tunjukkan rekaman kamera']],
      ['Seorang bapak duduk empat jam dengan satu cangkir.', ['Isi ulang airnya, dan tanya kabarnya', 'Biarkan saja', 'Bersihkan mejanya berkali-kali']],
      ['Lima pesanan datang bersamaan, semuanya "tanpa gula, tapi manis".', ['Tawarkan gula aren terpisah, dan catat satu per satu', 'Buat semuanya sama', 'Bilang itu tidak masuk akal']]
    ],
    buku: [
      ['Anak kecil membaca di lantai sejak pagi tanpa membeli.', ['Ambilkan bantal, dan sarankan jilid keduanya', 'Biarkan saja', 'Bilang ini bukan perpustakaan']],
      ['Di dalam buku titipan ada surat cinta lama.', ['Cari alamatnya dan kembalikan', 'Simpan di laci', 'Baca keras-keras di grup percakapan']],
      ['Seseorang menawar buku langka dengan harga sangat rendah.', ['Ceritakan sejarah bukunya, lalu tawarkan harga tengah', 'Tolak dengan sopan', 'Naikkan harganya karena kesal']]
    ]
  },
  hasil: {
    kopi: 'Celemekku berbau kopi sampai ke bantal.', buku: 'Aku menata ulang rak puisi dan menemukan tiga pembatas buku.', cuci: 'Satu kaus kaki tetap tidak berpasangan. Itu hukum alam.', kurir: 'Aku tahu semua jalan tikus sekarang, juga semua tikusnya.', les: 'Muridku berhenti menghitung dengan jari kaki.', wisata: 'Aku menunjuk gedung yang salah dengan percaya diri, dan semua orang memotretnya.', jamu: 'Kunyit roh membuat jariku menyala kuning semalaman.', jaga: 'Hanya kucing yang lewat. Kucing itu juga menunjukkan kartu izin.'
  },
  giliran: 4, izin: 18, kepala: 8, bonus: .5,
  target: { sepeda: ['Sepeda lipat', 'motor', 5e6, 'Sehat +5', { hea: 5 }], gitar: ['Gitar pertama', 'music', 4e6, 'Bahagia +10', { hap: 10 }], laptop: ['Laptop bekas', 'phone', 9e6, 'Cerdas +5', { sma: 5 }], jaket: ['Jaket kulit', 'jubah', 6e6, 'Rupawan +5', { loo: 5 }], ibu: ['Hadiah untuk orang tua', 'heart', 7e6, 'Hubungan orang tua +15, karma +3', { karma: 3 }] }
};
