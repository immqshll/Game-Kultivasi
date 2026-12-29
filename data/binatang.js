/* Data fitur BINATANG ROH: 12 jenis (3 bentuk), 8 sifat, 4 tugas */
window.DATA = window.DATA || {};
DATA.binatang = {
  // bentuk badan (b): kaki, burung, ular, kura, kera, kupu; w = [warna badan, warna perut, warna hiasan]; x = ciri; p = peluang telur
  jenis: {
    rubah: { n: ['Rubah Ekor Sembilan', 'Rubah Api Surgawi', 'Permaisuri Rubah Langit'], el: 'Api', b: 'kaki', w: ['#f97316', '#fff7ed', '#7c2d12'], x: 'ekor', p: 3 },
    harimau: { n: ['Harimau Petir Ungu', 'Harimau Guntur', 'Raja Harimau Halilintar'], el: 'Petir', b: 'kaki', w: ['#a78bfa', '#f5f3ff', '#3b0764'], x: 'loreng', p: 3 },
    phoenix: { n: ['Phoenix Api Kecil', 'Phoenix Merah', 'Phoenix Matahari'], el: 'Api', b: 'burung', w: ['#ef4444', '#fde68a', '#f59e0b'], x: 'jambul', p: 2 },
    kura: { n: ['Kura-kura Hitam Purba', 'Kura-kura Samudra', 'Xuanwu Penjaga Utara'], el: 'Air', b: 'kura', w: ['#334155', '#94a3b8', '#0ea5e9'], x: '', p: 3 },
    ular: { n: ['Ular Giok Hijau', 'Ular Giok Seribu Tahun', 'Naga Giok'], el: 'Kayu', b: 'ular', w: ['#22c55e', '#dcfce7', '#14532d'], x: '', p: 3 },
    bangau: { n: ['Bangau Awan Putih', 'Bangau Angin Barat', 'Bangau Abadi'], el: 'Angin', b: 'burung', w: ['#f8fafc', '#e2e8f0', '#dc2626'], x: 'paruh', p: 3 },
    naga: { n: ['Naga Azure Suci', 'Naga Azure Sungai Langit', 'Kaisar Naga Azure'], el: 'Air', b: 'ular', w: ['#0ea5e9', '#e0f2fe', '#facc15'], x: 'tanduk', p: 1 },
    qilin: { n: ['Qilin Salju', 'Qilin Kristal', 'Qilin Musim Abadi'], el: 'Es', b: 'kaki', w: ['#a5f3fc', '#ecfeff', '#0e7490'], x: 'tanduk', p: 1 },
    serigala: { n: ['Serigala Perak', 'Serigala Bulan', 'Pemangsa Bulan'], el: 'Logam', b: 'kaki', w: ['#94a3b8', '#f1f5f9', '#1e293b'], x: '', p: 3 },
    kera: { n: ['Kera Batu', 'Kera Emas', 'Kera Sakti Penantang Langit'], el: 'Tanah', b: 'kera', w: ['#a16207', '#fde68a', '#facc15'], x: '', p: 2 },
    rusa: { n: ['Rusa Cahaya', 'Rusa Musim Semi', 'Rusa Dewa Hutan'], el: 'Kayu', b: 'kaki', w: ['#d9a066', '#fef3c7', '#4d7c0f'], x: 'ranggah', p: 3 },
    kupu: { n: ['Kupu-kupu Mimpi', 'Kupu-kupu Seribu Mimpi', 'Penenun Mimpi'], el: 'Angin', b: 'kupu', w: ['#c084fc', '#f0abfc', '#4c1d95'], x: '', p: 2 }
  },
  sifat: { berani: ['Pemberani', 'Cocok bertarung'], sayang: ['Penyayang', 'Kesetiaannya naik lebih cepat'], malas: ['Pemalas', 'Latihan kurang mempan, istirahat lebih manjur'], rakus: ['Rakus', 'Makan memberi kesetiaan dua kali lipat'], cerdik: ['Cerdik', 'Cocok mencari herba'], setia: ['Setia', 'Tidak pernah menolak tugas'], pemalu: ['Pemalu', 'Cocok menjaga, kurang suka bertarung'], riang: ['Riang', 'Bermain memberi kesetiaan dua kali lipat'] },
  tugas: { tarung: ['Bertarung', 'sword', 'Ikut di semua pertarunganku'], jaga: ['Menjaga', 'gate', 'Qi +3% dan rugi di alam rahasia berkurang'], cari: ['Mencari herba', 'herb', 'Membawa herba tiap tahun'], rehat: ['Istirahat', 'lotus', 'Kesetiaan pulih'] },
  // kemampuan menurut elemen, terbuka setelah evolusi pertama
  jurus: { Api: 'Bisa membakar musuh', Air: 'Bisa memulihkan HP-ku', Kayu: 'Bisa meracuni musuh', Logam: 'Bisa merobek perisai musuh', Tanah: 'Bisa memberiku perisai', Petir: 'Bisa menyambar dua kali', Angin: 'Bisa membuatku menghindar', Es: 'Bisa membekukan musuh' },
  bahan: { Api: 'bijih', Logam: 'bijih', Kayu: 'bulu', Tanah: 'bulu', Angin: 'sutra', Air: 'mutiara', Es: 'mutiara', Petir: 'pecahan' },
  // syarat evolusi: [tingkat, kesetiaan, jumlah latihan]
  evo: [[15, 60, 45], [64, 80, 120]]
};
