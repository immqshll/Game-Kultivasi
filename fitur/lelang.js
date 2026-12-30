/* ============================================================
   LELANG
   Menu: Aset > Balai lelang > Katalog > barang > ruang lelang; Koleksi; Kolektor; Museum; Tren
   Data di S.lelang. Data tetap: data/lelang.js
   ============================================================ */
window.LLG = (function () {
  const X = {}, D = () => DATA.lelang;
  const S = () => KS.S, G = () => KS.S.lelang;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('llg', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('ll', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['l:' + k], tandai = k => { S().done['l:' + k] = 1 };
  const ep = () => KS.eco().price;
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const uid = () => Math.random().toString(36).slice(2, 9);
  const K = k => D().kategori[k], KK = () => Object.keys(D().kategori);
  const PREMI = 1.1, KOMISI = .1;

  /* ---------- data & migrasi ---------- */
  X.fix = () => {
    const st = S(); if (!st) return; if (!st.lelang) st.lelang = {}; const g = st.lelang;
    if (!g.kol) g.kol = []; if (!g.mata) g.mata = {}; if (!g.idx) g.idx = {}; if (!g.mom) g.mom = {}; if (g.rep == null) g.rep = 0; if (!g.hist) g.hist = []; if (!g.menang) g.menang = 0; if (!g.tahu) g.tahu = {};
    KK().forEach(k => { if (g.mata[k] == null) g.mata[k] = 5; if (g.idx[k] == null) g.idx[k] = 1; if (g.mom[k] == null) g.mom[k] = momBaru(k) });
    const org = (type, kerja, rel) => { const x = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru(type, x, R(32, 60), { rel }); p.name = ch(KS.NM[x]) + ' ' + ch(KS.SUR); p.kerja = kerja; return p };
    if (!g.org) { g.org = { juru: org('Juru lelang', 'Juru lelang', 45), ahli: org('Ahli penaksir', 'Ahli penaksir', 45) }; D().kolektor.forEach((k, i) => { const p = org('Kolektor', k[1], R(32, 45)); Object.assign(p, { gy: k[0], fav: k[2], jeli: k[3], modal: k[4], mn: 0 }); g.org['r' + i] = p }) }
    // kolektor yang jadi sahabat adalah orang yang sama di daftar Relasi; yang wafat atau terlalu tua digantikan pewaris
    Object.keys(g.org).forEach(k => {
      let p = g.org[k]; const q = st.people.find(z => z.id === p.id); if (q && q !== p) { Object.keys(p).forEach(f => { if (q[f] === undefined) q[f] = p[f] }); p = g.org[k] = q }
      if (p.alive !== false && p.age <= 82) return;
      const n = org(p.kerja === 'Juru lelang' || p.kerja === 'Ahli penaksir' ? p.kerja : 'Kolektor', p.kerja, Math.round(cl((p.rel + 45) / 2))); n.name = n.name.split(' ')[0] + ' ' + p.name.split(' ').slice(-1)[0]; n.age = R(30, 42); if (p.gy) Object.assign(n, { gy: p.gy, fav: p.fav, jeli: p.jeli, modal: p.modal, mn: 0 }); KS.mem(n, `Meneruskan usaha ${p.name}`); g.org[k] = n;
    });
    if (g.th !== st.age) { g.th = st.age; g.lot = X.katalog(); g.tahu = {} }
  };
  const momBaru = k => { const [r, v] = D().tren[k]; return Math.round((r + (Math.random() * 2 - 1) * v) * 1000) / 1000 };
  // sepuluh barang per tahun: tiap kategori satu barang biasa dan satu yang lebih tinggi
  X.katalog = () => {
    const out = [];
    KK().forEach(k => [0, Math.random() < .3 ? 2 : 1].forEach(l => {
      const [a, b] = D().nilai[l], nilai = bulat((a + (b - a) * Math.pow(Math.random(), 1.6)) * ep()), asli = k === 'properti' || Math.random() > (k === 'seni' ? .35 : .2), geser = .82 + Math.random() * .36;
      out.push({ u: uid(), k, l, n: ch(K(k)[4][l]), dasar: Math.round(nilai / S().lelang.idx[k]), asli, sulit: R(25, 60) + l * 12, kond: R(55, 95), lo: bulat(nilai * geser * .8), hi: bulat(nilai * geser * 1.2), st: 0 });
    }));
    return out;
  };
  X.cari = id => { const g = S() && S().lelang; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };
  X.rival = () => Object.entries(G().org).filter(([k]) => k[0] === 'r').map(([, p]) => p);
  X.gelar = () => D().gelar.filter(x => G().rep >= x[0]).pop()[1];

  /* ---------- nilai ---------- */
  const fk = kond => .6 + .4 * kond / 100;
  const pasar = i => i.dasar * G().idx[i.k] * fk(i.kond); // nilai kalau asli
  X.harga = i => Math.round(pasar(i) * (i.asli ? 1 : .04));
  // nilai yang terlihat oleh pemain: barang palsu yang belum diperiksa tampak seperti asli
  X.tampak = i => Math.round(i.cek === 'palsu' ? pasar(i) * .04 : pasar(i));
  X.nilai = () => S().lelang && S().lelang.kol ? S().lelang.kol.reduce((a, i) => a + X.tampak(i), 0) : 0;
  X.biayaAhli = i => Math.max(bulat(1e6 * ep()), bulat(pasar(i) * .015 * (G().org.ahli.rel >= 60 ? .6 : 1)));
  // batas tawaran kolektor: dari gaya, kesukaan, modal, dan kejelian melihat barang palsu
  X.batas = (p, i) => {
    if (p.ngalah === S().age) return 0; const v = pasar(i), gy = D().gaya[p.gy], r = INTI.acak(p.id + i.u)();
    if (!i.asli && p.jeli >= i.sulit) return 0;
    return Math.min(p.modal, v * (gy[2] + (p.fav === i.k ? .12 : 0) + (p.panas === S().age ? .12 : 0) + (r - .5) * .14));
  };
  X.hadir = i => X.rival().filter(p => X.batas(p, i) > i.lo * .5);

  /* ---------- akhir tahun ---------- */
  X.tahun = t => {
    const st = S(); if (st.world === 'abadi') return; const g0 = st.lelang; if (!g0) return X.fix(); const g = g0;
    // barang yang tidak kuikuti jatuh ke kolektor lain
    (g.lot || []).filter(i => !i.st).forEach(i => { const p = X.hadir(i).sort((a, b) => X.batas(b, i) - X.batas(a, i))[0]; if (p) p.mn++ });
    const f = [.03, 0, -.03, -.06][KS.eco().ph] || 0;
    KK().forEach(k => { g.idx[k] = Math.max(.35, g.idx[k] * (1 + g.mom[k] + (k === 'permata' ? -f / 2 : f))); g.mom[k] = momBaru(k) });
    let sewa = 0; g.kol.forEach(i => { i.kond = cl(i.kond - (i.k === 'permata' ? 1 : 3)); if (i.k === 'properti') sewa += Math.round(X.harga(i) * .03) });
    if (sewa) { INTI.terima(sewa, 'Sewa properti lelang', 'lelang'); t.push(`Properti hasil lelang menghasilkan ${rp(sewa)}.`) }
    const n = g.kol.filter(i => i.cek !== 'palsu').length; if (n) KS.fx({ hap: Math.min(3, 1 + Math.floor(n / 4)) });
    Object.values(g.org).forEach(p => { if (!st.people.some(z => z.id === p.id)) p.age++; if (p.rel > 50) p.rel--; if (p.modal) p.modal = Math.round(p.modal * 1.04) });
    if (g.rep > 20) g.rep--; X.fix();
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  X.v = r => { X.fix(); const s = String(r), n = s.indexOf(':'); (V[n < 0 ? s : s.slice(0, n)] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
  const back = r => () => KS.open(() => X.v(r));
  const naik = x => `<span style="color:${x >= 0 ? 'var(--jade)' : 'var(--red)'}">${x >= 0 ? '+' : '−'}${Math.abs(Math.round(x * 100))}%</span>`;
  const muda = () => S().age < 17 || !!S().jail;

  V.hub = () => {
    const g = G(), nx = D().gelar.find(x => x[0] > g.rep), buka = g.lot.filter(i => !i.st && g.rep >= D().repMin[i.l]).length;
    let h = `<div class="wcard"><b>${X.gelar()}</b><p class="sub">${nx ? `Reputasi ${nx[0]} untuk jadi ${nx[1].toLowerCase()}` : 'Namaku disegani semua kolektor'}</p>` + KS.wbar('Reputasi', Math.round(g.rep), '#d4a017') + INTI.baris('Lelang dimenangkan', g.menang) + INTI.baris('Nilai koleksi', rp(X.nilai())) + `</div>`;
    h += `<div class="sec">Balai lelang</div>` + nav('kat', 'gate', '#fde68a', 'Katalog tahun ini', muda() ? 'Bisa ikut mulai umur 17' : `${buka} barang bisa kuikuti`, null, false, buka > 0 && !muda()) + nav('kol', 'crown', '#ddd6fe', 'Koleksi pribadi', `${g.kol.length} barang · pamerkan, rawat, lelang`) +
      nav('museum', 'temple', '#bfdbfe', 'Belajar di museum', 'Asah mata supaya bisa mengenali barang palsu') + nav('tren', 'chart', '#bbf7d0', 'Tren pasar koleksi', 'Kategori yang sedang naik atau turun');
    h += `<div class="sec">Orang di balai lelang</div>` + Object.entries(g.org).map(([k, p]) => nav('org:' + k, KS.av(p), '', p.name, p.gy ? `${p.kerja} · ${D().gaya[p.gy][0].toLowerCase()} · suka ${K(p.fav)[0].toLowerCase()}` : p.kerja, KS.relMood(p.rel)[0])).join('');
    if (g.hist.length) h += `<div class="sec">Riwayat lelang</div>` + g.hist.slice(0, 8).map(x => `<p class="story"><b>Umur ${x.a}</b> · ${esc(x.t)}</p>`).join('');
    KS.sheet('Balai lelang', h, null, () => KS.tab('aset'));
  };
  V.kat = () => {
    const g = G();
    KS.sheet('Katalog', `<p class="sub">Barang berganti tiap tahun. Pembeli membayar harga palu ditambah biaya balai 10%, tunai. Hati-hati, tidak semua barang asli.</p>` + KK().map(k => `<div class="sec">${K(k)[0]}</div>` + g.lot.filter(i => i.k === k).map(i => { const kunci = g.rep < D().repMin[i.l]; return nav('lot:' + i.u, K(k)[1], i.st ? '#e5e7eb' : ['#fff', '#bfdbfe', '#fde68a'][i.l], i.n, i.st ? i.st : kunci ? `${D().kelas[i.l]} · butuh reputasi ${D().repMin[i.l]}` : `${D().kelas[i.l]} · kondisi ${i.kond}%${i.cek ? ' · ' + (i.cek === 'asli' ? 'terbukti asli' : i.cek === 'palsu' ? 'palsu!' : 'masih meragukan') : ''}`, i.st ? null : rp(i.lo) + '+') }).join('')).join(''), null, back('hub'));
  };
  const cariLot = u => G().lot.find(i => i.u === u), cariKol = u => G().kol.find(i => i.u === u);
  const teksCek = i => i.k === 'properti' ? 'Surat-surat lengkap' : i.cek === 'asli' ? 'Asli' : i.cek === 'palsu' ? 'Palsu' : i.cek === 'ragu' ? 'Mataku belum cukup terlatih' : 'Belum diperiksa';
  V.lot = u => {
    const i = cariLot(u); if (!i) return V.kat(); const g = G(), kunci = g.rep < D().repMin[i.l], buka = bulat(i.lo * .6), b = X.biayaAhli(i), tutup = !!i.st || kunci || muda(), hd = X.hadir(i);
    let h = `<div class="wcard"><b>${i.n}</b><p class="sub">${K(i.k)[0]} · ${D().kelas[i.l]}</p>` + INTI.baris('Perkiraan katalog', `${rp(i.lo)} – ${rp(i.hi)}`) + INTI.baris('Taksiran ahli', i.tak ? rp(X.tampak(i)) : 'Belum ditaksir') + INTI.baris('Kondisi', i.kond + '%') + INTI.baris('Keaslian', teksCek(i)) + INTI.baris('Harga pembuka', rp(buka)) + `</div>`;
    if (i.st) h += `<p class="story">${esc(i.st)}.</p>`;
    h += `<div class="sec">Sebelum menawar</div>`;
    if (i.k !== 'properti') h += act('mata|' + u, 'kaca', '#bfdbfe', 'Periksa sendiri', `Kejelianku untuk ${K(i.k)[0].toLowerCase()}: ${Math.round(g.mata[i.k])}`, 'Gratis', tutup || !!i.cek) + act('ahli|' + u, 'book', '#ddd6fe', 'Minta ahli memeriksa keaslian', `${g.org.ahli.name} selalu tepat`, rp(b), tutup || i.cek === 'asli' || i.cek === 'palsu' || S().money < b);
    h += act('taksir|' + u, 'chart', '#bbf7d0', 'Taksir harga pasar', 'Tahu nilai sebenarnya kalau barangnya asli', rp(b), tutup || !!i.tak || S().money < b);
    h += `<div class="sec">Calon lawan (${hd.length})</div>` + (hd.length ? hd.map(p => nav('org:' + Object.keys(g.org).find(k => g.org[k] === p), KS.av(p), '', p.name, D().gaya[p.gy][0] + (g.tahu[p.id] ? ` · batasnya sekitar ${rp(bulat(X.batas(p, i)))}` : ''), KS.relMood(p.rel)[0])).join('') : '<p class="story">Tidak ada kolektor yang tertarik. Aneh juga.</p>');
    h += act('ikut|' + u, 'fist', '#fde68a', 'Masuk ruang lelang', kunci ? `Butuh reputasi ${D().repMin[i.l]}` : S().money < buka * PREMI ? 'Uang tunai belum cukup untuk harga pembuka' : 'Hanya satu kesempatan per barang', null, tutup || S().money < buka * PREMI);
    KS.sheet(i.n, h, null, back('kat'));
  };
  V.kol = () => {
    const g = G(), asli = g.kol.filter(i => i.cek !== 'palsu').length, b = bulat(5e6 * ep());
    let h = INTI.baris('Total nilai', rp(X.nilai())) + act('pamer', 'temple', '#fde68a', 'Adakan pameran', asli < 3 ? 'Butuh minimal 3 barang' : sudah('pamer') ? 'Sudah tahun ini' : 'Hasil dari nilai, kondisi, dan ragam koleksi', rp(b), asli < 3 || sudah('pamer') || S().money < b);
    h += KK().map(k => { const L = g.kol.filter(i => i.k === k); return L.length ? `<div class="sec">${K(k)[0]} (${L.length})</div>` + L.map(i => nav('brg:' + i.u, K(k)[1], K(k)[2], i.n, `${D().kelas[i.l]} · kondisi ${Math.round(i.kond)}%${i.cek === 'palsu' ? ' · palsu' : ''}`, rp(X.tampak(i)))).join('') : '' }).join('') || '<p class="story">Lemari pajangan masih kosong.</p>';
    KS.sheet('Koleksi pribadi', h, null, back('hub'));
  };
  V.brg = u => {
    const i = cariKol(u); if (!i) return V.kol(); const v = X.tampak(i), rs = bulat(pasar(i) * .06), g = G(), b = X.biayaAhli(i), sisa = INTI.sisa('jualLelang', 3);
    let h = `<div class="wcard"><b>${i.n}</b><p class="sub">${K(i.k)[3]}</p>` + KS.wbar('Kondisi', Math.round(i.kond), '#22c55e') + INTI.baris('Nilai sekarang', rp(v)) + INTI.baris('Total kubayar', rp(i.beli)) + INTI.baris('Untung/rugi', `${v >= i.beli ? '+' : '−'}${rp(Math.abs(v - i.beli))}`) + INTI.baris('Keaslian', teksCek(i)) + INTI.baris('Didapat', 'umur ' + i.a) + `</div>`;
    h += `<div class="sec">Urus</div>` + act('restorasi|' + u, 'fist', '#fed7aa', 'Restorasi', 'Kondisi +20 · sekali setahun', rp(rs), i.kond >= 97 || sudah('rs' + u) || S().money < rs) + (i.k !== 'properti' && i.cek !== 'asli' && i.cek !== 'palsu' ? act('ahlik|' + u, 'book', '#ddd6fe', 'Minta ahli memeriksa keaslian', 'Supaya tidak malu saat dijual', rp(b), S().money < b) : '');
    if (i.cek === 'palsu' && i.a >= S().age - 1 && !i.klaim) h += act('klaim|' + u, 'scroll', '#fecaca', 'Tuntut balai lelang', g.org.juru.rel >= 40 ? `${g.org.juru.name} bersedia mengembalikan 80%` : 'Hubungan dengan juru lelang di bawah 40, hanya kembali 50%');
    if (i.k === 'langka' && KS.S.cv.r >= 1) h += act('serap|' + u, 'yin', '#bbf7d0', 'Serap qi di dalamnya', 'Barang hancur, menjadi batu roh', i.cek === 'palsu' ? 'Kosong' : `+${X.batu(i)}`, i.cek === 'palsu');
    if (i.cek !== 'palsu') h += `<div class="sec">Lelang barang ini (sisa ${sisa}× tahun ini)</div><p class="sub">Pilih harga minimum. Terlalu tinggi bisa tidak laku. Komisi balai 10%.</p>` + [.5, .7, .85, 1].map(m => act(`jual|${u}|${m}`, 'gate', '#fde68a', `Minimum ${rp(bulat(v * m))}`, { .5: 'Hampir pasti laku', .7: 'Peluang besar', .85: 'Tergantung peminat', 1: 'Butuh kolektor yang sangat ingin' }[m], null, !sisa)).join('');
    else h += act('buang|' + u, 'money', '#e5e7eb', 'Jual sebagai barang tiruan', 'Jujur bahwa ini tiruan · karma +1', rp(X.harga(i)));
    KS.sheet(i.n, h, null, back('kol'));
  };
  X.batu = i => Math.max(1, Math.round(X.tampak(i) / 1.8e6 / ep()));
  V.museum = () => {
    const g = G(), sisa = INTI.sisa('museum', 2), b = bulat(5e5 * ep());
    KS.sheet('Belajar di museum', `<p class="sub">Jawab 3 soal. Makin banyak benar, makin tajam matamu. Barang mahakarya butuh kejelian lebih tinggi. Sisa ${sisa}× tahun ini.</p>` + KK().filter(k => k !== 'properti').map(k => act('museum|' + k, K(k)[1], K(k)[2], K(k)[0], `Kejelian ${Math.round(g.mata[k])}/100`, rp(b), !sisa || S().age < 12 || S().money < b || g.mata[k] >= 100)).join(''), null, back('hub'));
  };
  V.tren = () => {
    const g = G(), b = bulat(3e6 * ep()), tahu = sudah('tren');
    KS.sheet('Tren pasar koleksi', `<p class="sub">Harga koleksi bergerak tiap akhir tahun, ikut tren dan keadaan ekonomi. Perhiasan justru lebih dicari saat ekonomi lesu.</p>` + KK().map(k => INTI.baris(K(k)[0], `indeks ${Math.round(g.idx[k] * 100)}${tahu ? ' · tahun ini ' + naik(g.mom[k]) : ''}`)).join('') + act('tren', 'chart', '#bbf7d0', 'Beli laporan tren', tahu ? 'Sudah dibaca' : 'Lihat arah tiap kategori tahun ini', rp(b), tahu || S().money < b), null, back('hub'));
  };
  V.org = k => {
    const p = G().org[k]; if (!p) return V.hub(); const md = KS.relMood(p.rel), mk = bulat(800e3 * ep()), o = (x, ic, bg, a, s, rr, dis) => act(`o|${x}|${k}`, ic, bg, a, s, rr, dis), g = G();
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.kerja)} · ${p.age} tahun</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>`;
    if (p.gy) h += INTI.baris('Gaya menawar', D().gaya[p.gy][0]) + `<p class="sub">${D().gaya[p.gy][1]}.</p>` + INTI.baris('Paling suka', K(p.fav)[0]) + INTI.baris('Kejelian', p.jeli >= 75 ? 'Sangat jeli' : p.jeli >= 50 ? 'Lumayan' : 'Sering tertipu') + INTI.baris('Barang dimenangkan', p.mn);
    h += INTI.html('profil', p); if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    h += `<div class="sec">Aksi</div>` + o('sapa', 'phone', '#bfdbfe', 'Mengobrol', 'Hubungan +3', null, sudah('sp' + k)) + o('makan', 'cauldron', '#fed7aa', 'Ajak makan malam', 'Hubungan +6', rp(mk), sudah('mk' + k) || S().age < 17 || S().money < mk) + KS.item('hdhPilih', p.id, 'heart', '#fbcfe8', 'Beri hadiah', 'Pilih sesuai seleranya');
    if (p.gy) h += o('korek', 'dice', '#ddd6fe', 'Korek batas tawarannya', g.tahu[p.id] ? 'Sudah tahu untuk tahun ini' : 'Butuh hubungan 50', null, !!g.tahu[p.id] || p.rel < 50) + o('ngalah', 'heart', '#bbf7d0', 'Minta dia mengalah tahun ini', p.ngalah === S().age ? 'Dia tidak akan ikut lelang' : 'Butuh hubungan 70 · hubungan −12', null, p.rel < 70 || p.ngalah === S().age) + o('panas', 'bolt', '#fecaca', 'Panas-panasi', p.panas === S().age ? 'Dia sedang menggebu-gebu' : 'Dia berani bayar lebih mahal tahun ini · hubungan −8', null, p.panas === S().age) + o('teman', 'jabat', '#fde68a', 'Ajak bersahabat', S().people.some(x => x.id === p.id) ? 'Sudah jadi teman' : 'Butuh hubungan 80 · masuk daftar Relasi', null, p.rel < 80 || S().people.some(x => x.id === p.id));
    if (k === 'juru') h += '<p class="story">Juru lelang yang mengenalmu lebih adil saat kamu menuntut barang palsu, dan mengundang lebih banyak peminat saat barangmu dilelang (hubungan 60).</p>';
    if (k === 'ahli') h += '<p class="story">Hubungan 60 memberi potongan biaya periksa dan taksir 40%.</p>';
    KS.sheet(p.name, h, null, back('hub'));
  };

  /* ============================================================
     RUANG LELANG
     ============================================================ */
  // satu giliran kolektor: mengembalikan penawar berikutnya, atau null kalau semua mundur
  const giliran = (L, h, pim) => {
    const bisa = L.filter(z => z.p !== pim && z.b >= h * 1.04), biasa = bisa.filter(z => z.p.gy !== 'sniper'), C = biasa.length ? biasa : bisa; if (!C.length) return null;
    const urut = { agresif: .25, gengsi: .15, sabar: .05, hemat: .1, sniper: 0 };
    const z = C.sort((a, b) => b.b / h + urut[b.p.gy] - a.b / h - urut[a.p.gy])[0]; return { p: z.p, h: bulat(Math.min(z.b, h * (1 + D().gaya[z.p.gy][3]))) };
  };
  const mainkan = i => {
    const g = G(), L = X.hadir(i).map(p => ({ p, b: X.batas(p, i) })), st = { h: bulat(i.lo * .6), pim: null, palu: 0, r: 1, log: [`${g.org.juru.name}: "${i.n}, dibuka di ${rp(bulat(i.lo * .6))}!"`] };
    const catat = t => { st.log.unshift(t); st.log.length = Math.min(4, st.log.length) };
    const akhir = () => {
      let t, ic = 'gate', bg = '#e5e7eb';
      if (st.pim === 'aku') {
        const tot = Math.round(st.h * PREMI); if (!INTI.bayar(tot, 'Lelang ' + i.n, 'lelang')) return;
        i.st = 'Kumenangkan'; g.kol.push({ u: i.u, k: i.k, l: i.l, n: i.n, dasar: i.dasar, asli: i.asli, sulit: i.sulit, cek: i.cek === 'ragu' ? null : i.cek || null, kond: i.kond, beli: tot, a: S().age }); g.menang++; g.rep = cl(g.rep + [4, 7, 12][i.l]); g.mata[i.k] = cl(g.mata[i.k] + 3);
        if (st.lawan) { st.lawan.rel = cl(st.lawan.rel - (st.lawan.gy === 'gengsi' ? 6 : 2)); KS.mem(st.lawan, 'Kukalahkan saat merebut ' + i.n) } KS.fx({ hap: 4 + i.l * 2, fame: i.l });
        t = `Tok! ${i.n} jadi milikku dengan harga palu ${rp(st.h)}. Bersama biaya balai, aku membayar ${rp(tot)}.`; ic = K(i.k)[1]; bg = '#bbf7d0';
      } else if (st.pim) { i.st = `Dimenangkan ${st.pim.name} (${rp(st.h)})`; st.pim.mn++; KS.mem(st.pim, 'Memenangkan ' + i.n + ' di depanku'); g.mata[i.k] = cl(g.mata[i.k] + 1); t = `Tok! ${st.pim.name} membawa pulang ${i.n} seharga ${rp(st.h)}.${i.asli || i.cek === 'palsu' ? '' : ' Orang yang jeli tampak menahan tawa.'}` }
      else { i.st = 'Tidak terjual'; t = `Tidak ada yang menawar. ${i.n} ditarik dari lelang.` }
      g.hist.unshift({ a: S().age, t: i.n + ': ' + i.st }); g.hist.length = Math.min(20, g.hist.length); KS.setLast(() => X.v('kat')); res(ic, bg, t);
    };
    const lawan = pas => {
      const x = giliran(L, st.h, st.pim); st.r++;
      if (x) { L.filter(z => z.p !== x.p && !z.out && z.b < x.h * 1.04).forEach(z => { z.out = 1; if (z.p !== st.pim) catat(`${z.p.name} menggeleng dan mundur.`) }); st.h = x.h; st.pim = x.p; st.lawan = x.p; st.palu = 0; catat(`${x.p.name} menawar ${rp(x.h)}.`); return layar() }
      const cad = bulat(pasar(i) * .7);
      if (st.pim === 'aku' && st.h < cad) { st.h = cad; st.pim = null; catat(`${g.org.juru.name}: "Penjual belum rela. Harga terendahnya ${rp(cad)}."`); return layar() }
      if (st.pim === 'aku') return akhir();
      if (!st.pim) return akhir();
      st.palu++; if (st.palu >= 2) return akhir(); catat(`"${rp(st.h)}, sekali... dua kali..." Ini kesempatan terakhir.`); layar();
    };
    const layar = () => {
      const T = [[st.pim ? .05 : 0, st.pim ? 'Naik sedikit' : st.r > 1 ? 'Terima harga ini' : 'Tawar harga pembuka'], [.15, 'Naik lumayan'], [.4, 'Lompat jauh']].map(([p, n]) => ({ p, n, h: bulat(st.h * (1 + p)) })), ada = L.filter(z => z.b >= st.h * 1.04).length;
      KS.card(`<p class="kz-p">${esc(i.n)} · ronde ${st.r}</p><h2 class="kz-q">${rp(st.h)}</h2><p>${st.pim ? 'Dipimpin ' + esc(st.pim.name) : 'Belum ada penawar'} · ${ada >= 3 ? 'ruangan ramai' : ada ? 'tinggal sedikit yang berminat' : 'ruangan mulai sepi'}</p><div style="text-align:left;margin:8px 0">${st.log.map(x => `<p class="sub">${esc(x)}</p>`).join('')}</div>${INTI.baris('Uang tunai', rp(S().money))}${i.tak ? INTI.baris('Taksiran', rp(X.tampak(i))) : ''}<div class="kz-o">${T.map((t, j) => `<button class="btn${j ? ' g' : ''}" data-b="${j}"${S().money < t.h * PREMI ? ' disabled' : ''}>${t.n} · ${rp(t.h)}</button>`).join('')}<button class="btn g" data-b="diam">Diam dulu</button><button class="btn r" data-b="mundur">Mundur</button></div>`, ov => {
        ov.querySelectorAll('[data-b]').forEach(bt => bt.onclick = () => {
          const v = bt.dataset.b; KS.close(ov); KS.sfx && KS.sfx('tap');
          if (v === 'diam') return lawan(1);
          if (v === 'mundur') { for (let n = 0; n < 60; n++) { const x = giliran(L, st.h, st.pim); if (!x) break; st.h = x.h; st.pim = x.p } return akhir() }
          const t = T[+v]; st.h = t.h; st.pim = 'aku'; st.palu = 0; catat(`Aku menawar ${rp(t.h)}.`);
          if (t.p >= .4) L.forEach(z => { if (z.p.gy === 'sabar') z.b *= .85; else if (z.p.gy === 'gengsi') z.b *= 1.12; else if (z.p.gy === 'sniper') z.b *= .95 });
          lawan();
        });
      }, true);
    };
    layar();
  };

  /* ============================================================
     AKSI
     ============================================================ */
  const periksa = (i, b) => { if (!INTI.bayar(b, 'Periksa keaslian ' + i.n, 'lelang')) return; i.cek = i.asli ? 'asli' : 'palsu'; const a = G().org.ahli; a.rel = cl(a.rel + 1); G().mata[i.k] = cl(G().mata[i.k] + 2); res('book', i.asli ? '#bbf7d0' : '#fecaca', i.asli ? `${a.name} mengangguk. "${i.n} ini asli. Tidak diragukan lagi."` : `${a.name} menurunkan kaca pembesar. "Tiruan. Rapi, tapi tetap tiruan."`) };
  X.a = {
    mata(u) { const i = cariLot(u); if (!i || i.cek || i.st) return; const m = G().mata[i.k]; G().mata[i.k] = cl(m + 1); i.cek = m >= i.sulit ? i.asli ? 'asli' : 'palsu' : 'ragu'; res('kaca', i.cek === 'palsu' ? '#fecaca' : '#bfdbfe', i.cek === 'asli' ? `Aku memperhatikan detailnya. Yakin, ${i.n} ini asli.` : i.cek === 'palsu' ? 'Ada yang janggal di detailnya. Ini pasti tiruan!' : 'Kulihat lama sekali, tapi aku tidak bisa memastikan. Mataku perlu dilatih lagi, atau minta bantuan ahli.') },
    ahli(u) { const i = cariLot(u); if (i && !i.st) periksa(i, X.biayaAhli(i)) },
    ahlik(u) { const i = cariKol(u); if (i) periksa(i, X.biayaAhli(i)) },
    taksir(u) { const i = cariLot(u); if (!i || i.tak || i.st || !INTI.bayar(X.biayaAhli(i), 'Taksir ' + i.n, 'lelang')) return; i.tak = 1; G().org.ahli.rel = cl(G().org.ahli.rel + 1); res('chart', '#bbf7d0', `${G().org.ahli.name}: "Kalau asli, harga pasarnya sekitar ${rp(bulat(pasar(i)))}. Jangan lewat dari itu, apalagi ada biaya balai 10%."`) },
    ikut(u) { const i = cariLot(u); if (!i || i.st || muda() || G().rep < D().repMin[i.l] || S().money < bulat(i.lo * .6) * PREMI) return; mainkan(i) },
    museum(k) {
      if (!INTI.sisa('museum', 2) || !INTI.bayar(bulat(5e5 * ep()), 'Tiket & kelas museum', 'lelang')) return; INTI.kuota('museum', 2);
      const L = D().soal[k]; KRJ.E.skenario(L, 3, f => { const d = Math.round(3 + f * 10 + S().sma / 25); G().mata[k] = cl(G().mata[k] + d); G().org.ahli.rel = cl(G().org.ahli.rel + (f >= .6 ? 2 : 0)); res('temple', '#bfdbfe', `Kelas selesai. Kejelianku untuk ${K(k)[0].toLowerCase()} naik ${d} menjadi ${Math.round(G().mata[k])}.`) });
    },
    tren() { if (sudah('tren') || !INTI.bayar(bulat(3e6 * ep()), 'Laporan tren koleksi', 'lelang')) return; tandai('tren'); const k = KK().sort((a, b) => G().mom[b] - G().mom[a]); res('chart', '#bbf7d0', `Menurut laporan, ${K(k[0])[0].toLowerCase()} paling menjanjikan tahun ini, sedangkan ${K(k[4])[0].toLowerCase()} paling lesu.`) },
    restorasi(u) { const i = cariKol(u); if (!i || sudah('rs' + u) || !INTI.bayar(bulat(pasar(i) * .06), 'Restorasi ' + i.n, 'lelang')) return; tandai('rs' + u); i.kond = cl(i.kond + 20); res(K(i.k)[1], '#fed7aa', `${i.n} selesai direstorasi. Kondisinya kini ${Math.round(i.kond)}%.`) },
    klaim(u) { const i = cariKol(u), g = G(); if (!i || i.cek !== 'palsu' || i.klaim || i.a < S().age - 1) return; const b = Math.round(i.beli * (g.org.juru.rel >= 40 ? .8 : .5)); g.kol = g.kol.filter(x => x !== i); g.org.juru.rel = cl(g.org.juru.rel - 5); INTI.terima(b, 'Pengembalian ' + i.n, 'lelang'); KS.setLast(() => X.v('kol')); res('scroll', '#bbf7d0', `Balai lelang menarik kembali ${i.n} palsu itu dan mengembalikan ${rp(b)}.`) },
    buang(u) { const i = cariKol(u); if (!i || i.cek !== 'palsu') return; G().kol = G().kol.filter(x => x !== i); INTI.terima(X.harga(i), 'Jual tiruan ' + i.n, 'lelang'); KS.fx({ karma: 1 }); KS.setLast(() => X.v('kol')); res('money', '#e5e7eb', `Aku menjualnya sebagai pajangan tiruan seharga ${rp(X.harga(i))}. Setidaknya jujur.`) },
    serap(u) { const i = cariKol(u); if (!i || i.k !== 'langka' || S().cv.r < 1 || i.cek === 'palsu') return; const n = i.asli ? X.batu(i) : 0; G().kol = G().kol.filter(x => x !== i); S().cv.stones += n; KS.setLast(() => X.v('kol')); res('yin', n ? '#bbf7d0' : '#fecaca', n ? `Aku menarik qi purba dari ${i.n}. Benda itu hancur jadi debu, menyisakan ${n} batu roh.` : `${i.n} hancur, tapi tidak ada qi sama sekali. Ternyata barang palsu!`) },
    pamer() {
      const g = G(), L = g.kol.filter(i => i.cek !== 'palsu'); if (L.length < 3 || sudah('pamer') || !INTI.bayar(bulat(5e6 * ep()), 'Pameran koleksi', 'lelang')) return; tandai('pamer');
      const palsu = L.filter(i => !i.asli && i.sulit < 60), jenis = new Set(L.map(i => i.k)).size, kond = L.reduce((a, i) => a + i.kond, 0) / L.length, mutu = Math.round(Math.min(60, L.reduce((a, i) => a + 4 + i.l * 6, 0)) + jenis * 4 + kond / 5);
      if (palsu.length) { palsu.forEach(i => { i.cek = 'palsu' }); g.rep = cl(g.rep - 6); KS.fx({ hap: -5 }); return res('mask', '#fecaca', `Seorang pengunjung berbisik keras bahwa ${palsu[0].n} itu palsu. Dia benar. Reputasiku turun 6. Lain kali periksakan dulu ke ahli.`) }
      const duit = bulat(mutu * 150e3 * ep() * (1 + S().fame / 100)), rp2 = Math.round(mutu / 12); g.rep = cl(g.rep + rp2); KS.fx({ hap: 5, fame: Math.floor(mutu / 25), karma: 1 }); INTI.terima(duit, 'Tiket pameran', 'lelang'); X.rival().forEach(p => { if (jenis && L.some(i => i.k === p.fav)) { p.rel = cl(p.rel + 3); KS.mem(p, 'Datang ke pameranku') } });
      res('temple', '#fde68a', `Pameran ${L.length} barangku dinilai ${mutu}/100. Tiket menghasilkan ${rp(duit)} dan reputasiku naik ${rp2}.`);
    },
    jual(u, m) {
      const g = G(), i = cariKol(u); if (!i || i.cek === 'palsu') return; if (!INTI.kuota('jualLelang', 3, 'Balai lelang hanya menerima 3 barangku per tahun')) return; const v = X.tampak(i), min = bulat(v * +m);
      if (!i.asli) { i.cek = 'palsu'; g.rep = cl(g.rep - 8); g.org.ahli.rel = cl(g.org.ahli.rel - 3); return res('book', '#fecaca', `${g.org.ahli.name} memeriksa ${i.n} sebelum dilelang. Hasilnya palsu! Barang dikembalikan dan reputasiku turun 8.`) }
      const L = X.rival().map(p => ({ p, b: X.batas(p, i) * (g.org.juru.rel >= 60 ? 1.04 : 1) })).sort((a, b) => b.b - a.b), h = bulat(Math.max(min, Math.min(L[0].b, L[1].b * 1.03)));
      if (L[0].b < min) { g.hist.unshift({ a: S().age, t: `${i.n}: tidak laku di ${rp(min)}` }); return res('gate', '#e5e7eb', `${L[0].p.name} berhenti di ${rp(bulat(L[0].b))}, di bawah harga minimumku. ${i.n} tidak terjual dan kubawa pulang.`) }
      const net = Math.round(h * (1 - KOMISI)); g.kol = g.kol.filter(x => x !== i); INTI.terima(net, 'Lelang ' + i.n, 'lelang'); L[0].p.mn++; L[0].p.rel = cl(L[0].p.rel + 3); KS.mem(L[0].p, 'Membeli ' + i.n + ' dariku'); g.rep = cl(g.rep + 2 + i.l); g.hist.unshift({ a: S().age, t: `${i.n}: kujual ${rp(h)}` }); g.hist.length = Math.min(20, g.hist.length); KS.setLast(() => X.v('kol'));
      res('money', '#bbf7d0', `${L[0].p.name} dan ${L[1].p.name} saling menaikkan harga. Tok! ${i.n} terjual ${rp(h)}. Setelah komisi, aku menerima ${rp(net)}.`);
    },
    o(x, k) {
      const p = G().org[k], g = G(); if (!p) return; let t = '';
      if (x === 'sapa') { if (sudah('sp' + k)) return; tandai('sp' + k); p.rel = cl(p.rel + 3); t = `Aku mengobrol dengan ${p.name} sambil melihat-lihat katalog.` + INTI.pelajari(p) }
      else if (x === 'makan') { if (sudah('mk' + k) || !INTI.bayar(bulat(800e3 * ep()), 'Makan malam dengan ' + p.name, 'makan')) return; tandai('mk' + k); p.rel = cl(p.rel + 6); KS.mem(p, 'Makan malam bersamaku'); t = `Obrolan dengan ${p.name} mengalir sampai restoran tutup.` }
      else if (x === 'korek') { if (p.rel < 50 || g.tahu[p.id]) return; g.tahu[p.id] = 1; t = `${p.name} keceplosan soal anggarannya. Batas tawarannya kini terlihat di halaman tiap barang.` }
      else if (x === 'ngalah') { if (p.rel < 70 || p.ngalah === S().age) return; p.ngalah = S().age; p.rel = cl(p.rel - 12); KS.mem(p, 'Mengalah demi aku'); t = `${p.name}: "Baiklah, tahun ini aku duduk manis. Tapi kamu berutang satu padaku."` }
      else if (x === 'panas') { if (p.panas === S().age) return; p.panas = S().age; p.rel = cl(p.rel - 8); KS.mem(p, 'Kupanas-panasi'); t = `"Masa segitu saja sudah mundur?" Muka ${p.name} memerah. Tahun ini dia siap membayar lebih mahal. Cocok kalau aku sedang menjual.` }
      else if (x === 'teman') { if (p.rel < 80 || S().people.some(z => z.id === p.id)) return; p.type = 'Teman'; p.job = p.kerja; S().people.push(p); KS.mem(p, 'Resmi jadi sahabatku'); t = `${p.name} dan aku kini bersahabat, meski tetap saling sikut di ruang lelang.` }
      res(KS.av(p), '#bfdbfe', t);
    }
  };
  return X;
})();

INTI.daftar({
  id: 'lelang', dunia: 'fana',
  norm() { LLG.fix() },
  tahun(t) { LLG.tahun(t) },
  aset() {
    if (KS.S.world === 'abadi' || KS.S.jail) return ''; LLG.fix(); const g = KS.S.lelang;
    return `<div class="sec">Lelang & koleksi</div>` + KS.item('llg', 'hub', 'crown', '#ddd6fe', 'Balai lelang', `${LLG.gelar()} · ${g.kol.length} koleksi${g.kol.length ? ' senilai ' + KS.rp(LLG.nilai()) : ''}`, null, false, true);
  },
  cari(id) { return LLG.cari(id) },
  bukaOrang(id) { const g = KS.S.lelang, k = g && g.org && Object.keys(g.org).find(k => g.org[k].id === id); if (!k || KS.S.people.some(p => p.id === id)) return false; KS.open(() => LLG.v('org:' + k)); return true },
  act: {
    llg: r => KS.open(() => LLG.v(r)),
    ll: v => { const [a, ...x] = v.split('|'); LLG.a[a] && LLG.a[a](...x) }
  }
});
