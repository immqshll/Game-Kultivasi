/* ============================================================
   PENGATUR KEJADIAN: semua angka dan daftar. Isi kejadian tetap di array EV (index.html), dikenali dari id-nya.
   Dipakai fitur/kejadian.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.kejadian = {
  jeda: { fana: [0, 8], abadi: [60, 10], maks: 200 }, // jeda = a + b x jumlah kemunculan: fana 8, 16, 24...; Alam Abadi 70, 80, 90...
  peluang: { baru: 1, ulang: .6, abadi: .25 },       // fana kalau masih ada yang belum pernah muncul, fana kalau semua sudah pernah, dan Alam Abadi
  mulai: 4,                                          // umur pertama kejadian acak muncul
  tolakKaisar: 2,
  wajib: ['ujianAkhirSma'],                          // selalu muncul saat syaratnya terpenuhi, di luar batas satu kejadian per tahun
  sempit: ['beasiswa'],                              // didahulukan karena syaratnya hanya berlaku satu tahun
  sekali: ['rohKakekDiDalamCincin', 'krisisParuhBaya', 'beasiswa', 'ujianAkhirSma', 'olimpiadeSains', 'reuniSekolah', 'investasiKripto', 'tawaranJadiModel', 'tawaranRokok', 'utusanDariDuniaKecil'],
  // cerita yang mirip berbagi jeda
  kembar: [['anakKucing', 'anakKucingDiDepanPintu'], ['pestaUlangTahunKejutan', 'pestaKejutan'], ['temanPinjamUang', 'pinjamUang'], ['hujanMeteor', 'hujanBintangJatuh'], ['pencerahanDao', 'pencerahanMendadak'], ['doaDariDuniaFana', 'suaraDariDuniaFana']]
};
