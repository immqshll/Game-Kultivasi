/* ============================================================
   LOMPAT WAKTU: semua angka, pilihan, dan bobot peristiwa. Dipakai fitur/lompat.js.
   ============================================================ */
window.DATA = window.DATA || {};
DATA.lompat = {
  pilihan: [[1, '1 tahun', 0], [10, '10 tahun', 0], [100, '100 tahun', 1], [1000, '1.000 tahun', 1]], // tahun, teks, 1 = hanya Alam Abadi
  siklus: 10,                       // restu, wibawa, dan hubungan turun sekali tiap sekian tahun
  lantai: { rel: 30, mesra: 40, restu: 30, wib: 30, setia: 30, rep: 0 }, // karena lompatan, nilai tidak turun di bawah ini (atau di bawah nilai awal kalau memang sudah lebih rendah)
  hasil: .9,                        // hasil kegiatan dibanding bermain manual yang rajin
  naik: { restu: [2, 75], wib: [2, 75], rel: [1, 85], mesra: [2, 80] }, // [per tahun, batas]
  sehat: 40, sisa: .1, dekat: 70, terancam: 5,
  potong: 26, coba: 80,             // milidetik: satu potongan hitungan, dan batas waktu menghitung perkiraan
  // id: nama, ikon, warna, keterangan Alam Abadi, keterangan dunia fana, kata kerja di catatan
  kegiatan: {
    kult: ['Berkultivasi', 'lotus', '#bbf7d0', 'Qi jauh lebih banyak', 'Qi jauh lebih banyak', 'berkultivasi'],
    abdi: ['Mengabdi', 'crown', '#fde68a', 'Jasa istana dan restu Kaisar', 'Kontribusi dan wibawa di sekte', 'mengabdi'],
    kelana: ['Berkelana', 'plane', '#bfdbfe', 'Bahan dan penjelajahan wilayah', 'Herba dan sedikit batu roh', 'berkelana'],
    dekat: ['Bersama orang terdekat', 'heart', '#fbcfe8', 'Hubungan terjaga dan naik pelan', 'Hubungan terjaga dan naik pelan', 'hidup bersama orang-orang terdekat']
  },
  // bobot peristiwa untuk ringkasan; yang tidak cocok dianggap rutin
  penting: [[/meninggal dunia/i, 100], [/warisan|peninggalan/i, 70], [/ku menikah dengan/, 72], [/^Tantangan /, 97], [/dipenjara|menggugat cerai|bercerai|memutuskanku/i, 95], [/dipecat|Kena PHK|kehilangan pekerjaan/i, 90], [/Lulus |Hari pertama masuk/i, 85], [/Impian tercapai/i, 84], [/Tubuhku naik|Pemahaman\w* naik|diangkat menjadi|Dipromosikan|naik pangkat/i, 80], [/menikah dengan|dikaruniai anak/i, 70], [/peradaban|kerajaan berdiri|Makhluk berakal|kultivator pertama|dunia(ku| kecil)/i, 66], [/warisan/i, 62], [/telur/i, 50], [/didiagnosis|mendiagnosis|sakit|burnout/i, 46], [/Pernikahanku .* sudah/i, 40], [/pensiun|naik jabatan|lulus SMA|masuk SD/i, 34], [/ulang tahun/i, 20], [/Naik ke|mencapai|tahap \d/i, 18]]
};
