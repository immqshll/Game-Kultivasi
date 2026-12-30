/* ============================================================
   VAKSIN & KEBIASAAN: perlindungan, kecanduan, dan pemulihan. Dipakai fitur/kebiasaan.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.kebiasaan = {
  // vaksin: nama, biaya, berlaku (tahun, 99 = seumur hidup), umur minimal, manfaat
  vaksin: { dasar: ['Vaksin dasar anak', 5e5, 99, 0, 'Kesehatan masa kecil lebih stabil'], flu: ['Vaksin flu', 4e5, 1, 0, 'Musim wabah jauh lebih ringan'], tifoid: ['Vaksin tifoid', 6e5, 3, 2, 'Risiko tifus kronis turun'], tetanus: ['Vaksin tetanus', 3e5, 10, 6, 'Luka tidak menjadi infeksi'], hepatitis: ['Vaksin hepatitis', 1.2e6, 99, 1, 'Sehat jangka panjang +1 tiap 2 tahun'] },
  embun: ['Embun penawar seratus racun', 120, 10], wabah: 7,
  // kebiasaan: nama, ikon, biaya tahunan, akibat tahunan di tingkat berat, umur, cerita
  biasa: {
    rokok: ['Rokok', 'kabut', 5e6, { hea: -5, loo: -1 }, 'Napasku pendek saat naik tangga.'],
    alkohol: ['Alkohol', 'cauldron', 9e6, { hea: -4, hap: -3 }, 'Aku lupa sebagian besar akhir pekan.'],
    judi: ['Judi', 'dice', 0, { hap: -4 }, 'Aku menghitung kemenangan, dan tidak pernah kekalahan.'],
    gim: ['Gim', 'phone', 2e6, { hea: -2, hap: -2 }, 'Matahari terbit lagi, dan aku belum tidur.'],
    medsos: ['Media sosial', 'foto', 0, { hap: -5 }, 'Jempolku membuka aplikasi sebelum mataku terbuka.'],
    belanja: ['Belanja', 'gate', 12e6, { hap: -3 }, 'Ada empat paket yang belum kubuka sejak bulan lalu.'],
    pil: ['Pil qi', 'pill', 0, { hea: -3 }, 'Tanpa pil, meridianku terasa kosong.']
  },
  ringan: 30, berat: 60, rehab: 45e6, sesi: 2e6,
  kelompok: ['Kami duduk melingkar. Ada yang sudah tujuh tahun bersih, dan tetap datang.', 'Seseorang menangis, lalu ada yang menggeser kotak tisu tanpa bicara.', 'Aku bicara tiga kalimat. Rasanya seperti menurunkan koper.'],
  cerita: [
    ['Ajakan lama datang lagi lewat pesan singkat.', ['Balas dengan ajakan lain: sarapan, bukan yang itu', 'Tidak membalas', 'Bilang "sekali ini saja"']],
    ['Hari ini berat, dan tanganku mencari kebiasaan lama.', ['Telepon orang yang kupercaya, lalu jalan kaki', 'Tidur lebih awal', 'Menyimpannya "untuk jaga-jaga"']],
    ['Konselor bertanya kapan semuanya dimulai.', ['Ceritakan dari awal, termasuk bagian yang memalukan', 'Ceritakan yang ringan saja', 'Bilang tidak ada masalah']]
  ]
};
