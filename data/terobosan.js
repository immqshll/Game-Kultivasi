/* ============================================================
   TEROBOSAN RANAH: semua angka peluang, petir, dan hadiah
   Dipakai fitur/terobosan.js. Luka dihitung dalam poin Sehat (0-100).
   ============================================================ */
window.DATA = window.DATA || {};
DATA.terobosan = {
  mulai: 3,                         // petir turun mulai menembus ke ranah ini (Inti Emas)
  maks: .97, maksPetir: .82,        // batas peluang tahap 1: tanpa petir, dan mulai Inti Emas
  form: .01, dao: .01, pil: .2,     // tambahan tahap 1 tiap tingkat formasi, tiap tingkat Dao, dan Pil Terobosan
  lukaGagal: [15, 40], qiGagal: .4, // gagal tahap 1: luka dan bagian qi yang hilang
  qiMundur: .3, qiTumbang: .5,      // mundur di tengah petir, dan tumbang dengan cheat ABADI
  gelombang: nx => 3 + Math.floor((nx - 3) / 2), // 3 di Inti Emas sampai 9 di Dewa Leluhur Dao
  petir: {
    total: nx => 66 + (nx - 3) * 7, // jumlah luka semua gelombang untuk pemain setara tanpa pelindung
    tanjak: .7,                     // gelombang terakhir lebih kuat daripada yang pertama
    acak: [.45, 1.5], ungu: .15, unguX: 1.9, // kekuatan tiap gelombang, peluang dan kekuatan Petir Ungu
    pangkat: .15, batas: [.72, 1.3], // tempur meredam luka, tapi hanya sampai batas ini
    kisar: .1                       // luka sebenarnya meleset paling banyak 10% dari perkiraan
  },
  tahan: { body: .03, form: .02, dao: .03, maks: .42 }, // pengurang luka tiap tingkat tempa tubuh, formasi, dan Dao Petir
  serap: { dasar: .42, body: .035, dao: .03, hea: .0018, maks: .88, berhasil: .4, gagal: 1.6, xp: [8, 14] },
  pusaka: { dasar: .42, ranah: .04, alv: .02, batas: [.25, .7] }, // bagian luka yang ditahan; pusaka kuno lemah di ranah tinggi
  jimat: { potong: .5, maks: 3 },
  sempurna: { luka: 30, cp: .02 },
  nama: [[.85, 'Petir Putih'], [1.12, 'Petir Biru'], [9, 'Petir Emas']], ungu: 'Petir Ungu'
};
