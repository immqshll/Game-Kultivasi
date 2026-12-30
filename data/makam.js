/* ============================================================
   MAKAM & PUSAKA KELUARGA: upacara, ziarah, nisan, dan pusaka yang rohnya tumbuh tiap generasi. Dipakai fitur/makam.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.makam = {
  kerabat: /^(Ayah|Ibu|Kakak|Adik|Kakek|Nenek|Paman|Bibi|Suami|Istri|Anak|Sahabat)( mertua| tiri)?$/,
  // upacara: nama, ikon, biaya, duka berkurang, terawat awal, hubungan keluarga, keterangan
  upacara: {
    sederhana: ['Upacara sederhana', 'herb', 3e6, 8, 45, 2, 'Doa bersama tetangga dan teh hangat'],
    keluarga: ['Kumpul keluarga besar', 'pesta', 15e6, 18, 65, 6, 'Semua datang, dan setiap orang membawa satu cerita'],
    hormat: ['Penghormatan besar', 'panji', 60e6, 22, 85, 8, 'Iring-iringan panjang, foto besar, dan nyanyian pelan'],
    lentera: ['Seribu lentera roh', 'yin', 0, 26, 90, 5, 'Butuh Pondasi · 150 batu roh · karma +5']
  },
  lentera: 150, // batu roh
  pidato: [
    ['Semua orang menunggu kata-kataku tentang {n}.', ['Ceritakan satu hal kecil yang hanya dia lakukan', 'Bacakan riwayat hidupnya', 'Minta orang lain saja yang bicara']],
    ['Aku berdiri di depan foto {n}. Kertasku basah.', ['Lipat kertasnya, lalu bicara dari ingatan', 'Baca pelan sampai selesai', 'Bilang terima kasih, lalu duduk']],
    ['Seorang anak kecil bertanya ke mana {n} pergi.', ['Jawab bahwa dia tinggal di setiap kebiasaan yang ditinggalkannya', 'Jawab bahwa dia sedang tidur lama', 'Suruh dia bermain dulu']]
  ],
  nisan: [['Papan kayu', 0], ['Batu kali', 5e6], ['Marmer putih', 25e6], ['Giok hangat', 120e6]], susut: 12,
  cerita: ['Aku menceritakan tahun ini dari awal. Angin berhenti di bagian yang lucu.', 'Aku mengaku soal vas yang dulu pecah. Ternyata lega sekali.', 'Aku hanya duduk. Seekor kupu-kupu hinggap di nisan, dan tidak pergi sampai aku pulang.', 'Aku membawa makanan kesukaannya, lalu memakannya sendiri karena sayang kalau dingin.'],
  // pusaka: nama, ikon, efek yang terlihat, [kunci efek, nilai per tingkat]
  pusaka: {
    keris: ['Keris Sembilan Lekuk', 'sword', 'Tempur +2% tiap tingkat', ['cp', .02]],
    gelang: ['Gelang Giok Susu', 'ring', 'Qi +1,5% tiap tingkat', ['qi', .015]],
    kendi: ['Kendi Air Subuh', 'cauldron', 'Sehat naik tiap tahun, +1 tiap 3 tingkat', ['hea', 3]],
    suling: ['Suling Bambu Hujan', 'music', 'Bahagia naik tiap tahun, +1 tiap 3 tingkat', ['hap', 3]],
    tenun: ['Kain Tenun Fajar', 'jubah', 'Hubungan keluarga naik tiap tahun, +1 tiap 4 tingkat', ['rel', 4]]
  },
  buat: 20e6, maks: 12, bangun: 3, rawat: 3, // tingkat saat roh terbangun, dan jatah merawat tiap tahun
  roh: { Bijak: ['Ki Sela', 'Nyai Embun', 'Eyang Kabut'], Jenaka: ['Mbok Angin', 'Paman Gerimis', 'Si Tunggul'], Tegas: ['Raden Bara', 'Nini Karang', 'Panglima Senja'] },
  sifat: { Bijak: ['Cerdas +3', { sma: 3 }], Jenaka: ['Bahagia +6', { hap: 6 }], Tegas: ['Karma +2 dan sehat +2', { karma: 2, hea: 2 }] },
  ujar: {
    Bijak: ['"Kakekmu dulu juga ragu di umurmu. Bedanya, dia ragu sambil berjalan."', '"Jangan simpan aku di lemari kaca. Aku dibuat untuk dipakai."', '"Tulis namamu dengan pelan. Yang tergesa mudah luntur."'],
    Jenaka: ['"Generasi ketiga paling sering menjatuhkanku. Tolong jangan pecahkan rekor."', '"Kamu mirip nenekmu, terutama saat mencari kacamata yang sedang dipakai."', '"Aku sudah tidur tiga puluh tahun. Harga beras sekarang berapa?"'],
    Tegas: ['"Punggungmu lurus. Bagus. Sekarang luruskan juga janjimu."', '"Aku tidak pernah bertanya kamu menang atau kalah. Aku bertanya kamu datang atau tidak."', '"Orang di rumah ini tidak meninggalkan meja sebelum meminta maaf."']
  }
};
