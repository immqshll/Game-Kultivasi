/* ============================================================
   IKATAN PERNIKAHAN: perjanjian, konseling, kepercayaan, perpisahan, dan rujuk. Dipakai fitur/ikrar.js. Semua tokohnya dewasa.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.ikrar = {
  // pembagian harta kalau berpisah: nama, bagian uangku yang lepas, beban saat meminta persetujuan, keterangan
  harta: { campur: ['Harta bersama', .4, 0, 'Uangku berkurang 40% kalau berpisah'], adil: ['Dibagi menurut penghasilan', .25, -8, 'Uangku berkurang 25% kalau berpisah'], pisah: ['Harta terpisah', .08, -22, 'Uangku berkurang 8% kalau berpisah'] },
  // butir tambahan: nama, ikon, beban, keterangan, 1 = butuh kultivasi
  butir: { d: ['Denda ketidaksetiaan', 'money', -5, 'Yang tidak setia menanggung 15% lebih banyak'], a: ['Mengasuh anak bersama', 'bayi', 8, 'Anak jauh lebih tenang kalau kami berpisah'], s: ['Sumpah Dao', 'yin', -10, 'Keduanya tidak bisa menyembunyikan apa pun. Yang melanggar diserang iblis hati', 1] },
  notaris: 5e6, denda: .15,
  // konseling: pokok bahasan
  sesi: 2, biayaSesi: 3e6,
  topik: {
    dengar: ['Saling mendengar', 'phone', 'Percaya naik paling banyak', { per: 13, hgt: 5 }, [
      ['Konselor meminta kami mengulang kalimat satu sama lain.', ['Ulangi dengan kata-kataku, lalu tanya apakah sudah tepat', 'Ulangi persis seperti burung beo', 'Koreksi kalimatnya']],
      ['Dia bilang aku sering memotong pembicaraan.', ['Akui, dan minta diingatkan dengan satu isyarat', 'Diam sampai sesi selesai', 'Memotongnya untuk membela diri']],
      ['Ada jeda panjang. Semua orang menatap karpet.', ['Tunggu, lalu ucapkan hal yang paling sulit kukatakan', 'Bertanya soal jadwal berikutnya', 'Melihat jam']]]],
    waktu: ['Waktu berdua', 'hourglass', 'Kemesraan naik paling banyak', { per: 4, hgt: 14 }, [
      ['Kapan terakhir kami tertawa berdua?', ['Ceritakan kejadiannya, lalu tetapkan malam khusus tiap minggu', 'Bilang sering, tapi lupa kapan', 'Bilang tidak penting']],
      ['Kami diminta menulis tiga hal yang disukai dari pasangan.', ['Tulis hal kecil yang jarang diperhatikan orang', 'Tulis yang umum saja', 'Tulis satu dan minta waktu tambahan']],
      ['Ponselku berbunyi di tengah sesi.', ['Matikan tanpa melihatnya', 'Lihat sebentar lalu simpan', 'Angkat di dalam ruangan']]]],
    luka: ['Luka lama', 'cross', 'Menyelesaikan masalah dan mempercepat pemulihan', { per: 9, hgt: 7 }, [
      ['Masalah lama muncul lagi, untuk kesekian kalinya.', ['Tanya apa yang belum selesai baginya', 'Minta maaf sekali lagi', 'Bilang itu sudah lewat']],
      ['Dia menangis. Konselor tidak berkata apa-apa.', ['Geser kursiku ke sebelahnya', 'Sodorkan tisu', 'Menjelaskan sisi ceritaku']],
      ['Konselor bertanya apa yang kutakutkan.', ['Jawab jujur, walaupun suaraku bergetar', 'Jawab dengan bercanda', 'Bilang tidak ada']]]]
  },
  // tanda yang membuatku bertanya-tanya: [tanda, alasan kalau dia setia]
  tanda: [
    ['{n} sering pulang larut dan menjawab pendek.', 'Dia mengambil lembur diam-diam untuk membelikanku hadiah.'],
    ['{n} mengganti sandi ponselnya.', 'Dia menyimpan daftar tamu pesta kejutan untukku.'],
    ['{n} tersenyum pada layar, lalu buru-buru membaliknya.', 'Grup keluarganya sedang berbagi foto masa kecilku.'],
    ['{n} memakai wewangian baru tanpa bilang apa-apa.', 'Itu contoh gratis dari toko, dan dia lupa menceritakannya.'],
    ['Ada struk makan malam untuk dua orang di saku {n}.', 'Dia menemani teman lamanya yang baru kehilangan pekerjaan.']
  ],
  // godaan: [situasi, balasan kalau kujauhi]
  godaan: [
    ['Rekan lama mengirim pesan setiap larut malam.', 'Aku menjawab bahwa sudah malam, lalu mematikan ponsel dan membuatkan teh untuk dua orang.'],
    ['Seseorang di kelas olahraga selalu memilih tempat di sebelahku.', 'Besoknya aku datang bersama pasanganku. Dia tersenyum maklum dan pindah barisan.'],
    ['Kenalan dari perjalanan dinas mengajakku makan malam berdua.', 'Aku mengusulkan makan siang bersama seluruh tim. Ajakan itu tidak pernah datang lagi.']
  ],
  alasan: [
    ['"Kamu dari mana?"', ['Sebut tempat yang memang sempat kusinggahi', 'Bilang macet', 'Balik bertanya kenapa dia curiga']],
    ['"Siapa yang menelepon malam-malam?"', ['Sebut urusan kerja yang memang ada', 'Bilang salah sambung', 'Marah karena ditanya']],
    ['"Bajumu wangi, tapi bukan wangi rumah kita."', ['Bilang mampir ke toko dan mencoba contoh wewangian', 'Bilang dipeluk rekan yang berulang tahun', 'Diam dan masuk kamar']]
  ],
  mantan: [
    ['Kami bertemu di depan sekolah, sama-sama datang terlalu awal.', ['Tanya kabarnya, dan dengarkan jawabannya', 'Mengangguk dan membahas cuaca', 'Pura-pura menelepon']],
    ['Dia mengembalikan kotak barangku yang tertinggal.', ['Berterima kasih, lalu tawarkan minum', 'Menerimanya di pagar', 'Bilang buang saja']],
    ['Lagu kami diputar di warung, dan dia ada di meja sebelah.', ['Tersenyum, dan bilang aku masih ingat', 'Minum lebih cepat', 'Minta lagunya diganti']],
    ['Dia bertanya apakah aku bahagia sekarang.', ['Jawab jujur tanpa menyalahkannya', 'Bilang lumayan', 'Bilang lebih bahagia daripada dulu']]
  ],
  pulih: { tahun: 6, target: 100, jujur: 14, sesi: 16, waktu: 10 }, // pemulihan setelah ketidaksetiaan
  curiga: { dasar: 4, renggang: 7, ragu: 6 }, goda: { dasar: 3, renggang: 9 },
  pisah: { baik: 8e6, gugat: 25e6 }, rujuk: { maks: 2, tahun: 1, rel: 60 }
};
