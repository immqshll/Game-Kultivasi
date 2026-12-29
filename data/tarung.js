/* Data fitur PERTARUNGAN: elemen, jurus tiap kitab, dan jenis musuh.
   Kekuatan (d) memakai satuan "satu serangan biasa". HP musuh selalu 100. */
window.DATA = window.DATA || {};
DATA.tarung = {
  // elemen: [kuat melawan], warna label. Tiap elemen kuat terhadap dua dan lemah terhadap dua lainnya.
  kuat: { Api: ['Es', 'Kayu'], Air: ['Api', 'Tanah'], Kayu: ['Tanah', 'Angin'], Logam: ['Kayu', 'Es'], Tanah: ['Petir', 'Logam'], Petir: ['Air', 'Logam'], Angin: ['Petir', 'Api'], Es: ['Angin', 'Air'] },
  warna: { Api: '#fecaca', Air: '#bfdbfe', Kayu: '#bbf7d0', Logam: '#e2e8f0', Tanah: '#fde68a', Petir: '#ddd6fe', Angin: '#ccfbf1', Es: '#cffafe' },
  efek: { bakar: ['Bakar', '#fecaca'], racun: ['Racun', '#bbf7d0'], beku: ['Beku', '#cffafe'], per: ['Perisai', '#fde68a'], lemah: ['Lemah', '#e5e7eb'], hindar: ['Menghindar', '#ccfbf1'], goyah: ['Goyah', '#fbcfe8'] },
  /* jurus: n nama, j jeda (ronde), d kekuatan, x jumlah pukulan, bakar/racun/lemah = ronde atau tumpukan, beku = peluang,
     per/pulih = bagian dari HP penuhku, serap = bagian kerusakan yang jadi HP, bersih, hindar, pasti, pecah (hancurkan perisai), cepat (kurangi jeda jurus lain) */
  jurus: {
    // tiga jurus umum tanpa kitab, mengisi slot yang masih kosong
    beruntun: { n: 'Tinju Beruntun', j: 2, d: .9, x: 2, umum: 1, t: 'Dua pukulan cepat' },
    napas: { n: 'Atur Napas', j: 4, d: .6, pulih: .16, umum: 1, t: 'Pulihkan sedikit HP' },
    hentak: { n: 'Hentakan Kaki', j: 3, d: 1.4, umum: 1, t: 'Satu hentakan keras' },
    dasar: { n: 'Telapak Qi', j: 2, d: 1.5, pulih: .06, t: 'Serangan ringan, pulih sedikit' },
    apiMerah: { n: 'Bunga Api', j: 3, d: 1.1, bakar: 3, t: 'Membakar 3 ronde' },
    airTenang: { n: 'Arus Balik', j: 4, d: 1, pulih: .22, bersih: 1, t: 'Pulihkan HP dan hapus efek buruk' },
    pedangAwan: { n: 'Hujan Pedang', j: 3, d: .6, x: 3, t: 'Tiga tebasan beruntun' },
    tubuhBaja: { n: 'Kulit Baja', j: 4, d: 1.3, per: .22, t: 'Perisai kuat sambil memukul' },
    petir9: { n: 'Petir Kesembilan', j: 4, d: 2.2, pasti: 1, t: 'Serangan besar yang tidak bisa meleset' },
    esAbadi: { n: 'Penjara Es', j: 5, d: 1.3, beku: .65, t: 'Peluang 65% membekukan musuh' },
    kayuHidup: { n: 'Akar Beracun', j: 3, d: .8, racun: 2, t: 'Menambah 2 tumpuk racun' },
    langkahAngin: { n: 'Langkah Hampa', j: 4, d: 1.1, hindar: 1, balas: 1, t: 'Hindari serangan berikutnya, lalu balas ×1,5' },
    iblisDarah: { n: 'Hisap Darah', j: 4, d: 1.7, serap: .6, t: '60% kerusakan menjadi HP-ku' },
    kekacauan: { n: 'Pusaran Kekacauan', j: 4, d: 1.45, lawan: 1, t: 'Berubah menjadi elemen kelemahan musuh' },
    bintang: { n: 'Hujan Seribu Bintang', j: 4, d: .5, x: 5, t: 'Lima serangan beruntun' },
    tubuhAbadi: { n: 'Raga Tak Termusnahkan', j: 5, d: 1.5, per: .28, pulih: .08, t: 'Perisai besar dan pulih' },
    pembelah: { n: 'Pembelah Langit', j: 5, d: 2.6, pecah: 1, t: 'Menghancurkan perisai, lalu menebas' },
    sungaiWaktu: { n: 'Putar Balik Waktu', j: 5, d: 2, pulih: .18, cepat: 3, t: 'Jeda jurus lain berkurang 3 dan pulih' },
    hampa: { n: 'Telan Kehampaan', j: 5, d: 2.1, lemah: 2, t: 'Serangan besar, musuh melemah 2 ronde' }
  },
  /* jenis musuh: pola = urutan gerakan, luka = pola saat HP di bawah 40.
     gerakan: [nama, kekuatan, efek]; efek besar = bisa dibuat goyah dengan Bertahan */
  jenis: {
    pendekar: { n: 'Pendekar pedang', ic: 'sword', f: 2.2, el: ['Logam', 'Angin'], d: 'Dua tebasan, lalu tebasan besar.', tip: 'Simpan Bertahan untuk pukulan ketiga.', pola: ['a', 'a', 'b'], g: { a: ['Tebasan', .95], b: ['Tebasan besar', 1.7, { besar: 1 }] } },
    binatang: { n: 'Binatang buas', ic: 'beast', f: 1.93, el: ['Kayu', 'Api', 'Tanah'], d: 'Menerkam makin keras saat terluka.', tip: 'Simpan jurus terkuat sampai HP-nya mendekati 40.', pola: ['a', 'b'], luka: ['c', 'c', 'a'], g: { a: ['Terkaman', 1.05], b: ['Cakaran', .85], c: ['Amukan', 1.45, { besar: 1 }] } },
    racun: { n: 'Pengguna racun', ic: 'cauldron', f: 1.32, el: ['Kayu', 'Air'], d: 'Meracuni dulu, lalu bertahan menunggu.', tip: 'Racun menembus perisai. Selesaikan cepat atau bersihkan efeknya.', pola: ['a', 'a', 'c', 'b'], g: { a: ['Jarum beracun', .55, { racun: 2 }], b: ['Tikaman', 1.4], c: ['Kabut pelindung', 0, { per: 12 }] } },
    batu: { n: 'Penjaga batu', ic: 'mount', f: 2.15, el: ['Tanah', 'Logam'], d: 'Perisai tebal dan pukulan lambat yang sangat keras.', tip: 'Racun dan Pembelah Langit mengabaikan perisainya.', pola: ['a', 'b', 'c', 'd'], g: { a: ['Mengeraskan kulit', .9, { per: 14 }], b: ['Mengangkat lengan', 0, { siap: 1 }], c: ['Hantaman gunung', 2.1, { besar: 1 }], d: ['Injakan', 1.3] } },
    petir: { n: 'Pemanggil petir', ic: 'bolt', f: 2.5, el: ['Petir'], d: 'Mengumpulkan tenaga satu ronde, lalu meledak.', tip: 'Bertahan tepat saat ledakan datang.', pola: ['a', 'b', 'c', 'c'], g: { a: ['Mengumpulkan petir', 0, { siap: 1 }], b: ['Ledakan petir', 2.1, { besar: 1 }], c: ['Sambaran', 1.2] } },
    iblis: { n: 'Iblis', ic: 'skull', f: 1.36, el: ['Api', 'Air'], d: 'Menghisap HP dan melemahkanmu.', tip: 'Perisai dan Bertahan mengurangi HP yang dia hisap.', pola: ['a', 'b', 'c'], g: { a: ['Kutukan', .6, { lemah: 2 }], b: ['Hisapan jiwa', 1.1, { serap: .5 }], c: ['Cakar iblis', 1.1] } },
    es: { n: 'Penyihir es', ic: 'moon', f: 2.45, el: ['Es'], d: 'Memperlama jeda jurusmu, lalu memanggil badai.', tip: 'Badai bisa membekukan kecuali kamu bertahan.', pola: ['a', 'b', 'c'], g: { a: ['Serpihan es', .95], b: ['Embun pembeku', .7, { tunda: 1 }], c: ['Badai salju', 1.6, { besar: 1, beku: .5 }] } },
    bayangan: { n: 'Bayangan', ic: 'mask', f: 1.4, el: ['Angin', 'Air'], d: 'Menghindar dan meniru jurus terakhirmu.', tip: 'Pakai serangan biasa saat dia bersembunyi.', pola: ['a', 'b', 'c'], g: { a: ['Sayatan', 1.1], b: ['Bersembunyi', .4, { hindar: 1 }], c: ['Meniru', 1, { tiru: 1 }] } }
  }
};
