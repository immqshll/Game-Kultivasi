/* Data fitur POLITIK. Semua partai fiktif. Jabatan & gaji mengikuti daftar POL lama. */
window.DATA = window.DATA || {};
DATA.politik = {
  // nama, kekuatan di: rakyat, media, pengusaha, mesin partai, slogan
  partai: [['Partai Padi Emas', 8, 0, 2, 6, 'Perut kenyang, hati tenang'], ['Partai Fajar Baru', 2, 9, 1, 5, 'Muda, berani, bersih'], ['Partai Samudra', 3, 3, 6, 7, 'Satu layar, satu tujuan'], ['Partai Akar Rumput', 11, 1, -4, 4, 'Dari gang untuk negeri'], ['Jalur independen', 3, 3, 0, 0, 'Tanpa bos, tanpa titipan']],
  duk: [['rakyat', 'Rakyat', '#22c55e'], ['media', 'Media', '#3b82f6'], ['usaha', 'Pengusaha', '#d4a017']],
  umur: [21, 23, 30, 35], lawan: [26, 44, 60, 76],
  // kampanye: id, nama, ikon, biaya, efek, cerita
  kampanye: [
    ['blusuk', 'Blusukan ke pasar', 'herb', 0, { rakyat: 7 }, 'Aku mendengar keluhan harga cabai sampai suaraku serak.'],
    ['iklan', 'Pasang iklan', 'phone', 4e7, { media: 8, rakyat: 2 }, 'Wajahku ada di baliho perempatan. Agak terlalu besar.'],
    ['dinas', 'Temui para pengusaha', 'chart', 1e7, { usaha: 8 }, 'Jas, kopi mahal, dan banyak jabat tangan.'],
    ['sosial', 'Bakti sosial', 'heart', 2.5e7, { rakyat: 6, media: 3, karma: 2 }, 'Kami membagikan sembako dan memperbaiki jembatan kecil.']
  ],
  debat: [
    ['"Harga beras naik. Apa rencana Anda?"', ['Jelaskan langkah jangka pendek dan panjang', 'Janji harga akan turun', 'Salahkan lawan politik']],
    ['"Lawan Anda menyebut Anda tidak berpengalaman."', ['Tunjukkan hasil kerja nyata', 'Tersenyum dan mengalihkan topik', 'Serang keluarganya']],
    ['"Dari mana dana kampanye Anda?"', ['Buka laporannya ke publik', 'Dari para pendukung', 'Itu bukan urusan Anda']],
    ['"Apa kesalahan terbesar Anda?"', ['Akui dengan jujur dan ceritakan perbaikannya', 'Terlalu mencintai rakyat', 'Saya tidak pernah salah']]
  ],
  rapat: [
    ['Warga menolak proyek jalan yang melewati kampung mereka.', ['Dialog dan cari jalur alternatif', 'Beri ganti rugi lebih besar', 'Kerahkan aparat']],
    ['Anggaran kurang, dua program harus dipilih.', ['Pilih yang paling dibutuhkan dan jelaskan alasannya', 'Kurangi semuanya sedikit', 'Diam-diam menambah utang']],
    ['Bawahanmu ketahuan malas.', ['Evaluasi terbuka dan beri target', 'Pindahkan dia', 'Biarkan, dia keponakan ketua partai']],
    ['Banjir melanda. Kamu sedang rapat penting.', ['Turun ke lokasi dan koordinasi langsung', 'Kirim bantuan lewat staf', 'Selesaikan rapat dulu']]
  ],
  fokus: [['ekonomi', 'Ekonomi rakyat', 'money'], ['didik', 'Pendidikan', 'book'], ['sehat', 'Kesehatan', 'cross'], ['infra', 'Jalan dan jembatan', 'house']],
  janji: [['Sekolah gratis', 'didik'], ['Puskesmas di tiap desa', 'sehat'], ['Jalan mulus', 'infra'], ['Lapangan kerja baru', 'ekonomi']],
  masa: 5
};
