# Game-Kultivasi — Kehidupan Kultivasi

Game simulasi kehidupan berbasis teks dan gambar (gaya BitLife) dengan unsur kultivasi xianxia.
Lahir, sekolah, bekerja, berkeluarga, berkultivasi menembus ranah, sampai naik ke Alam Abadi —
dan permainan tetap berlanjut setelah menjadi abadi.

Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa library, tanpa build step).
Nyaman dimainkan di HP; di iPhone bisa dipasang lewat Safari → **Bagikan → Tambahkan ke Layar Utama**.

## Cara menjalankan

Buka `index.html` di browser. Tidak perlu server atau instalasi.
Progres tersimpan otomatis di `localStorage` perangkat.

## Fitur utama

- **Kehidupan:** keluarga, sekolah sampai S2, karier 30+ profesi dengan jenjang jabatan, usaha, politik, kriminal, pindah negara
- **Relasi:** NPC bernama dengan sifat, hobi, kesukaan, dan kenangan; pacaran, menikah, anak, aplikasi kencan
- **Kultivasi:** akar roh, ranah dan terobosan, sekte, alkimia, formasi, jimat, pusaka, pemahaman Dao, tempa tubuh, pertarungan
- **Dunia Kecil:** ciptakan dunia di dalam dantian dengan zona, hukum dunia, dan peradaban yang tumbuh sendiri
- **Alam Abadi:** jabatan istana langit, kediaman abadi, murid
- **Dunia hidup:** siklus ekonomi, ekosistem qi dan herba, hewan peliharaan, impian hidup, pencapaian
- **Asah Otak:** kuis pilihan ganda (matematika otomatis + bank soal) yang menaikkan kecerdasan
- **Sekolah & kuliah:** teman sekelas dan guru bernama, mapel dengan PR dan ujian berupa soal/mini-game, rapor dan ranking, ekskul dengan jabatan dan lomba berjenjang, kantin/perpustakaan/lapangan/UKS, OSIS/BEM, jurusan SMA, beasiswa, skripsi

## Struktur file

```
index.html        Game utama: tampilan, logika inti, kultivasi, karier, relasi, dll.
data/             Data murni (mudah ditambah tanpa menyentuh logika)
  npc.js            Hobi, kesukaan + harga hadiah, penjelasan sifat NPC
  soal.js           Bank soal kuis per topik
  sekolah.js        Nama sekolah, mapel, jurusan, mata kuliah, ekskul, lomba, menu kantin, buku, obrolan
  kerja.js          Kategori profesi, tugas khas, kasus pasien, resep, bug kode, kasus polisi, skenario kerja & wawancara
  usaha.js          Jenis usaha, produk, peran karyawan, lokasi, peningkatan, promosi, skenario usaha
  uang.js           Bunga bank, jenis pinjaman, saham fiktif & sektor, gaya hidup, tarif pajak
  rumah.js          Tempat sewa & milik, lingkungan, ruangan, perabot, asisten rumah
  belanja.js        Toko, merek, barang & efeknya, barang habis pakai, kalimat menawar
  lelang.js         Kategori & barang lelang, gaya menawar, kolektor, soal museum, tren
  sosmed.js         Bentuk, topik, gaya & teks postingan, komentar, DM, sponsor, kreator
  hubungan.js       Tempat kencan, obrolan, lamaran & pernikahan, pengasuhan, minat anak, acara, janji
  sehat.js          Latihan, pola makan & tidur, penyakit & faktor risiko, terapi, asuransi
  hobi.js           11 hobi, alat, karya, lomba
  politik.js        Partai fiktif, kampanye, debat, rapat, janji
  kriminal.js       Kerja kecil, aksi besar, kru, kegiatan penjara
  sekte.js          Orang sekte, aula, kegiatan, sidang, misi murid
  istana.js         Pejabat langit, titah, syarat jabatan, berkah
  wilayah.js        6 wilayah Alam Abadi: aksi, penghuni, bahan, lokasi rahasia, cerita
  tarung.js         Elemen, jurus tiap kitab, dan 8 jenis musuh
  rahasia.js        Ruang, tanda peti, penjaga, dan cerita 14 alam rahasia
  menara.js         20 aturan lantai dan 10 bos
  kediaman.js       6 ruang, benih, mutu pil, bahan pusaka roh
  binatang.js       12 jenis binatang, sifat, tugas, syarat evolusi
  faksi.js          6 faksi: misi, keuntungan, pasangan yang bersaing
  lelanglangit.js   Gaya dan selera saingan Balai Lelang Langit
  jalan.js          Tiga Jalan Agung: langkah, prinsip Dao, maklumat, perintah
  navigasi.js       Tab menu, indeks pencarian, kata semakna, letak pemandangan
  panduan.js        Isi halaman Cara Bermain
  simpanan.js       Batas dan bagian wajib untuk memeriksa file impor
fitur/            Modul fitur yang dimuat sebelum skrip utama
  inti.js           Fondasi: registri modul, migrasi save, mesin NPC, mesin kuis, mini-game, kuota, buku kas
  sekolah.js        Sekolah & kuliah
  kerja.js          Pekerjaan: lamaran & wawancara, kantor, tugas khas tiap profesi, atasan & rekan, target, promosi, cuti, resign
  usaha.js          Usaha sendiri: stok, harga, karyawan, promosi, cabang, pemasok, pesaing, laporan laba-rugi
  uang.js           Keuangan: tabungan, deposito, pinjaman & KPR, kartu kredit, skor kredit, saham, reksa dana, emas, pajak, gaya hidup, buku kas
  rumah.js          Tempat tinggal: kenyamanan, renovasi, perabot, perawatan, pindah, tetangga, asuransi, sewakan properti
  belanja.js        Belanja: 8 toko, keranjang, diskon, cicilan, garansi, inventaris, garasi, jual kembali
  lelang.js         Lelang: katalog tahunan, ruang lelang per ronde, cek keaslian, koleksi, pameran
  sosmed.js         Media sosial: beranda, postingan, komentar, DM, sponsor, verifikasi, statistik
  hubungan.js       Hubungan & keluarga: pasangan, anak, keluarga besar, teman, janji, jejak tindakan
  sehat.js          Kesehatan: kebugaran, pola hidup, dokter, pengobatan bertahap, asuransi
  hobi.js           Hobi: latihan, alat, karya, royalti, lomba, komunitas
  politik.js        Politik: elektabilitas, pemilihan, masa jabatan, skandal
  kriminal.js       Dunia gelap & penjara: persiapan aksi, kru, kecurigaan, banding, kabur
  sekte.js          Kehidupan sekte: kegiatan, wibawa, duel, murid andalan
  istana.js         Istana Langit: titah, restu Kaisar, jabatan, murid, berkah dunia fana
  wilayah.js        Peta Alam Abadi: gambar wilayah, penjelajahan, tas bahan, pasar, papan tugas
  tarung.js         Mesin pertarungan, susunan jurus, latihan, buku musuh
  rahasia.js        Alam rahasia: persimpangan, kantong jarahan, jelajah otomatis
  menara.js         Menara Seratus Lantai: lantai, bos, progres
  kediaman.js       Kediaman: ruang, kebun, alkimia, tempa, pajangan
  binatang.js       Binatang roh: gambar, telur, latihan, tugas, evolusi
  faksi.js          Reputasi faksi (FKS.ubah dipanggil fitur lain)
  lelanglangit.js   Balai Lelang Langit: ruang lelang, titip jual
  jalan.js          Jalan Agung: Kaisar Langit, Pencipta Dao, Penguasa Sekte
  navigasi.js       Tab, pencarian, pemandangan layar utama, ukuran teks
  simpanan.js       Ekspor & impor simpanan: pemeriksaan, pembersihan, cadangan
```

### Menambah fitur baru

Setiap fitur adalah modul yang mendaftar lewat `INTI.daftar({...})` di `fitur/*.js`:

| Kunci | Fungsi |
|---|---|
| `norm(S)` | Memberi nilai default supaya save lama tetap bisa dimuat |
| `tahun(t)` | Dipanggil setiap ulang tahun |
| `act` | Aksi tombol (`data-a`) |
| `aktivitas(umur)` | HTML tambahan di tab Aktivitas |
| `profil(p)` / `aksiOrang(p)` | HTML tambahan di halaman orang |
| `rel(p, k)` | Teks tambahan setelah aksi relasi |
| `karier()` / `kantor()` | HTML tambahan di tab Karier |
| `aset()` | HTML tambahan di tab Aset |
| `cari(id)` / `bukaOrang(id)` | NPC milik modul (misalnya teman sekelas) bisa ditemukan dan dibuka dari fitur lain |

Modul memakai fungsi game lewat `window.KS` (misalnya `KS.S`, `KS.sheet`, `KS.item`, `KS.done`).

## Cheat

Menu ☰ → **Cheat**, lalu masukkan kode. Contoh: `KAYARAYA`, `ABADI`, `NAIKRANAH`, `DUNIAKECIL`, `RESETTAHUN`.
Daftar lengkap ada di dalam game.

## Rencana pengembangan

Pendalaman fitur bertahap (setiap fitur punya menu, NPC, progres, dan aksi sendiri):

- [x] Tahap 0 — Fondasi modul, profil NPC, hadiah sesuai selera, Asah Otak
- [x] Tahap 1 — Sekolah & kuliah
- [x] Tahap 2 — Pekerjaan
- [x] Tahap 3 — Usaha
- [x] Tahap 4 — Keuangan
- [x] Tahap 5 — Rumah
- [x] Tahap 6 — Belanja
- [x] Tahap 7 — Lelang
- [x] Tahap 8 — Media sosial
- [x] Tahap 9 — Hubungan & keluarga
- [x] Tahap 10 — Kesehatan & hobi
- [x] Tahap 11 — Politik, kriminal, sekte, Alam Abadi

## Penanda dunia

Tiap modul mendaftar dengan `dunia: 'fana'`, `'abadi'`, atau `'keduanya'`. `tahun(t)` hanya dipanggil di dunia yang sesuai, dan modul tanpa penanda dianggap `'fana'`.

Penurunan tahunan memakai `INTI.sunyi <= 1` supaya dihitung sekali saja selama Menutup diri 10 tahun.

## Perdalaman Alam Abadi

- [x] Tahap 1: Perbaikan
- [x] Tahap 2: Peta Alam Abadi
- [x] Tahap 3: Pertarungan
- [x] Tahap 4: Alam rahasia
- [x] Tahap 5: Kediaman dan binatang roh
- [x] Tahap 6: Ekonomi, hubungan, tujuan akhir
- [x] Tahap 7: Tampilan

## Menambah menu

- Tombol di menu utama otomatis ikut terindeks oleh pencarian. Submenu yang ingin bisa dicari langsung perlu satu baris di `indeks` pada `data/navigasi.js`.
- Bagian baru di menu bertab masuk ke tab `lain` sampai polanya ditambahkan di `tab`.
- Teks penting minimal 14px. Warna judul memakai `--judul`, supaya terbaca di mode terang dan gelap.

## Terobosan ranah

- `data/terobosan.js`: semua angka peluang, petir, luka, dan bonus.
- `fitur/terobosan.js` (`TRB`): layar persiapan, petir per gelombang, hasil, dan saran. Peluang yang tampil dihitung dengan mesin yang sama dengan permainannya.
- Data di `S.cv`: `fs` (ranah dengan Fondasi Sempurna, tempur +2% tiap ranah) dan `ptr` (petir yang sedang berjalan; kalau game ditutup di tengah petir, dihitung mundur).
- Target keseimbangan mulai Inti Emas: pemain bersiap berhasil 70-85% di setiap ranah.

## Pengatur kejadian

- Isi kejadian acak ada di array `EV` (`index.html`). Tiap kejadian punya `id` tetap yang tidak boleh sama atau diganti, karena dipakai di simpanan.
- `data/kejadian.js`: jeda, peluang, daftar sekali seumur hidup, dan pasangan yang berbagi jeda.
- `fitur/kejadian.js` (`KJD`): memilih paling banyak satu kejadian acak per tahun. Kejadian wajib dan kejadian dari pilihan pemain masuk antrean `Q` langsung.
- Data di `S.kej`: `r` = {id: [umur terakhir, jumlah]}, `tolak` = penolakan panggilan Kaisar Langit.

## Lompat waktu

- `data/lompat.js`: pilihan tahun, kegiatan, batas berhenti, dan bobot peristiwa.
- `fitur/lompat.js` (`LMP`): pilihan waktu, perkiraan, dan ringkasan. Tiap tahun tetap dihitung `ageUp({lompat:1, qi})`; hanya simpan dan gambar yang ditunda sampai selesai.
- `KS.coba(f)` menjalankan f di salinan kehidupan untuk membuat perkiraan tanpa mengubah data asli.
- `INTI.sunyi` diulang tiap 10 tahun, jadi restu, wibawa, dan hubungan turun sekali tiap 10 tahun dan tidak di bawah batas `lantai`.
- Data di `S.lompat`: kegiatan dan lama lompatan terakhir.

## Kelahiran kembali

- `data/takdir.js`: pelambatan qi Alam Abadi, rumus Benih Dao, 12 bonus Pohon Takdir, dan 8 Tantangan Hidup.
- `fitur/takdir.js` (`TKD`): perhitungan benih, bonus, aturan tantangan, dan semua layarnya.
- Data lintas kehidupan disimpan di kunci localStorage `kehidupan-kultivasi-takdir`, terpisah dari `S`, dan ikut diekspor.
- Data per kehidupan di `S.tkd`. Nomor kehidupan (`id`) mencegah satu hidup dihitung dua kali.
- Pelambatan hanya membagi `qiGain()`. Kebutuhan qi tiap tahap tidak berubah, jadi simpanan lama tidak kehilangan ranah.

## Musik dan suara

- `data/musik.js`: tempo, tangga nada, rangkaian akor, irama, dan genderang tiap suasana.
- `fitur/musik.js` (`MSK`): mesin nada Web Audio, perpindahan suasana, dan halaman Suara. Tidak ada file audio.
- Kartu dengan `data-musik="tarung"` atau `"terobosan"` mengganti suasana selama kartu itu terbuka; selain itu musik mengikuti dunia tokoh.
- Paling banyak dua musik hidup bersamaan, yaitu saat berpindah. `MSK.hitung()` menunjukkan keadaannya.
- Pilihan disimpan per perangkat di `kehidupan-kultivasi-musik`; sakelar lama `kehidupan-kultivasi-snd` mematikan semuanya.
- `gaya/rapi.css`: menu bawah, pemberitahuan singkat, panah tab, dan halaman Suara.

## Rencana keluarga

- `data/hamil.js`: peluang, persiapan, kegiatan trimester, tempat persalinan, dan nama bayi.
- `fitur/hamil.js` (`HML`): rencana punya anak, bayi tabung, kehamilan tiga trimester, persalinan, dan bayi kembar.
- Satu kehamilan selesai dalam satu tahun permainan. `HML.tahun()` melahirkan bayi yang belum lahir saat UMUR ditekan, termasuk di dalam lompat waktu.
- Data di `S.hamil`; saudara kembar dicatat di `p.kbr`.
- Percintaan hanya untuk 18 tahun ke atas. `HUB.fix()` mengubah pacar di bawah 18 dari simpanan lama menjadi teman.

## Orang tua, mertua, dan keluarga tiri

- `data/sambung.js`: watak mertua, oleh-oleh, situasi, dan peluang.
- `fitur/sambung.js` (`SMB`): keharmonisan orang tua, perpisahan dan rujuk, orang tua menikah lagi, mertua, keluarga tiri, dan sesepuh.
- Tokohnya ada di `S.people` dengan jenis berakhiran `mertua` atau `tiri`, jadi ikut dihitung oleh Keluarga besar. Data lain di `S.sambung`.
- Perpisahan, lamaran, dan ganjalan baru tidak terjadi selama lompat waktu atau pengasingan (`INTI.sunyi`).
- Kode aksi modul harus unik. `ACT` digabung dari semua modul, jadi kode yang sama menimpa tombol modul lain.

## Ikatan pernikahan

- `data/ikrar.js`: pembagian harta, butir perjanjian, pokok konseling, tanda, dan peluang.
- `fitur/ikrar.js` (`IKR`): perjanjian pranikah, konseling, kecurigaan, ketidaksetiaan, pemulihan, perpisahan, dan rujuk.
- Semua perceraian lewat `IKR.ceraikan(p, {sb, cara, hak})`. Mantan tetap hidup di `S.people` dengan `type: 'Mantan'` dan catatan di `p.cr`.
- Data di `S.ikrar`; perjanjian menempel di `p.ps.pj`.
- `INTI.kit` sekarang punya `harga`, `teks`, `cukup`, dan `bayar` yang memakai rupiah di dunia fana dan batu roh di Alam Abadi.

## Wasiat dan warisan

- `data/waris.js`: biaya, pola cepat, pesan terakhir, dan pertanyaan musyawarah serta sidang.
- `fitur/waris.js` (`WRS`): surat wasiat, benda warisan, giok wasiat, harta orang tua, sengketa, dan pergantian generasi.
- `ACT.inherit` memanggil `WRS.siap(anak)` sebelum kehidupan lama diganti, lalu `WRS.sambung(...)` sesudahnya. Pasangan, anak lain, orang tua, dan saudara berubah peran sesuai sudut pandang penerus.
- Kematian Ayah atau Ibu lewat `WRS.tinggalan(p, t)`. Harta yang belum dibagi ada di `S.waris.kas`.
- Notaris, sesepuh, dan pengacara memakai tokoh yang sudah ada.

## Fitur 5 sampai 19

Semua modul ini dibuat dengan `INTI.alat(rute, aksi, kunciSimpanan, tokoh)`: nilai awal yang juga memperbaiki data rusak, tokoh tetap, halaman tokoh, catatan, peluang, dan registri.

| Modul | Berkas | Data | Isi |
|---|---|---|---|
| `MKM` | `makam.js` | `S.makam` | Pemakaman, ziarah, duka, pusaka keluarga yang naik tingkat tiap generasi |
| `SIM` | `sim.js` | `S.sim` | SIM motor dan mobil, razia, izin terbang pedang |
| `PSP` | `paspor.js` | `S.paspor` | Paspor, visa, izin tinggal, kewarganegaraan, liburan, Paspor Roh |
| `PRT` | `paruh.js` | `S.paruh` | Kerja paruh waktu, tabungan, proyek lepas |
| `ASR` | `asrama.js` | `S.asrama` | Kamar, teman sekamar, organisasi mahasiswa, Kamar 313 |
| `TTO` | `tato.js` | `S.tato` | Tato (18+) dan segel roh |
| `KBS` | `kebiasaan.js` | `S.kebiasaan` | Vaksin, musim wabah, kecanduan, pemulihan |
| `HKM` | `gugat.js` | `S.gugat` | Gugatan perdata, bukti, mediasi, sidang, banding |
| `KAR` | `panggung.js` | `S.panggung` | Mesin karier khusus: proyek tiga tahap, keahlian, reputasi, risiko, piala |
| `PRF` | `profesi.js` | `S.panggung.d[karier].kh` | Halaman khas musisi, aktor, atlet, model, tentara, agen rahasia, astronot |

- Modul bisa memberi `qiK()` dan `cpK()`; hasil kalinya dipakai lewat `INTI.kali('qiK')` dan `INTI.kali('cpK')`.
- Empat pekerjaan baru ditambahkan ke `JOBS` dari `DATA.panggung.kerja`, jadi lamaran, gaji, dan jenjang tetap memakai `fitur/kerja.js`.

## Fitur 20 sampai 24

| Modul | Berkas | Data | Isi |
|---|---|---|---|
| `BGS` | `bangsawan.js` | `S.bangsawan` | Keraton fiktif: abdi sampai takhta, tugas, tanah, intrik, suksesi |
| `PKP` | `perkumpulan.js` | `S.perkumpulan` | Organisasi gelap: tugas, pangkat, wilayah, menyusup, jalan keluar |
| `PGL` | `pasar.js` | `S.pasar` | Pasar gelap: harga berbenih, gudang, barang palsu, razia; Pasar Bayangan di Alam Abadi |
| `PJR` | `penjara.js` | `S.penjara` | Kelompok, kelas, surat, gelang penahan qi, bebas bersyarat, dan hidup setelah bebas |
| `ASL` | `aliran.js` | `S.aliran` | Aliran sesat fiktif: menyelidiki, menolong keluarga, ikut, atau memimpin |

- `KRM` (dunia gelap) tetap menjadi pintu masuk. Kelicinan, nama, kecurigaan, kru, dan polisi ada di `S.krim`. Penangkapan dari modul lain memakai `KRM.penjara(tahun, sebab, sunyi)`.
- Gelar keraton diwariskan lewat `BGS.siap(p)` di `fitur/waris.js`.
- Semua jalur organisasi gelap, pasar gelap, dan ikut aliran sesat hanya untuk umur 18 ke atas.

## Fitur 25 sampai 27

| Modul | Berkas | Data | Isi |
|---|---|---|---|
| `KBN` | `kebun.js` | `S.kebun` | Kebun binatang: penyelamatan, kesukaan satwa, bangunan, kelahiran, dilepas ke alam |
| `DRH` | `darah.js` | `S.darah` | Klan Darah Malam (18+): haus, kendali, kekuatan, mengubah orang, sembuh; jalur Pemburu Fajar |
| `HNT` | `hantu.js` | `S.hantu` | Rumah berhantu: petunjuk, menebak keinginan, wisata rumah hantu |

- Wajah satwa digambar dari bentuk dasar di `DATA.kebun.satwa` lewat `KBN.wajah(jenis)`.
- `DRH.malam()` membuat umur tampak berhenti (`appAge`) dan kebal penyakit biasa (`fitur/sehat.js`).
- Makam dengan terawat di bawah 15 bisa mendatangkan leluhur; keinginannya selesai kalau terawat 60.
- Kebun binatang bisa diwariskan lewat benda warisan.

## Gaya baru

Tampilan baru adalah bawaan. Tampilan lama bisa dipilih lewat Menu → Tampilan dan diingat per perangkat.

- `gaya/tema.css`: semua warna, ukuran huruf, jarak, dan sudut sebagai variabel. `html.baru` untuk dunia bawah, `html.baru body.abadi` untuk Dunia Atas.
- `gaya/menu.css`: lembar, daftar, tab, kartu, tombol, bar, isian, dan mini-game.
- `fitur/ikon.js`: 44 ikon menu, ikon barang, bingkai kelangkaan, dan pengganti emoji. Barang dikenali dari aksi tombolnya di `GYA.rupa`.
- `fitur/karakter.js`: potret pemain dan orang lain (ekspresi, rambut, seragam, jubah menurut ranah) dan rupa musuh.
- `fitur/latar.js`: pemandangan 8 negara, 7 sekte, 5 kediaman abadi, wilayah, peta, menara, Dunia Kecil, dan warna aksen tiap tempat (`--wilayah`).
- `fitur/layar.js` dan `gaya/layar.css`: arena pertarungan, tas berbentuk kisi, profil, layar pembuka, dan layar kelahiran.
- `fitur/gerak.js` dan `gaya/gerak.css`: efek jurus, petir terobosan, partikel Qi, angka naik, dan perpindahan lembar. Mati total lewat Menu > Animasi.
- `fitur/gaya.js`: ikon satu keluarga, pemandangan berlapis, sakelar tampilan dan animasi.

- [x] Layar contoh: layar utama
- [x] Fondasi untuk semua menu
- [x] Ikon dan bingkai kelangkaan
- [x] Karakter
- [x] Latar wilayah dan peta
- [x] Layar khusus
- [x] Animasi
