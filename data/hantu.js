/* ============================================================
   RUMAH BERHANTU. Dipakai fitur/hantu.js. Semua penghuninya karangan sendiri: tidak jahat, hanya belum selesai.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.hantu = {
  // penghuni: nama, julukan, tanda, tiga petunjuk, keinginan yang benar, cerita saat selesai, keahlian di wisata
  jiwa: {
    piano: ['Noni Amira', 'Pianis Tanpa Penonton', 'Piano di ruang tamu berbunyi tiap jam sebelas, padahal aku tidak punya piano.', ['Nadanya selalu berhenti di tempat yang sama.', 'Di balik wallpaper ada poster konser yang dibatalkan karena hujan.', 'Setiap kali aku duduk diam mendengarkan, lampu menyala lebih terang.'], 'tonton', 'Nada terakhirnya akhirnya terdengar. Dia membungkuk pada kursi-kursi kosong, dan aku bertepuk tangan sampai telapakku panas.', 'Musik pembuka'],
    sumur: ['Pak Darmo', 'Penjaga Sumur', 'Ember di belakang rumah terisi sendiri setiap subuh.', ['Airnya selalu diletakkan di depan pintu tetangga, bukan pintuku.', 'Tetangga bercerita dulu ada tukang air yang tidak pernah terlambat.', 'Di dinding sumur ada catatan: "Bu Siti, dua ember, belum diantar".'], 'antar', 'Aku mengantar dua ember air ke cucu Bu Siti. Di belakangku terdengar siulan, makin jauh, makin ringan.', 'Kejutan air dingin'],
    petak: ['Ujang', 'Anak Petak Umpet', 'Terdengar hitungan dari dalam lemari. Selalu berhenti di sembilan.', ['Ada coretan tinggi badan di balik pintu, sampai umur tujuh.', 'Dia tertawa kalau aku pura-pura mencarinya.', 'Teman-temannya dulu pulang karena hari sudah gelap, dan lupa memberitahunya.'], 'temukan', '"Ketemu!" kataku di depan lemari ketiga. Dia keluar sambil cemberut, lalu berlari melewatiku ke arah suara yang hanya dia dengar.', 'Tawa di lorong'],
    jam: ['Tuan Gerardus', 'Tukang Jam Pukul Tiga', 'Semua jam di rumah ini berhenti di pukul tiga, lalu berjalan lagi.', ['Di loteng ada kotak perkakas kecil dengan satu jam yang belum selesai.', 'Jam itu diukir: "Untuk Lena, hari ulang tahunnya".', 'Setiap kali aku menyentuh perkakasnya, detaknya menjadi pelan dan sabar.'], 'selesaikan', 'Roda gigi terakhir masuk dengan bunyi klik. Jam itu berdetak, dan pukul tiga lewat begitu saja untuk pertama kalinya.', 'Jarum berputar mundur'],
    dapur: ['Mbok Rat', 'Juru Masak Tanpa Pesanan', 'Dapurku berbau soto setiap malam Jumat, dan kompornya hangat.', ['Panci yang paling besar selalu pindah ke depan.', 'Ada buku resep dengan catatan: "kurang satu orang, jangan mulai makan".', 'Kursi ditarik sendiri, tepat sejumlah penghuni rumah.'], 'makan', 'Semua kursi terisi, dan semua mangkuk habis. Seseorang mencuci panci sambil bersenandung, lalu sunyi.', 'Aroma yang menuntun'],
    payung: ['Laksmi', 'Pengantin Payung', 'Selalu ada payung basah di depan pintu, walaupun tidak hujan.', ['Payungnya payung pengantin, dan gagangnya digenggam terlalu lama.', 'Di saku kebaya tua ada surat yang tidak pernah terkirim.', 'Dia hanya terlihat dari jendela yang menghadap stasiun.'], 'kirim', 'Alamat di surat itu masih ada, dan yang menerimanya cucu seseorang. Payung di depan pintu akhirnya kering.', 'Sosok di jendela'],
    leluhur: ['Leluhurku sendiri', 'Yang Rindu Rumah', 'Foto keluarga di dinding selalu miring ke arah bukit makam.', ['Bunga di vas layu tepat sehari setelah kuganti.', 'Bau tanah basah muncul tiap kali aku menyebut namanya.', 'Dalam mimpi, dia berdiri di rumput yang terlalu tinggi.'], 'rawat', 'Rumput makamnya sudah rapi. Malam itu fotonya lurus dengan sendirinya, dan seseorang membetulkan selimutku.', 'Bisikan nama']
  },
  keinginan: { tonton: ['Mendengarkan pertunjukannya sampai selesai', 'music'], antar: ['Menyelesaikan antaran terakhirnya', 'eAir'], temukan: ['Menemukannya, dan bilang permainannya sudah selesai', 'murid'], selesaikan: ['Menyelesaikan pekerjaan tangannya', 'hourglass'], makan: ['Makan bersama satu meja penuh', 'cauldron'], kirim: ['Mengirimkan surat yang tertunda', 'surat'], rawat: ['Merawat makamnya', 'herb'] },
  rumah: ['Rumah tua di ujung jalan', .55], muncul: 2.5, kotor: 6, tambah: 9,
  periksa: [
    ['Lampu mati, dan ada langkah kaki di lantai atas.', ['Naik pelan-pelan sambil menyebut namaku', 'Menunggu di tangga', 'Berteriak supaya dia pergi']],
    ['Pintu kamar terbuka sendiri, lalu menunggu.', ['Mengucap permisi, lalu masuk', 'Mengintip dari luar', 'Membantingnya sampai tertutup']],
    ['Cermin di lorong berembun, padahal udaranya kering.', ['Menulis "ada yang bisa kubantu?" di embunnya', 'Mengelapnya', 'Menutupnya dengan kain']]
  ],
  wisata: { buka: 9e7, naik: 4e7, malam: 3e6, tiket: 6e4, tingkat: ['Rumah kosong biasa', 'Bikin merinding', 'Penonton menjerit', 'Dibicarakan satu kota', 'Antre sampai tikungan', 'Legenda malam Jumat'] },
  jerit: ['Seorang bapak kekar keluar paling dulu, sambil menggendong istrinya.', 'Dua remaja bertaruh siapa yang paling berani. Keduanya kalah.', 'Seorang nenek bertepuk tangan di setiap ruangan dan minta diulang.']
};
