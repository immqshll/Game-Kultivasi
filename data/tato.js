/* ============================================================
   TATO & SEGEL ROH. Dipakai fitur/tato.js. Semua motif gambar asli buatan sendiri. Hanya untuk 18+.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.tato = {
  umur: 18,
  // tempat: nama, biaya, sakit, terlihat saat bekerja, titik gambar
  tempat: { lengan: ['Lengan', 3e6, 1, 1, [106, 92]], gelang: ['Pergelangan', 1.5e6, 2, 1, [214, 126]], dada: ['Dada', 5e6, 3, 0, [160, 76]], punggung: ['Punggung', 9e6, 2, 0, [160, 104]], betis: ['Betis', 3.5e6, 2, 0, [146, 176]], leher: ['Leher', 2.5e6, 3, 1, [160, 52]] },
  // motif: nama, warna, gambar (kotak 24x24), makna
  motif: {
    ombak: ['Ombak Selatan', '#2f7fb8', 'M2 14q4-8 8 0t8 0 4-3M2 20q4-8 8 0t8 0 4-3', 'Untuk yang pernah jatuh dan kembali'],
    kecubung: ['Bunga Kecubung', '#8a4fc0', 'M12 21V12M12 12Q3 10 5 3q5 1 7 9Q21 10 19 3q-5 1-7 9', 'Indah, dan tidak bisa sembarangan disentuh'],
    enggang: ['Enggang Terbang', '#22563f', 'M2 13q6-8 11-3q3-6 9-5q-3 3-6 6q-2 7-7 7q1-4-1-6q-3 0-6 1', 'Setia pada satu arah pulang'],
    akar: ['Akar Beringin', '#7a5230', 'M12 2v9M12 11q-7 1-8 10M12 11q7 1 8 10M12 11q-2 5-2 10M12 11q2 5 3 10', 'Keluarga yang tidak terlihat, tapi menahan'],
    sabit: ['Bulan Perak', '#5b6f95', 'M16 3A10 10 0 1 0 20 17A8 8 0 0 1 16 3z', 'Teman untuk orang yang bekerja malam'],
    ikan: ['Ikan Kembar', '#d2622a', 'M3 8q6-6 12 0l5-4v8l-5-4q-6 6-12 0M21 17q-6-5-11 0l-5-3v7l5-3q5 4 11-1', 'Dua orang, satu aliran'],
    kilat: ['Kilat Tiga Cabang', '#c9971c', 'M13 1L5 13h6l-3 10 11-13h-7l5-9z', 'Keputusan yang diambil dalam sekejap'],
    naga: ['Naga Tidur', '#a8322d', 'M4 19q-3-8 5-9q7 0 6-5q6 1 5 7q-1 7-9 6q-3 0-3-3', 'Kekuatan yang tidak perlu dipamerkan']
  },
  laser: 3, biayaLaser: 6e6,
  // segel: nama, ikon, efek per tingkat, kunci, nilai, ledakan
  segel: {
    naga: ['Segel Naga Tidur', 'sword', 'Tempur +4% tiap tingkat', 'cp', .04, 'Qi melonjak, tempur padam sampai tahun depan', [160, 104]],
    teratai: ['Segel Teratai Dalam', 'lotus', 'Qi +3% tiap tingkat', 'qi', .03, 'Qi melonjak besar', [160, 76]],
    kura: ['Segel Kura-Kura Purba', 'perisai', 'Sehat +1 tiap tahun tiap tingkat', 'hea', 1, 'Sehat pulih 30', [146, 176]],
    angin: ['Segel Sayap Angin', 'eAngin', 'Energi awal tahun +8 tiap tingkat', 'en', 8, 'Energi +60 sekarang', [214, 126]],
    bulan: ['Segel Bulan Kembar', 'moon', 'Bahagia +1 tiap tahun tiap tingkat', 'hap', 1, 'Bahagia +20', [160, 52]]
  },
  maks: 3, batu: 180,
  formal: /Polisi|Tentara|Guru|Hakim|Diplomat|Pilot|Dokter|Perawat|Manajer|Agen|Astronot/
};
