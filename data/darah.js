/* ============================================================
   KLAN DARAH MALAM. Dipakai fitur/darah.js. Klan, aturan, dan kekuatannya karangan sendiri. Hanya untuk 18+.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.darah = {
  klan: { perak: ['Rumah Sayap Perak', 'bird', 'Cepat dan sulit ditangkap', '#aab6d8'], mawar: ['Garis Mawar Kelam', 'heart', 'Tatapannya membuat orang lupa mau bilang apa', '#b34566'], akar: ['Akar Merah Tua', 'eKayu', 'Tubuhnya sekeras kayu besi', '#8a3b2f'] },
  tingkat: ['Tunas malam', 'Penjaga lorong', 'Tamu aula', 'Pewaris bulan', 'Tetua muda', 'Bangsawan malam'], esensi: [0, 20, 50, 95, 155, 230],
  minum: { klinik: ['Kantong dari klinik donor', 'cross', 4e6, 40, 0, 1, 'Resmi, dingin, dan rasanya seperti hari Senin'], ternak: ['Peternakan di pinggir kota', 'beast', 1e6, 26, 0, 3, 'Sapinya bahkan tidak menoleh'], embun: ['Embun merah bulan', 'moon', 0, 34, 1, 0, 'Butuh kultivasi · 25 energi · qi naik'], orang: ['Leher orang asing', 'mask', 0, 60, -9, 16, 'Paling mengenyangkan, paling disesali'] },
  kuat: { sayap: ['Sayap Malam', 'bird', 'Tempur +3% tiap tingkat', 'perak'], tatap: ['Tatapan Beludru', 'mata', 'Rupawan +2 tiap tahun tiap tingkat', 'mawar'], kulit: ['Kulit Kayu Besi', 'perisai', 'Sehat +3 tiap tahun tiap tingkat', 'akar'], kabut: ['Tubuh Kabut', 'kabut', 'Rahasia dan kecurigaan lebih cepat reda', 'perak'], telinga: ['Telinga Sunyi', 'suara', 'Bisa mendengar rahasia pasangan dan musuh', 'mawar'] },
  biaya: [12, 24, 40], // esensi untuk tiap tingkat kekuatan
  aula: [
    ['Dua tamu berebut kursi di dekat jendela tertutup.', ['Tawarkan kursiku, dan berdiri di dekat tetua', 'Menunggu siapa yang menang', 'Duduk di kursi itu lebih dulu']],
    ['Tetua bertanya apa yang paling kurindukan dari siang hari.', ['Jawab jujur: suara anak-anak pulang sekolah', 'Jawab bahwa aku tidak merindukan apa pun', 'Balik bertanya']],
    ['Seorang tunas malam gemetar karena haus.', ['Berikan gelasku, dan temani dia', 'Panggil penjaga', 'Menertawakannya bersama yang lain']]
  ],
  ajak: [['Aku menjelaskan semuanya pada {n}, termasuk bagian yang menakutkan.', ['Biarkan dia berpikir selama yang dia butuhkan', 'Bilang ini satu-satunya cara bersama selamanya', 'Memohon']]],
  sembuh: [['Benang matahari', 'matahari', 'Mengumpulkan cahaya pertama selama tujuh fajar', 'tepat'], ['Teh akar putih', 'herb', 'Meramu penawar dari sebelas bahan', 'ingat'], ['Berdiri di ambang pagi', 'gate', 'Bertahan sampai matahari terlihat penuh', 'cerita']],
  ambang: [['Kulitku mulai berasap. Seseorang memanggil namaku dari dalam rumah.', ['Tetap berdiri, dan menyebut nama orang yang kurindukan', 'Melangkah mundur sedikit', 'Berlari masuk']]],
  pangkat: ['Relawan fajar', 'Penjaga jendela', 'Pelacak', 'Pemburu fajar', 'Kepala jaga'], buru: [0, 25, 60, 110, 180],
  lawan: ['Tunas malam yang kelaparan', 'Penculik berkerah tinggi', 'Pendengkur loteng', 'Si Payung Hitam di Siang Hari', 'Tetua yang lupa aturan'],
  tolong: [['Korban itu masih linglung, dan takut pada jendela.', ['Temani sampai matahari terbit, lalu buka tirainya pelan-pelan', 'Antar ke klinik', 'Bilang itu hanya mimpi']], ['Seorang ibu bertanya kenapa anaknya hanya mau bermain malam hari.', ['Dengarkan dulu, lalu ajari tanda-tandanya', 'Beri dia bawang putih', 'Menyuruhnya pindah rumah']]]
};
