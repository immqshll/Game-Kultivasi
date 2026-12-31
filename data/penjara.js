/* ============================================================
   KEHIDUPAN BLOK, KELAS, DAN SETELAH BEBAS. Dipakai fitur/penjara.js; kegiatan dasar, banding, dan kabur tetap di data/kriminal.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.penjara = {
  kelompok: { dapur: ['Kelompok Dapur', 'cauldron', 'Kupon +6 tiap tahun, sehat tidak turun', 0], buku: ['Kelompok Perpustakaan', 'book', 'Kelakuan baik +8 dan cerdas +2 tiap tahun', 0], halaman: ['Kelompok Halaman', 'gym', 'Hormat +8, tekanan lebih lambat naik', 25], tapa: ['Lingkar Tapa Malam', 'yin', 'Tekanan −14 tiap tahun, gelang lebih cepat retak', 0] },
  ujian: {
    dapur: [['Kepala dapur menyodorkan bawang satu karung.', ['Mengupas sambil bercerita sampai semua ikut menangis', 'Mengupas dalam diam', 'Bertanya kapan jam istirahat']]],
    buku: [['Penjaga perpustakaan bertanya buku apa yang terakhir membuatku berubah pikiran.', ['Ceritakan bukunya, dan bagian yang kutolak dulu', 'Sebut buku paling tebal', 'Bilang tidak suka membaca']]],
    halaman: [['Dua orang berdiri di depan palang tarik. "Ini milik kami."', ['Ajak lomba tarik badan, yang kalah menyapu halaman', 'Menunggu giliran', 'Mendorong mereka']]],
    tapa: [['Mereka duduk melingkar dengan mata tertutup. Tidak ada yang menyapaku.', ['Duduk, dan ikuti napas mereka sampai selesai', 'Bertanya pelan apa yang harus kulakukan', 'Menepuk tangan supaya mereka sadar']]]
  },
  lerai: [
    ['Keributan pecah di antrean makan.', ['Berdiri di tengah dan menjatuhkan nampan dengan keras', 'Menarik teman selku keluar', 'Ikut memukul']],
    ['Seseorang mencuri selimut penghuni paling tua.', ['Berikan selimutku, lalu bicara dengan pencurinya', 'Lapor pada sipir', 'Menggeledah semua ranjang']],
    ['Ada yang menulis namaku di dinding dengan kata kasar.', ['Tambahkan gambar bunga di sampingnya', 'Menghapusnya', 'Mencari siapa yang menulis']]
  ],
  kelas: { kayu: ['Kelas kayu', 'palu', 'tepat', 'Pertukangan'], masak: ['Kelas memasak', 'cauldron', 'ingat', 'Tata boga'], hitung: ['Kelas pembukuan', 'chart', 'kuis', 'Pembukuan'], taman: ['Kelas berkebun', 'herb', 'tepat', 'Pertamanan'] },
  kantin: { selimut: ['Selimut tebal', 'jubah', 4, 'Sehat +8', { hea: 8 }], mi: ['Mi rebus dengan telur', 'cauldron', 2, 'Bahagia +6 · tekanan −6', { hap: 6 }], buku: ['Buku catatan baru', 'scroll', 3, 'Cerdas +3', { sma: 3 }], kado: ['Hadiah untuk teman sel', 'heart', 3, 'Hubungan teman sel +12', {}] },
  sidang: [['Ketua sidang bertanya apa yang berubah dariku.', ['Ceritakan satu orang yang kurugikan, dan apa yang kulakukan untuknya sekarang', 'Bilang aku menyesal', 'Bilang aku sudah cukup lama di sini']], ['"Apa rencanamu di hari pertama?"', ['Sebut alamat, pekerjaan, dan orang yang menungguku', 'Bilang akan mencari kerja', 'Bilang mau makan enak']]],
  cerita: ['Suara kunci terdengar sebelas kali sebelum lampu padam.', 'Seekor burung gereja masuk lewat ventilasi, dan seluruh blok berhenti bicara.', 'Hari ini hujan. Semua orang berdiri di dekat jendela tanpa alasan.', 'Teman selku mengajarkan cara melipat burung kertas dari bungkus sabun.'],
  hapus: 5 // tahun bersih sebelum catatan bisa dihapus
};
