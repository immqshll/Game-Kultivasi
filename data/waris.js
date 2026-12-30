/* ============================================================
   WASIAT & WARISAN: surat wasiat, giok wasiat, harta peninggalan, dan sengketa. Dipakai fitur/waris.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.waris = {
  tanda: 4e6, maju: 15e6, giok: 60,        // biaya: tanda tangan notaris, sidang, batu roh per ranah untuk giok
  urus: { ada: .05, tanpa: .15 }, jual: .85, // biaya pengurusan harta, dan nilai benda yang dijual karena tidak ditunjuk
  warna: ['#2f9e6b', '#d4a017', '#4a7fc1', '#c2557f', '#8a63c9', '#cf6b35', '#3a9ea5', '#8b7355'],
  // pola cepat: nama, ikon, keterangan
  pola: {
    adat: ['Menurut adat', 'gate', 'Pasangan 25%, sisanya rata untuk anak'],
    anak: ['Utamakan anak', 'bayi', 'Pasangan 10%, anak-anak 90%'],
    pasangan: ['Utamakan pasangan', 'heart', 'Pasangan 60%, anak-anak 40%'],
    amal: ['Berbagi', 'mata', '20% untuk panti dan dapur umum, sisanya menurut adat']
  },
  // pesan terakhir: nama, ikon, isi, akibat untuk penerus
  pesan: {
    rukun: ['Tetaplah satu meja', 'pesta', 'Kalau bertengkar, bertengkarlah sambil makan. Jangan pulang sebelum piringnya kosong.', 'Saudara lebih akrab +12, risiko sengketa −8%'],
    langit: ['Jangan takut tinggi', 'mount', 'Langit hanya terlihat jauh dari kursi yang empuk.', 'Penerus yang berkultivasi mendapat qi, yang tidak menjadi lebih cerdas'],
    jujur: ['Tidurlah nyenyak', 'moon', 'Carilah uang yang tidak membuatmu terbangun jam tiga pagi.', 'Karma penerus +15'],
    nikmat: ['Lihat sorenya', 'matahari', 'Aku terlalu sering melewatkan sore. Kamu jangan.', 'Bahagia penerus +15, sehat +5']
  },
  bicara: [
    ['{n} sedang menyiram tanaman saat aku membuka pembicaraan.', ['Bilang aku ingin keinginannya dihormati, bukan ditebak', 'Bertanya sambil melihat surat rumah', 'Bertanya siapa yang dapat paling banyak']],
    ['{n} tertawa. "Kamu mau aku cepat pergi, ya?"', ['Tertawa juga, lalu bilang aku ingin kami tidak bertengkar nanti', 'Bilang hanya penasaran', 'Diam terlalu lama']],
    ['{n} menunjuk kotak tua di atas lemari.', ['Minta diceritakan isinya satu per satu', 'Tawarkan untuk menyimpannya', 'Tanya berapa harganya']]
  ],
  umum: [
    ['Semua orang duduk. Teh sudah dituang, tapi tidak ada yang minum.', ['Mulai dari alasanku, baru angkanya', 'Bacakan angkanya dengan cepat', 'Bilang ini tidak bisa diganggu gugat']],
    ['Ada yang bertanya kenapa bagiannya berbeda.', ['Jelaskan kebutuhan tiap orang, dan minta pendapatnya', 'Bilang nanti juga mengerti', 'Bilang itu hakku']],
    ['Ruangan mendadak sunyi.', ['Ceritakan satu kenangan tentang tiap orang', 'Tawarkan kue', 'Menutup map dan berdiri']]
  ],
  musyawarah: [
    ['{s} mengetuk meja pelan. "Siapa yang mau bicara dulu?"', ['Persilakan saudaraku, lalu dengarkan sampai habis', 'Bicara duluan dengan tenang', 'Menyela sebelum ada yang mulai']],
    ['Saudaraku mengeluarkan daftar barang yang dulu dijanjikan padanya.', ['Cocokkan bersama, dan akui yang memang benar', 'Bilang akan kupikirkan', 'Bilang daftar itu karangan']],
    ['Seseorang menyebut siapa yang paling sering menjenguk.', ['Akui yang dikerjakan semua orang, termasuk dia', 'Sebut jadwalku yang padat', 'Hitung jumlah kunjunganku keras-keras']],
    ['Nasi kotak datang di tengah perdebatan.', ['Usul makan dulu, dan suapkan lelucon lama keluarga', 'Makan sambil tetap diam', 'Pulang membawa nasi kotakku']]
  ],
  sidang: [
    ['Hakim meminta bukti pembagian yang pernah dijanjikan.', ['Tunjukkan surat, tanggal, dan nama saksinya', 'Ceritakan yang kuingat', 'Bilang semua orang juga tahu']],
    ['Saudaraku menangis di kursi seberang.', ['Tetap sopan, dan sampaikan tuntutan apa adanya', 'Menunduk sampai selesai', 'Bilang itu air mata buatan']],
    ['Hakim bertanya apakah aku mau berdamai.', ['Sebutkan syarat yang masuk akal', 'Bilang akan kupikirkan', 'Bilang tidak akan pernah']]
  ],
  akhirOrtu: ['Di laci mejanya ada kacamata, karet gelang, dan buku catatan belanja.', 'Radio kecilnya masih menyala saat kami membuka kamarnya.', 'Ada satu amplop untuk tiap orang. Isinya foto, bukan uang.'],
  bisik: ['Giok itu hangat. "{p}" Suaranya persis seperti dulu.', 'Cahaya hijau merambat di telapak tanganku. "{p}"', 'Aku menempelkannya di dahi. Tercium bau teh dari rumah lama. "{p}"']
};
