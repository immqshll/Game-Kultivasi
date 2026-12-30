/* Data fitur HOBI. Kunci hobi sama dengan S.sk lama. Harga dikali indeks harga ekonomi. */
window.DATA = window.DATA || {};
DATA.hobi = {
  // kunci: [nama, ikon, warna, umur min, efek latihan, alat (3 tingkat), jenis karya atau null, nama lomba, hobi NPC yang cocok]
  hobi: {
    music: ['Musik', 'music', '#fbcfe8', 6, { hap: 2 }, ['Gitar bekas', 'Gitar elektrik', 'Studio rumah'], ['Lagu', ['tentang rindu', 'tentang hujan', 'yang bikin joget']], 'Festival musik', ['Main gitar', 'Bernyanyi']],
    write: ['Menulis', 'book', '#fde68a', 10, { sma: 1 }, ['Buku catatan', 'Laptop tulis', 'Ruang tulis tenang'], ['Novel', ['petualangan', 'misteri', 'keluarga']], 'Lomba menulis', ['Menulis puisi', 'Membaca komik']],
    game: ['Game kompetitif', 'dice', '#bfdbfe', 8, { hap: 2 }, ['HP lama', 'Komputer rakitan', 'Perangkat turnamen'], null, 'Turnamen esports', ['Main game', 'Koleksi kartu']],
    paint: ['Melukis', 'kuas', '#fbcfe8', 6, { hap: 2 }, ['Cat air', 'Cat minyak & kanvas', 'Studio lukis'], ['Lukisan', ['pemandangan', 'potret', 'abstrak']], 'Pameran seni', ['Menggambar']],
    photo: ['Fotografi', 'phone', '#bfdbfe', 10, { hap: 1 }, ['Kamera saku', 'Kamera lensa ganti', 'Perlengkapan profesional'], ['Foto seri', ['jalanan', 'alam', 'wajah']], 'Kontes foto', ['Fotografi']],
    garden: ['Berkebun', 'herb', '#bbf7d0', 6, { hea: 1, hap: 1 }, ['Pot dan sekop', 'Rumah kaca kecil', 'Kebun hidroponik'], ['Panen', ['sayuran', 'bunga', 'herba roh']], 'Pameran tanaman', ['Berkebun']],
    cook: ['Memasak', 'cauldron', '#fed7aa', 8, { hap: 1 }, ['Panci dan wajan', 'Oven listrik', 'Dapur profesional'], ['Resep', ['warisan nenek', 'kaki lima', 'percobaan']], 'Lomba masak', ['Memasak']],
    code: ['Coding', 'chart', '#bfdbfe', 11, { sma: 1 }, ['Laptop bekas', 'Komputer kerja', 'Server pribadi'], ['Aplikasi', ['pencatat uang', 'permainan kecil', 'pengingat minum']], 'Lomba pemrograman', ['Main game', 'Catur']],
    chess: ['Catur', 'crown', '#fef3c7', 7, { sma: 1 }, ['Papan plastik', 'Papan kayu & buku', 'Mesin analisis'], null, 'Turnamen catur', ['Catur']],
    dance: ['Menari', 'music', '#ddd6fe', 6, { hea: 1, loo: 1 }, ['Sepatu latihan', 'Kostum panggung', 'Studio cermin'], null, 'Festival tari', ['Menari']],
    martial: ['Bela diri', 'fist', '#fed7aa', 8, { hea: 2 }, ['Seragam', 'Pelindung lengkap', 'Dojo pribadi'], null, 'Kejuaraan bela diri', ['Basket', 'Badminton']]
  },
  hargaAlat: [8e5, 9e6, 7e7],
  // harga dasar karya per kunci
  hargaKarya: { music: 3e6, write: 5e6, paint: 4e6, photo: 25e5, garden: 1e6, cook: 15e5, code: 4e6 },
  mutu: [[85, 'Mahakarya', 6], [65, 'Sangat bagus', 2.6], [45, 'Bagus', 1], [0, 'Biasa', .3]],
  // lomba: nama, keahlian lawan, hadiah, ketenaran, biaya daftar
  lomba: [['Tingkat kampung', 25, 15e5, 0, 1e5], ['Tingkat kota', 50, 12e6, 1, 1e6], ['Tingkat nasional', 75, 3e7, 4, 2e6], ['Tingkat dunia', 94, 15e7, 9, 1e7]],
  gelar: [[0, 'Pemula'], [20, 'Amatir'], [45, 'Mahir'], [70, 'Ahli'], [90, 'Maestro']],
  kabar: ['{n} memperlihatkan teknik baru yang belum pernah kulihat.', '{n} tertawa melihat kesalahanku, lalu menunjukkan caranya.', 'Kami berlatih sampai lupa waktu.']
};
