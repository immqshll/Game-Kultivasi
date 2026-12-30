/* ============================================================
   ASRAMA & ORGANISASI MAHASISWA. Dipakai fitur/asrama.js. Tokohnya mahasiswa, 18 tahun ke atas.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.asrama = {
  // kamar: nama, ikon, biaya tahunan, bahagia, belajar, keterangan
  kamar: {
    bersama: ['Kamar berempat', 'teman', 3e6, 0, 2, 'Murah dan ramai. Satu teman sekamar jadi paling dekat'],
    berdua: ['Kamar berdua', 'orang', 7e6, 1, 5, 'Tenang, dengan satu teman sekamar'],
    sendiri: ['Kamar sendiri', 'house', 15e6, 2, 8, 'Sunyi. Tidak ada teman sekamar'],
    lorong: ['Kamar 313', 'yin', 8e5, -1, 4, 'Sangat murah. Pintunya kadang terbuka sendiri']
  },
  aksi: 4, langgar: 3,
  konflik: [
    ['{n} memutar musik jam dua pagi, lagi.', ['Ajak minum teh, lalu buat jam tenang bersama', 'Pakai bantal di telinga', 'Matikan listrik kamarnya']],
    ['Makananku di kulkas habis, dan ada bungkusnya di meja {n}.', ['Tertawa, lalu usul kotak makanan bersama', 'Tempel kertas bertuliskan namaku', 'Balas memakan miliknya']],
    ['{n} menangis pelan setelah menutup telepon.', ['Duduk di sampingnya tanpa bertanya dulu', 'Tanya apa dia baik-baik saja', 'Pura-pura tidur']],
    ['Piring kotor sudah membentuk menara.', ['Cuci berdua sambil menyusun jadwal piket', 'Cuci milikku saja', 'Foto dan kirim ke grup asrama']]
  ],
  hantu: ['Lampu berkedip tiga kali saat aku mengucap salam.', 'Kursi di pojok bergeser, seperti mempersilakan duduk.', 'Ada tulisan di embun cermin: "sudah belajar?"', 'Dia menyisir rambut panjangnya, dan bertanya soal ujian tahun 1978.'],
  penunggu: 'Mbak Laras, mahasiswi angkatan lama',
  // organisasi: nama, ikon, keterangan, efek tahunan, syarat ranah, program
  org: {
    jurusan: ['Himpunan Jurusan', 'book', 'Seminar, bimbingan adik tingkat, dan kopi sachet', { sma: 2 }, 0, 'Pekan Ilmu Terbuka'],
    alam: ['Pecinta Alam Rimba Kabut', 'mount', 'Mendaki, menanam pohon, dan makan mi di puncak', { hea: 2 }, 0, 'Tanam Seribu Bibit'],
    pers: ['Pers Kampus Lentera', 'surat', 'Meliput, menulis, dan dikejar tenggat', { fame: 1 }, 0, 'Edisi Khusus Akhir Tahun'],
    teater: ['Teater Kolong', 'mask', 'Latihan di bawah tangga, tampil di halaman', { hap: 2 }, 0, 'Pentas Tengah Malam'],
    pedang: ['Ikatan Pedang Malam', 'sword', 'Perkumpulan kultivator rahasia di atap perpustakaan', { karma: 1 }, 1, 'Menjaga Kampus dari Roh Ujian']
  },
  jab: ['Calon anggota', 'Anggota', 'Koordinator', 'Ketua'], naik: [0, 0, 35, 70],
  seleksi: [
    ['"Kenapa kami harus menerimamu?" tanya kakak tingkat.', ['Ceritakan satu hal yang bisa kukerjakan mulai besok', 'Bilang aku suka belajar', 'Bilang karena namaku bagus']],
    ['"Acara kita bentrok dengan ujian. Apa rencanamu?"', ['Bagi tugas dan majukan persiapan seminggu', 'Memilih salah satu nanti', 'Bolos ujian']]
  ],
  rapat: [
    ['Rapat sudah tiga jam, dan belum ada keputusan.', ['Rangkum pilihan yang ada, lalu ajak memilih', 'Usul istirahat', 'Ikut menambah usul baru']],
    ['Dana kurang, dan sponsor mundur.', ['Datangi alumni dengan proposal satu halaman', 'Kurangi hiasan panggung', 'Tunggu keajaiban']],
    ['Dua anggota bertengkar soal poster.', ['Minta mereka menggabungkan dua ide itu', 'Pilih yang lebih murah', 'Buat poster sendiri diam-diam']]
  ],
  dana: 3e6
};
