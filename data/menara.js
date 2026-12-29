/* Data fitur MENARA SERATUS LANTAI: 20 aturan lantai dan 10 bos. Jenis bos didaftarkan ke DATA.tarung.jenis dengan tanda bos. */
window.DATA = window.DATA || {};
DATA.menara = {
  energi: 10,
  // [judul, penjelasan, pengaruh ke mesin tarung]
  aturan: [
    ['Elemen tersegel', 'Jurus {el} tidak bisa dipakai', { segel: 1 }], ['Tanpa bekal', 'Pil dan jimat disegel', { tanpaPil: 1 }], ['Dinding tipis', 'Semua pukulan 50% lebih keras, untuk kedua pihak', { keras: 1 }], ['Pasir waktu', 'Menang sebelum ronde 11 berakhir', { batas: 11 }], ['Kabut', 'Niat musuh tersembunyi', { kabut: 1 }],
    ['Zirah kuno', 'Musuh mulai dengan perisai 25', { perM: 25 }], ['Arus deras', 'Jeda jurus 1 ronde lebih pendek', { jeda: -1 }], ['Udara berat', 'Jeda jurus 1 ronde lebih panjang', { jeda: 1 }], ['Lantai beracun', 'Aku mulai dengan 2 tumpuk racun', { racunA: 2 }], ['Tanpa berlindung', 'Tidak bisa Bertahan', { tanpaJaga: 1 }],
    ['Akar menara', 'Musuh pulih 2 HP tiap ronde', { pulihM: 2 }], ['Tangga panjang', 'Aku mulai dengan 75% HP', { hpAwal: .75 }], ['Cermin elemen', 'Kuat dan lemah elemen jauh lebih terasa', { elKuat: 1 }], ['Tangan kosong', 'Serangan biasa hanya setengah kuat', { serangLemah: 1 }], ['Darah kering', 'HP-ku tidak bisa pulih', { tanpaPulih: 1 }],
    ['Lautan api', 'Kedua pihak terbakar tiap ronde', { apiDua: 1 }], ['Berkah dewa', 'Aku mulai dengan perisai', { perA: .2 }], ['Napas terbatas', 'Tiap jurus hanya bisa dipakai 2 kali', { jatah: 2 }], ['Bayang akar', 'Elemen musuh mengalahkan elemen akarku', { elAkar: 1 }], ['Seorang diri', 'Binatang roh tidak bisa ikut', { tanpaBeast: 1 }]
  ],
  nama: { pendekar: 'Pendekar', binatang: 'Buas', racun: 'Peracik', batu: 'Arca', petir: 'Pemanggil', iblis: 'Iblis', es: 'Penyihir', bayangan: 'Bayangan' },
  // hadiah: k = kitab, a = pusaka (indeks ARTS). Yang sudah dimiliki diganti batu roh.
  bos: [
    { id: 'b1', n: 'Penjaga Gerbang Batu', gelar: 'Pendaki Menara', k: 'tubuhBaja' }, { id: 'b2', n: 'Nenek Seribu Racun', gelar: 'Penakluk Racun', a: 3 }, { id: 'b3', n: 'Harimau Penunggang Badai', gelar: 'Pemburu Badai', k: 'langkahAngin' }, { id: 'b4', n: 'Biksu Tinju Besi', gelar: 'Tinju Menara', a: 6 }, { id: 'b5', n: 'Kaisar Iblis Berantai', gelar: 'Pemutus Rantai', k: 'kekacauan' },
    { id: 'b6', n: 'Permaisuri Es Abadi', gelar: 'Hati yang Tak Membeku', a: 9 }, { id: 'b7', n: 'Kembaran Tanpa Wajah', gelar: 'Diri Sejati', k: 'tubuhAbadi' }, { id: 'b8', n: 'Naga Petir Sembilan Langit', gelar: 'Penunggang Naga', a: 11 }, { id: 'b9', n: 'Dewa Perang yang Jatuh', gelar: 'Pewaris Dewa Perang', k: 'hampa' }, { id: 'b10', n: 'Penguasa Menara', gelar: 'Penguasa Seratus Lantai', a: 13 }
  ]
};
(function () {
  const J = DATA.tarung.jenis, b = (id, n, ic, f, el, d, tip, pola, luka, g) => J[id] = { n, ic, f, el: [el], d, tip, pola, luka, g, bos: 1, batas: 50 };
  b('b1', 'Bos: Arca hidup', 'mount', 2.4, 'Tanah', 'Perisai berlapis, lalu runtuh dan mengamuk.', '', ['a', 'b', 'c'], ['d', 'c', 'd'], { a: ['Merapatkan batu', .8, { per: 16 }], b: ['Mengangkat gerbang', 0, { siap: 1 }], c: ['Gerbang jatuh', 2, { besar: 1 }], d: ['Lemparan puing', 1.2] });
  b('b2', 'Bos: Ratu racun', 'cauldron', 1.1, 'Kayu', 'Racun menumpuk, lalu meminum darahmu.', '', ['a', 'c', 'a', 'b'], ['a', 'b'], { a: ['Seribu jarum', .6, { racun: 2 }], b: ['Ciuman beracun', 1.3, { serap: .5 }], c: ['Kabut hijau', 0, { per: 14 }] });
  b('b3', 'Bos: Binatang badai', 'beast', 1.77, 'Angin', 'Menghindar di antara terkaman.', '', ['a', 'b', 'c'], ['c', 'a', 'c'], { a: ['Terkaman angin', 1.05], b: ['Menyatu dengan angin', .4, { hindar: 1 }], c: ['Badai cakar', 1.6, { besar: 1 }] });
  b('b4', 'Bos: Biksu perang', 'fist', 2.7, 'Logam', 'Tiga pukulan makin keras.', '', ['a', 'b', 'c'], ['b', 'c'], { a: ['Pukulan pertama', .7], b: ['Pukulan kedua', 1.1], c: ['Pukulan ketiga', 1.8, { besar: 1 }] });
  b('b5', 'Bos: Kaisar iblis', 'skull', 1.88, 'Api', 'Melemahkan, lalu melepas rantainya.', '', ['a', 'b', 'c'], ['d', 'b'], { a: ['Kutukan rantai', .7, { lemah: 2 }], b: ['Hisapan jiwa', 1, { serap: .5 }], c: ['Cambuk rantai', 1.2], d: ['Rantai lepas', 1.7, { besar: 1 }] });
  b('b6', 'Bos: Permaisuri es', 'moon', 2.6, 'Es', 'Memperlama jurus, lalu membekukan.', '', ['a', 'b', 'c'], ['b', 'c'], { a: ['Mahkota es', .7, { per: 12 }], b: ['Embun permaisuri', .8, { tunda: 1 }], c: ['Musim dingin abadi', 1.6, { besar: 1, beku: .6 }] });
  b('b7', 'Bos: Kembaran', 'mask', 1.74, 'Air', 'Meniru jurusmu lebih sering.', '', ['a', 'b', 'c'], ['c', 'b', 'c'], { a: ['Sayatan kembar', 1], b: ['Bertukar tempat', .5, { hindar: 1 }], c: ['Meniru', 1, { tiru: 1 }] });
  b('b8', 'Bos: Naga petir', 'bolt', 2.6, 'Petir', 'Ledakannya datang makin cepat.', '', ['a', 'b', 'c', 'c'], ['a', 'b', 'c'], { a: ['Awan berkumpul', .7, { siap: 1 }], b: ['Sembilan petir', 2.1, { besar: 1 }], c: ['Sabetan ekor', 1.1] });
  b('b9', 'Bos: Dewa perang', 'sword', 2.3, 'Logam', 'Kuat dalam segala hal.', '', ['a', 'c', 'b'], ['b', 'a'], { a: ['Tombak langit', 1.1], b: ['Tebasan perang', 1.7, { besar: 1 }], c: ['Zirah dewa', .5, { per: 14 }] });
  b('b10', 'Bos: Penguasa', 'crown', 2.08, 'Angin', 'Memakai semua ilmu lantai di bawahnya.', '', ['a', 'b', 'c', 'd'], ['d', 'e', 'c'], { a: ['Hukum menara', .8, { lemah: 2 }], b: ['Racun waktu', .7, { racun: 2 }], c: ['Tekanan seratus lantai', 1.7, { besar: 1 }], d: ['Menyerap napas', 1, { serap: .4 }], e: ['Dinding menara', .5, { per: 14 }] });
})();
