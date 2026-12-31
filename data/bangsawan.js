/* ============================================================
   BANGSAWAN & KERATON. Dipakai fitur/bangsawan.js. Keraton, gelar, upacara, dan tokohnya karangan sendiri.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.bangsawan = {
  keraton: { samudra: ['Keraton Samudra Wening', 'eAir', 'Atapnya biru, dan pintunya menghadap pasang', '#2f6f9f'], wukir: ['Keraton Wukir Embun', 'mount', 'Berdiri di lereng, setengah tertutup kabut', '#3f7d5a'], rawa: ['Keraton Rawa Cahya', 'lotus', 'Dikelilingi teratai yang menyala saat malam', '#7a5aa8'] },
  gelar: ['Tamu', 'Abdi', 'Juru Payung', 'Adi Wening', 'Arya', 'Adipati', ['Putra Mahkota', 'Putri Mahkota'], ['Raja', 'Ratu']],
  // syarat naik gelar: [jasa, tata krama, wibawa]
  syarat: [null, null, [20, 25, 0], [45, 40, 20], [80, 55, 35], [130, 70, 50], [190, 82, 65]],
  tunjangan: [0, 6e6, 1.8e7, 4.5e7, 1.1e8, 2.4e8, 5e8, 1.3e9],
  latih: { krama: ['Belajar tata krama', 'jabat', 'Satu situasi · tata krama sampai +14'], gamelan: ['Menabuh gamelan', 'lonceng', 'Mini-game ingatan · tata krama +8, bahagia +2'], tari: ['Latihan tari bedaya kabut', 'kipas', 'Mini-game ketepatan · wibawa sampai +10'], sastra: ['Membaca lontar tua', 'scroll', 'Tiga soal bahasa · tata krama dan cerdas'] },
  krama: [
    ['Sesepuh menjatuhkan tongkatnya di depanku.', ['Mengambilnya dengan dua tangan, lalu menunduk sedikit', 'Mengambilnya dan langsung memberikannya', 'Memanggil abdi untuk mengambilnya']],
    ['Hidangan pertama datang, dan semua orang menatapku.', ['Menunggu yang tertua mengangkat sendok', 'Bertanya siapa yang mulai', 'Langsung mencicipi']],
    ['Dua sepupu membicarakan orang yang duduk tepat di belakang mereka.', ['Mengalihkan percakapan ke bunga di taman', 'Batuk pelan', 'Ikut menambahkan cerita']],
    ['Seorang tamu salah menyebut gelarku, lebih rendah dari seharusnya.', ['Tersenyum, dan membiarkannya', 'Membetulkannya pelan-pelan', 'Menyuruhnya mengulang']]
  ],
  tugas: { kirab: ['Kirab Air Kembang', 'cauldron', 'Mini-game ketepatan · sekali setahun', 1, 14], tamu: ['Menjamu tamu agung', 'pesta', 'Satu situasi · jasa dan wibawa', 1, 11], rakyat: ['Mendengar sidang rakyat', 'suara', 'Satu situasi · jasa dan cinta rakyat', 3, 13] },
  tamu: [
    ['Tamu dari negeri seberang tidak menyentuh makanannya.', ['Ceritakan kisah masakannya, lalu tawarkan yang lain', 'Menunggu dia lapar', 'Bertanya apa masakannya tidak enak']],
    ['Dua tamu yang bermusuhan duduk berdampingan.', ['Pindahkan tempat dudukku ke tengah mereka', 'Minta musik dimainkan lebih keras', 'Biarkan saja']],
    ['Hadiah yang dibawa tamu ternyata pecah di jalan.', ['Terima pecahannya, dan minta perajin menyatukannya dengan emas', 'Berterima kasih dan menyimpannya', 'Bertanya siapa yang membawanya']]
  ],
  rakyat: [
    ['Dua petani berebut aliran air yang sama.', ['Turun ke sawah, lalu atur giliran siang dan malam', 'Suruh mereka berdamai', 'Berikan pada yang datang lebih dulu']],
    ['Seorang nenek meminta atap, dan bendahara bilang kas menipis.', ['Potong anggaran jamuanku untuk atapnya', 'Minta dia menunggu musim depan', 'Bilang keraton bukan toko genteng']],
    ['Pedagang mengeluh pungutan di gerbang.', ['Periksa sendiri dengan menyamar', 'Kirim utusan', 'Bilang itu untuk keindahan gerbang']]
  ],
  tanah: { lumbung: ['Lumbung', 'gate', 'Cinta rakyat naik tiap tahun'], air: ['Saluran air', 'eAir', 'Hasil tanah naik'], pasar: ['Pasar kerajinan', 'jubah', 'Hasil tanah naik paling banyak'], seni: ['Sanggar seni', 'music', 'Wibawa dan ketenaran naik'] },
  pajak: { ringan: ['Ringan', .6, 5], sedang: ['Sedang', 1, 0], berat: ['Berat', 1.6, -9] },
  intrik: [['{n} berbisik bahwa aku memalsukan silsilah.', 'silsilah'], ['Surat atas namaku beredar, dan bukan aku yang menulisnya.', 'surat'], ['Payung upacaraku diganti dengan yang robek, tepat sebelum kirab.', 'payung'], ['{n} mengundang semua orang ke jamuan, kecuali aku.', 'jamuan']],
  titah: { sekolah: ['Membuka sekolah desa', 'book', 'Cinta rakyat +12 · karma +4', 1.2e8, 12, 4, 0], pesta: ['Pesta tujuh malam', 'pesta', 'Wibawa +10 · bahagia +8', 9e7, 4, 0, 10], ampun: ['Mengampuni utang petani', 'heart', 'Cinta rakyat +18 · wibawa −3', 2e8, 18, 6, -3], bendung: ['Membangun bendungan', 'eAir', 'Cinta rakyat +8 · hasil tanah naik setahun', 2.5e8, 8, 2, 4], hening: ['Sehari tanpa suara', 'moon', 'Karma +6 · wibawa +5', 1e6, 2, 6, 5] },
  pewarisTurun: 2, ulang: ['Lampu minyak di lorong menyala satu per satu, seperti sedang menghitung kami.', 'Burung merak taman berteriak tepat saat Baginda bicara. Semua pura-pura tidak mendengar.', 'Abdi paling tua masih memanggil semua orang "Nak", termasuk Baginda.']
};
