/* ============================================================
   PASPOR & KEWARGANEGARAAN. Dipakai fitur/paspor.js. Urutan negara sama dengan CTRY di index.html.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.paspor = {
  buat: 650e3, berlaku: 10, visa: 4e6, panjang: 5e6, izin: 3, tetap: 5, warga: 8, pindah: 50e6, libur: 20e6,
  // negara: [ketat, sambutan, roh penjaga, cerita cap roh, oleh-oleh]
  negara: [
    [0, 'Udara hangat dan suara penjual sate menyambutku di gerbang bandara.', 'Roh Beringin Tua', 'Akar gantungnya menunjuk ke arah yang kucari, lalu menepuk pundakku.', 'gula aren'],
    [6, 'Papan petunjuknya terbaca, tapi logatnya membuatku tersenyum.', 'Roh Hujan Sore', 'Dia turun tepat jam empat dan meminjam payungku.', 'kopi putih'],
    [18, 'Keretanya datang tepat di detik yang tertulis.', 'Roh Seribu Lonceng Angin', 'Semua lonceng berhenti sebentar supaya dia bisa mendengar namaku.', 'kue kacang merah'],
    [16, 'Udara dingin, dan semua orang berjalan cepat.', 'Roh Harimau Salju Kecil', 'Dia tidur di pangkuanku dan meninggalkan bulu putih di paspor.', 'teh gandum'],
    [26, 'Porsi makanannya cukup untuk tiga orang.', 'Roh Ngarai Bergema', 'Dia mengulang kalimatku, tapi dengan nasihat di ujungnya.', 'selai kacang'],
    [20, 'Semua roda berputar tanpa suara, dan sampahnya dipilah lima.', 'Roh Hutan Jam', 'Jam di dadanya berdetak lebih lambat kalau aku berbohong.', 'roti hitam'],
    [14, 'Langitnya paling lebar yang pernah kulihat.', 'Roh Bukit Pasir', 'Dia menulis namaku di pasir, dan angin menolak menghapusnya.', 'kurma'],
    [30, 'Gunungnya seperti lukisan, dan harganya juga.', 'Roh Danau Kaca', 'Pantulanku di danau menunduk lebih dulu.', 'cokelat']
  ],
  kode: ['ID', 'MY', 'JP', 'KR', 'US', 'DE', 'SA', 'CH'],
  dalam: ['Bali', 'Raja Ampat', 'Labuan Bajo', 'Bromo', 'Danau Toba', 'Derawan'],
  teman: { sendiri: ['Sendirian', 'orang', 1], berdua: ['Berdua dengan pasangan', 'heart', 1.8], keluarga: ['Bersama keluarga', 'pesta', 2.6] },
  wawancara: [
    ['Petugas menatap berkasku. "Kenapa ingin tinggal di sana?"', ['Jelaskan pekerjaan dan rencanaku dengan runtut', 'Bilang suka pemandangannya', 'Bilang ikut-ikutan teman']],
    ['"Bagaimana kalau bekalmu habis?"', ['Tunjukkan tabungan dan rencana cadangan', 'Bilang akan mencari jalan', 'Bilang pasti ada yang membantu']],
    ['"Kapan terakhir kamu melanggar aturan?"', ['Jawab jujur dan ceritakan pelajarannya', 'Bilang tidak ingat', 'Bilang aturan dibuat untuk dilanggar']]
  ],
  acara: ['Kami memasak rendang untuk empat puluh orang di dapur yang dirancang untuk dua.', 'Seseorang membawa angklung. Tetangga mengetuk pintu, bukan untuk marah, tapi untuk ikut.', 'Lomba makan kerupuk di tengah salju. Kerupuknya kalah, semua orang menang.']
};
