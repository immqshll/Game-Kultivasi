/* ============================================================
   KELAHIRAN KEMBALI: semua angka Benih Dao, Pohon Takdir, Tantangan Hidup, dan pelambatan qi. Dipakai fitur/takdir.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.takdir = {
  lambat: { 8: 8, 9: 12, 10: 16, 11: 21, 12: 28, 13: 36, 14: 47 }, // qi dibagi angka ini menurut ranah; dunia fana tidak ada di sini
  pil: { qi: .05, dewa9: .5 }, pilMaks: .5, latihan: 7.1,          // pil qi di Alam Abadi: bagian dari latihan penuh setahun, dan batas totalnya setahun
  buka: 15,                                                        // ranah yang membuka pilihan lahir kembali
  benih: { fana: 1, abadi: 2, jalan: 5, legenda: 1, menara: 10, impian: 3, impianMaks: 5 }, // menara dan impian: satu benih tiap sekian
  harga: [3, 6, 11], maksQi: .5, maksTan: 3,
  cabang: { tubuh: ['Tubuh', 'fist', '#fecaca'], pikiran: ['Pikiran', 'book', '#bfdbfe'], takdir: ['Takdir', 'star', '#fde68a'] },
  // id: cabang, nama, ikon, nilai per tingkat, teks (# = nilai), 1 = hanya untuk hidup yang dimulai dari lahir
  pohon: {
    sehat: ['tubuh', 'Darah kuat', 'heart', [80, 90, 100], 'Sehat awal minimal #', 1], hp: ['tubuh', 'Tulang naga', 'sword', [.05, .1, .15], 'HP tarung +#'], tempa: ['tubuh', 'Tubuh ingat latihan', 'fist', [.15, .3, .5], 'Pengalaman tempa tubuh +#'], petir: ['tubuh', 'Bekas petir', 'bolt', [.1, .2, .3], 'Luka petir −#'],
    cerdas: ['pikiran', 'Mata bening', 'book', [40, 60, 80], 'Cerdas awal minimal #', 1], qi: ['pikiran', 'Napas purba', 'lotus', [.15, .3, .5], 'Kecepatan qi +#'], alkimia: ['pikiran', 'Tangan peramu', 'cauldron', [5, 10, 15], 'Nilai racikan pil +#'], dao: ['pikiran', 'Gema Dao', 'yin', [.15, .3, .5], 'Pengalaman Dao +#'],
    akar: ['takdir', 'Benang akar', 'temple', [.15, .3, .5], 'Peluang # akar roh naik satu tingkat saat diuji', 1], batu: ['takdir', 'Kantong tersembunyi', 'stone', [100, 400, 1500], '# batu roh saat lahir', 1], hubungan: ['takdir', 'Jodoh lama', 'heart', [5, 10, 15], 'Hubungan keluarga saat lahir +#', 1], kitab: ['takdir', 'Kitab warisan', 'scroll', ['Kitab Bumi acak', 'Kitab Bumi pilihanku', 'Kitab Langit pilihanku'], 'Lahir dengan satu #', 1]
  },
  umurSehat: [5, 10, 20], // tambahan umur dari "Darah kuat"
  // id: nama, ikon, aturan, syarat selesai, benih, ranah tujuan
  tantangan: {
    campuran: ['Akar campuran', 'herb', 'Akar rohku Akar Campuran dan tidak bisa dimurnikan', 'Capai Jiwa Baru Lahir', 8, 4],
    mandiri: ['Tanpa sekte', 'temple', 'Tidak bisa bergabung atau mendirikan sekte', 'Capai Penyatuan Dao', 8, 6],
    miskin: ['Lahir miskin', 'money', 'Keluarga miskin, tanpa batu roh awal', 'Capai Inti Emas dan punya Rp 10 M', 5, 3],
    tanpapil: ['Tanpa pil', 'pill', 'Tidak bisa menelan pil apa pun', 'Capai Abadi Sejati', 12, 8],
    separuh: ['Umur separuh', 'hourglass', 'Umur awal dan semua tambahan umur dipotong separuh', 'Capai Abadi Sejati', 12, 8],
    iblis: ['Jalan Iblis', 'mask', 'Sejak umur 20, karma tidak boleh di atas 40', 'Capai Transformasi Dewa', 8, 5],
    lurus: ['Jalan Lurus', 'lotus', 'Sejak umur 20, karma tidak boleh di bawah 60', 'Capai Abadi Sejati', 8, 8],
    kuat: ['Musuh lebih kuat', 'sword', 'Semua lawan 30% lebih kuat', 'Capai Abadi Sejati dan menang 30 pertarungan', 15, 8]
  },
  karma: { iblis: 40, lurus: 60, umur: 20 }, uangMiskin: 1e10, musuh: 1.3, menang: 30,
  hilang: ['Ranah, qi, kitab, pusaka, dan pil', 'Uang, batu roh, rumah, dan kediaman', 'Keluarga, pasangan, murid, dan binatang roh', 'Sekte, jabatan istana, dan Jalan Agung', 'Dunia Kecil, lantai Menara, dan impian'],
  bawa: ['Benih Dao dan semua bonus Pohon Takdir', 'Tanda Tantangan Hidup', 'Pencapaian dan catatan di Aula Leluhur', 'Isi tiga slot simpanan']
};
