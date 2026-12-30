/* ============================================================
   BELANJA
   Menu: Aset > Belanja > toko > barang > merek > keranjang; Barang milikku; Garasi
   Data di S.belanja. Kendaraan, properti, kapal, dan jet tetap di S.assets (kendaraan ditandai a.vk).
   Data: data/belanja.js
   ============================================================ */
window.BLJ = (function () {
  const B = {}, D = () => DATA.belanja;
  const S = () => KS.S, G = () => KS.S.belanja;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('blj', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('bl', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['b:' + k], tandai = k => { S().done['b:' + k] = 1 };
  const ep = () => KS.eco().price;
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const uid = () => Math.random().toString(36).slice(2, 9);
  const T = id => D().toko.find(x => x[0] === id);
  const SH = n => KS.SHOP.find(x => x[0] === n);
  const kend = a => a.k === 'car' || a.k === 'motor';
  const persen = x => Math.round(x * 100) + '%';

  /* ---------- katalog ---------- */
  // mencari barang: {id,n,t(toko),jenis:'pakai'|'habis'|'aset',slot,harga,ef,ic,aus}
  B.brg = id => {
    for (const t of Object.keys(D().barang)) { const x = D().barang[t].find(z => z[0] === id); if (x) return { id, n: x[1], t, jenis: 'pakai', slot: x[2], harga: x[3] * ep(), ef: x[4], ic: x[5], aus: x[6] } }
    const h = D().habis.find(z => z[0] === id); if (h) return { id, n: h[1], t: 'super', jenis: 'habis', harga: h[2] * ep(), ef: h[3], ic: h[4], maks: h[5], ket: h[6] };
    const s = SH(id); if (!s) return null;
    return { id, n: s[0], t: D().dealer.includes(id) ? 'dealer' : D().properti.includes(id) ? 'properti' : 'mewah', jenis: 'aset', harga: s[1], hap: s[2], ic: s[3] };
  };
  B.isi = t => t === 'super' ? D().habis.map(x => x[0]) : t === 'dealer' ? D().dealer : t === 'properti' ? D().properti : t === 'mewah' ? D().barang.mewah.map(x => x[0]).concat(D().mewahBesar) : (D().barang[t] || []).map(x => x[0]);
  const bermerek = b => !!D().merek[b.t] && !D().mewahBesar.includes(b.id);
  const mrk = (b, m) => bermerek(b) ? D().merek[b.t][m] || D().merek[b.t][0] : ['Tanpa merek', 2, 1];
  B.mutu = i => { const b = B.brg(i.id); return b ? Math.max(0, mrk(b, i.m)[1] - 1) : -1 }; // 0 biasa, 1 langka, 2 epik (untuk bingkai gaya baru)
  B.harga = (b, m) => bulat(b.harga * mrk(b, m)[2]);
  const kuat = q => q === 3 ? 2 : q === 2 ? 1.5 : 1;
  const teksEf = (ef, k) => Object.entries(ef).map(([e, v]) => `${D().namaEfek[e]} +${String(Math.round(v * k * 10) / 10).replace('.', ',')}`).join(', ');

  /* ---------- data & migrasi ---------- */
  B.fix = () => {
    const st = S(); if (!st) return; const baru = !st.belanja; if (baru) st.belanja = {}; const g = st.belanja;
    if (!g.inv) g.inv = []; if (!g.krj) g.krj = []; if (!g.org) g.org = {}; if (!g.total) g.total = {}; if (!g.pakai) g.pakai = {}; if (!g.nego) g.nego = {}; if (!g.iklan) g.iklan = []; if (!g.hist) g.hist = [];
    D().toko.forEach(t => { if (g.org[t[0]]) return; const x = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Penjual', x, R(24, 58), { rel: R(38, 50) }); p.name = ch(KS.NM[x]) + ' ' + ch(KS.SUR); p.kerja = t[5]; g.org[t[0]] = p });
    st.assets.forEach(a => { if (kend(a) && !a.vk) a.vk = { id: uid(), m: 0, kond: baru ? 75 : 100, gar: baru ? 0 : 1 } });
    const v = st.assets.filter(a => a.vk); if (!v.some(a => a.vk.id === g.utama)) g.utama = v.length ? v[0].vk.id : null;
    if (g.bekTh !== st.age) { g.bekTh = st.age; g.bek = B.stokBekas(); g.nego = {}; g.krj = g.krj.filter(x => !x.bek) }
  };
  // stok toko bekas tetap sama sepanjang tahun; sebagian barang punya cacat tersembunyi
  B.stokBekas = () => {
    const r = INTI.acak('bekas' + S().age + (S().name || '')), pool = [...D().barang.baju, ...D().barang.elek, ...D().barang.mewah.slice(0, 2)], out = [];
    for (let i = 0; i < 6; i++) { const x = pool[Math.floor(r() * pool.length)], b = B.brg(x[0]), m = Math.floor(r() * D().merek[b.t].length), kond = 45 + Math.floor(r() * 45), cacat = r() < .4 ? 25 : 0; out.push({ u: 'k' + i, id: b.id, m, kond, cacat }) }
    return out;
  };
  B.cari = id => { const g = S() && S().belanja; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };

  /* ---------- diskon ---------- */
  B.obral = t => { const r = INTI.acak('obral' + S().age), L = D().toko.map(x => x[0]).filter(x => x !== 'properti' && x !== 'bekas'), a = L[Math.floor(r() * L.length)], c = L[Math.floor(r() * L.length)]; return t === a ? .2 : t === c ? .1 : 0 };
  B.level = t => { const v = G().total[t] || 0; return D().langganan.filter(x => v >= x[0]).pop() };
  B.diskon = t => { const p = G().org[t]; return [['Obral tahun ini', B.obral(t)], [B.level(t)[1], B.level(t)[2]], ['Kenal baik penjual', p.rel >= 80 ? .06 : p.rel >= 60 ? .03 : 0], ['Hasil menawar', G().nego[t] || 0]].filter(x => x[1] > 0) };
  B.k = t => { if (S().cheat.belanja) return 0; if (!S().belanja) return 1; return Math.max(.65, 1 - B.diskon(t).reduce((a, x) => a + x[1], 0)) };
  const daftar = x => { const b = B.brg(x.id), h = B.harga(b, x.m); return x.bek ? bulat(h * .6 * x.kond / 100) : h };
  const hargaKrj = x => { const b = B.brg(x.id), h = Math.round(daftar(x) * B.k(x.bek ? 'bekas' : b.t)); return h + (x.gar ? Math.round(h * D().garansiPlus) : 0) };
  B.totalKrj = () => G().krj.reduce((a, x) => a + hargaKrj(x), 0);

  /* ---------- efek ---------- */
  const daya = i => i.kond >= 60 ? 1 : i.kond >= 30 ? .5 : 0;
  B.aktif = () => { const g = G(); return Object.values(g.pakai).map(u => g.inv.find(i => i.u === u)).filter(Boolean) };
  B.efek = () => { const o = {}; B.aktif().forEach(i => { const b = B.brg(i.id), k = kuat(mrk(b, i.m)[1]) * daya(i); Object.entries(b.ef).forEach(([e, v]) => { o[e] = (o[e] || 0) + v * k }) }); return o };
  B.utama = () => S().assets.find(a => a.vk && a.vk.id === G().utama);
  const nilaiJual = i => { const b = B.brg(i.id); return bulat(Math.min(B.harga(b, i.m) * (b.t === 'mewah' ? .6 : .4), (i.beli || B.harga(b, i.m)) * .65) * i.kond / 100) }; // dibatasi harga beli supaya tidak bisa diputar jadi untung
  const biayaServis = a => Math.max(bulat(3e5 * ep()), bulat(a.cost * .08 * (100 - a.vk.kond) / 100));
  const biayaPerbaiki = i => bulat(B.harga(B.brg(i.id), i.m) * .3 * (100 - i.kond) / 100);

  /* ---------- akhir tahun ---------- */
  B.tahun = t => {
    const st = S(); B.fix(); const g = G(); if (st.world === 'abadi' || st.jail) return;
    const e = B.efek(), n = k => Math.round(e[k] || 0);
    KS.fx({ hap: Math.min(4, n('hap')), hea: Math.min(4, n('hea')), sma: Math.min(3, n('sma')), loo: st.loo < 85 ? Math.min(3, n('loo')) : 0, fame: st.fame < 60 ? Math.min(3, n('fame')) : 0 });
    if (st.job) st.job.perf = cl(st.job.perf + Math.min(6, n('perf')));
    if (st.kanal && st.kanal.subs && e.kanal) st.kanal.subs = Math.round(st.kanal.subs * (1 + e.kanal * .03));
    // iklan jual barang
    g.iklan.forEach(i => { const v = Math.round(nilaiJual(i) * 1.4); if (i.kond >= 40) { INTI.terima(v, 'Iklan laku: ' + B.brg(i.id).n, 'belanja'); t.push(`${B.brg(i.id).n} yang kuiklankan laku ${rp(v)}.`) } else { g.inv.push(i); t.push(`${B.brg(i.id).n} yang kuiklankan tidak laku karena kondisinya buruk.`) } }); g.iklan = [];
    // aus dan garansi
    const rusak = [];
    g.inv.forEach(i => { const b = B.brg(i.id); if (b.jenis === 'habis') { i.kond -= 50; return } const q = mrk(b, i.m)[1], dip = Object.values(g.pakai).includes(i.u); const l = i.kond; i.kond = cl(i.kond - b.aus * (q === 3 ? .7 : q === 2 ? 1 : 1.3) * (dip ? 1 : .3)); if (dip && l >= 30 && i.kond < 30) rusak.push(b.n + (i.gar > 0 ? ' (masih garansi)' : '')); if (i.gar > 0) i.gar-- });
    const basi = g.inv.filter(i => B.brg(i.id).jenis === 'habis' && i.kond <= 0); if (basi.length) t.push(`${basi.map(i => B.brg(i.id).n).join(', ')} kedaluwarsa dan terbuang.`); g.inv = g.inv.filter(i => !basi.includes(i));
    if (rusak.length) t.push(`${rusak.join(', ')} rusak dan perlu diperbaiki.`);
    // kendaraan
    const u = B.utama(); if (u) { const k = u.vk.kond; if (k >= 60) { KS.fx({ hap: 1 }); if (st.job) st.job.perf = cl(st.job.perf + 2) } else if (k < 30) { KS.fx({ hap: -2 }); if (st.job) st.job.perf = cl(st.job.perf - 2); t.push(`${u.n} sering mogok di jalan. Aku jadi sering terlambat.`) } }
    st.assets.forEach(a => { if (!a.vk) return; const q = D().merek.dealer[a.vk.m][1]; a.vk.kond = cl(a.vk.kond - (a.vk.id === g.utama ? 16 : 6) * (q === 3 ? .7 : q === 2 ? .85 : 1)); a.val = Math.round(a.val * (a.vk.kond < 50 ? .86 : .93)); if (a.vk.gar > 0) a.vk.gar-- });
    Object.values(g.org).forEach(p => { p.age++; if (p.rel > 55) p.rel-- });
    B.fix();
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  B.v = r => { B.fix(); const s = String(r), n = s.indexOf(':'); (V[n < 0 ? s : s.slice(0, n)] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
  const back = r => () => KS.open(() => B.v(r));
  const tblKrj = () => { const n = G().krj.length; return n ? nav('krj', 'gate', '#fde68a', `Keranjang (${n})`, 'Lihat dan bayar', rp(B.totalKrj()), false, true) : '' };

  V.hub = () => {
    const g = G(), st = S(), u = B.utama(), e = B.efek(), pk = B.aktif();
    let h = `<div class="wcard"><b>Yang kupakai sekarang</b><p class="sub">${pk.length ? esc(pk.map(i => B.brg(i.id).n).join(', ')) : 'Belum ada barang istimewa'}</p>` + INTI.baris('Efek per tahun', Object.keys(e).length ? teksEf(e, 1) : '-') + INTI.baris('Kendaraan utama', u ? `${esc(u.n)} (${Math.round(u.vk.kond)}%)` : '-') + `</div>` + tblKrj();
    h += `<div class="sec">Barangku</div>` + nav('inv', 'gate', '#ddd6fe', 'Inventaris', `${g.inv.length} jenis barang · pakai, rawat, jual`) + nav('garasi', 'car', '#fde68a', 'Garasi', `${st.assets.filter(a => a.vk).length} kendaraan`);
    h += `<div class="sec">Toko</div>` + D().toko.map(t => { const o = B.obral(t[0]), muda = st.age < t[4]; return nav('toko:' + t[0], t[2], t[3], t[1], muda ? `Mulai umur ${t[4]}` : t[6] + (o ? ` · obral ${persen(o)}!` : ''), null, muda || !!st.jail, !!o && !muda) }).join('');
    if (g.hist.length) h += `<div class="sec">Belanja terakhir</div>` + g.hist.slice(0, 8).map(x => INTI.baris(`Umur ${x.a} · ${esc(x.n)}`, rp(x.v))).join('');
    KS.sheet('Belanja', h, null, () => KS.tab('aset'));
  };
  V.toko = t => {
    const x = T(t), g = G(), p = g.org[t], ds = B.diskon(t), lv = B.level(t), nx = D().langganan.find(z => z[0] > (g.total[t] || 0));
    let h = nav('org:' + t, KS.av(p), '', p.name, `${p.kerja} · ${p.tr}`, KS.relMood(p.rel)[0] + ' ' + p.rel + '%') + `<div class="wcard"><b>${lv[1]}</b><p class="sub">Total belanja ${rp(g.total[t] || 0)}${nx ? ` · ${nx[1]} mulai ${rp(nx[0])}` : ''}</p>` + (ds.length ? ds.map(d => INTI.baris(d[0], '−' + persen(d[1]))).join('') : '<p class="sub">Belum ada diskon. Tawar harganya atau akrabkan diri dengan penjual.</p>') + `</div>`;
    h += act('nego|' + t, 'dice', '#fde68a', 'Tawar harga', sudah('nego' + t) ? 'Sudah menawar tahun ini' : 'Pilih kata yang tepat. Diskon sampai 10% untuk tahun ini', null, sudah('nego' + t)) + tblKrj() + `<div class="sec">Barang</div>`;
    if (t === 'furnitur') h += KS.item('rmh', 'perabot', 'house', '#fed7aa', 'Lihat perabot', 'Diskon toko ini otomatis berlaku');
    else if (t === 'bekas') { const L = (g.bek || []).filter(z => !g.krj.some(k => k.u === z.u)); h += (L.length ? L.map(z => { const b = B.brg(z.id); return nav('bk:' + z.u, b.ic, '#e5e7eb', `${b.n} ${mrk(b, z.m)[0]}`, `Kondisi ${z.kond}%${z.cek ? z.ada ? ' · ada cacat' : ' · aman' : ' · belum diperiksa'}`, rp(Math.round(daftar({ ...z, bek: 1 }) * B.k(t)))) }).join('') : '<p class="story">Raknya kosong. Barang baru datang tahun depan.</p>') + `<div class="sec">Jual barangku</div>` + nav('inv', 'money', '#bbf7d0', 'Buka inventaris', 'Pilih barang yang mau dijual') }
    else h += B.isi(t).map(id => { const b = B.brg(id); return nav('b:' + id, b.ic, '#fff', b.n, b.jenis === 'aset' ? `Bahagia +${b.hap}${b.ic === 'mount' ? ' · kultivasi +20%' : ''}` : teksEf(b.ef, 1) + (b.jenis === 'habis' ? ' sekali pakai' : ' per tahun'), 'mulai ' + rp(Math.round(B.harga(b, 0) * B.k(t)))) }).join('');
    if (t === 'properti' || t === 'dealer') h += KS.item('uang', 'aj:kpr', 'temple', '#bfdbfe', 'Beli lewat kredit bank', 'Uang muka 20%, barang jadi jaminan');
    KS.sheet(x[1], h, null, back('hub'));
  };
  V.b = id => {
    const b = B.brg(id), dk = B.k(b.t), g = G();
    let h = tblKrj() + `<p class="sub">${b.jenis === 'habis' ? `Dipakai dari inventaris, maksimal ${b.maks}× setahun. Bisa disimpan sampai 2 tahun.` : b.jenis === 'pakai' ? 'Kualitas lebih tinggi berarti efek lebih besar dan lebih awet. Garansi 1 tahun.' : b.t === 'dealer' ? 'Kualitas lebih tinggi lebih awet. Garansi 1 tahun.' : 'Langsung jadi milikku setelah dibayar.'}</p>`;
    const L = bermerek(b) ? D().merek[b.t] : [mrk(b, 0)];
    h += L.map((m, i) => { const pn = B.harga(b, i), hj = Math.round(pn * dk); return act(`masuk|${id}|${i}`, b.ic, ['', '#fff', '#bfdbfe', '#fde68a'][m[1]], bermerek(b) ? `${m[0]} · ${D().kualitas[m[1]]}` : b.n, (b.ef ? teksEf(b.ef, kuat(m[1])) + ' · ' : '') + (dk < 1 ? `harga asli ${rp(pn)}` : 'masukkan keranjang'), rp(hj), g.krj.length >= 12) }).join('');
    KS.sheet(b.n, h, null, back('toko:' + b.t));
  };
  V.bk = u => {
    const z = (G().bek || []).find(x => x.u === u); if (!z) return V.toko('bekas'); const b = B.brg(z.id), p = G().org.bekas, bisa = S().sma >= 60 || p.rel >= 60;
    let h = `<div class="wcard"><b>${b.n} ${mrk(b, z.m)[0]}</b>` + INTI.baris('Kualitas', D().kualitas[mrk(b, z.m)[1]]) + INTI.baris('Kondisi yang terlihat', z.kond + '%') + INTI.baris('Hasil pemeriksaan', z.cek ? z.ada ? `Cacat ditemukan, kondisi asli ${z.kond}%` : 'Aman, tidak ada cacat' : 'Belum diperiksa') + INTI.baris('Harga baru', rp(B.harga(b, z.m))) + INTI.baris('Efek', teksEf(b.ef, kuat(mrk(b, z.m)[1]))) + INTI.baris('Garansi', 'Tidak ada') + `</div>`;
    h += act('cek|' + u, 'book', '#ddd6fe', 'Periksa dengan teliti', bisa ? 'Aku cukup jeli untuk menemukan cacatnya' : 'Butuh Cerdas 60 atau hubungan 60 dengan penjual', 'Gratis', !bisa || !!z.cek) + act('masukbek|' + u, 'gate', '#fde68a', 'Masukkan keranjang', z.ada ? 'Harga dipotong karena cacatnya ketahuan' : 'Tanpa garansi', rp(Math.round(daftar({ ...z, bek: 1 }) * B.k('bekas'))), G().krj.length >= 12);
    KS.sheet(b.n, h, null, back('toko:bekas'));
  };
  const bisaCicil = () => G().krj.length > 0 && G().krj.every(x => !x.bek && T(B.brg(x.id).t)[7]);
  V.krj = () => {
    const g = G(), st = S(), tot = B.totalKrj(), kk = st.uang && st.uang.kk, r = D().bungaCicil, n = D().tenorCicil, cic = window.UANG ? UANG.cicilan(tot, r, n) : 0;
    if (!g.krj.length) return KS.sheet('Keranjang', '<p class="story">Keranjang masih kosong.</p>', null, back('hub'));
    const asli = g.krj.reduce((a, x) => a + daftar(x) * (x.gar ? 1 + D().garansiPlus : 1), 0);
    let h = g.krj.map((x, i) => { const b = B.brg(x.id), m = mrk(b, x.m); return `<div class="sec">${b.n}${bermerek(b) ? ' ' + m[0] : ''}</div>` + act('hapus|' + i, b.ic, '#fff', 'Keluarkan dari keranjang', x.bek ? 'Barang bekas · tanpa garansi' : D().kualitas[m[1]] + (x.gar ? ' · garansi 3 tahun' : b.jenis === 'pakai' || b.t === 'dealer' ? ' · garansi 1 tahun' : ''), rp(hargaKrj(x))) + (!x.bek && (b.jenis === 'pakai' || b.t === 'dealer') ? act('gar|' + i, 'cross', x.gar ? '#bbf7d0' : '#fff', x.gar ? 'Batalkan garansi tambahan' : 'Tambah garansi 2 tahun', 'Perbaikan gratis selama garansi', '+10%') : '') }).join('');
    h += `<div class="sec">Ringkasan</div>` + INTI.baris('Harga asli', rp(asli)) + INTI.baris('Hemat', rp(Math.max(0, asli - tot))) + INTI.baris('Total bayar', rp(tot)) + INTI.baris('Uang tunai', rp(st.money));
    h += `<div class="sec">Bayar</div>` + act('bayar|tunai', 'money', '#bbf7d0', 'Bayar tunai', st.money < tot ? 'Uang tidak cukup' : '', rp(tot), st.money < tot);
    if (kk && kk.aktif) h += act('bayar|kartu', 'ring', '#ddd6fe', 'Kartu kredit', `Sisa limit ${rp(kk.limit - kk.tagihan)}`, rp(tot), kk.limit - kk.tagihan < tot);
    if (window.UANG) { const al = !bisaCicil() ? 'Ada barang yang tidak bisa dicicil' : st.age < 18 ? 'Mulai umur 18' : st.uang.skor < 550 ? `Butuh skor kredit 550 (punyaku ${st.uang.skor})` : cic > UANG.ruangCicil() ? 'Cicilan melebihi 40% penghasilan' : tot <= 0 ? 'Tidak ada yang perlu dicicil' : ''; h += act('bayar|cicil', 'hourglass', '#bfdbfe', `Cicil ${n} tahun`, al || `Bunga ${persen(r)}/tahun, dibayar tiap akhir tahun`, rp(cic) + '/th', !!al) }
    h += act('kosong', 'skull', '#e5e7eb', 'Kosongkan keranjang', '');
    KS.sheet('Keranjang', h, null, back('hub'));
  };
  V.inv = () => {
    const g = G(), pk = g.inv.filter(i => B.brg(i.id).jenis === 'pakai'), hb = g.inv.filter(i => B.brg(i.id).jenis === 'habis'), dip = Object.values(g.pakai), jd = i => { const b = B.brg(i.id); return `${b.n} ${mrk(b, i.m)[0]}` };
    let h = `<div class="sec">Dipakai & disimpan</div>` + (pk.length ? pk.map(i => nav('it:' + i.u, B.brg(i.id).ic, dip.includes(i.u) ? '#bbf7d0' : '#fff', jd(i), `${dip.includes(i.u) ? 'Dipakai' : 'Disimpan'} · kondisi ${Math.round(i.kond)}%${i.kond < 30 ? ' · rusak' : ''}${i.gar > 0 ? ` · garansi ${i.gar} th` : ''}`)).join('') : '<p class="story">Belum punya barang. Coba lihat toko pakaian atau elektronik.</p>');
    h += `<div class="sec">Barang habis pakai</div>` + (hb.length ? hb.map(i => { const b = B.brg(i.id), sisa = Math.max(0, b.maks - (S().done['b:hb' + b.id] || 0)); return act('guna|' + i.u, b.ic, '#bbf7d0', `${jd(i)} ×${i.n}`, `${teksEf(b.ef, kuat(mrk(b, i.m)[1]))} · sisa jatah ${sisa}× tahun ini${i.kond <= 50 ? ' · hampir kedaluwarsa' : ''}`, 'Pakai', !sisa) }).join('') : '<p class="story">Kosong. Belanja di supermarket.</p>');
    if (g.iklan.length) h += `<div class="sec">Sedang diiklankan</div>` + g.iklan.map(i => INTI.baris(jd(i), i.kond >= 40 ? 'laku akhir tahun' : 'sulit laku')).join('');
    KS.sheet('Inventaris', h, null, back('hub'));
  };
  V.it = u => {
    const i = G().inv.find(x => x.u === u); if (!i) return V.inv(); const b = B.brg(i.id), m = mrk(b, i.m), dip = G().pakai[b.slot] === u, bp = biayaPerbaiki(i), rw = bulat(Math.max(20e3 * ep(), B.harga(b, i.m) * .02));
    let h = `<div class="wcard"><b>${b.n} ${m[0]}</b>` + KS.wbar('Kondisi', Math.round(i.kond), i.kond < 30 ? '#ef4444' : '#22c55e') + INTI.baris('Kualitas', D().kualitas[m[1]]) + INTI.baris('Efek per tahun', teksEf(b.ef, kuat(m[1])) + (daya(i) < 1 ? daya(i) ? ' (separuh)' : ' (mati)' : '')) + INTI.baris('Garansi', i.gar > 0 ? i.gar + ' tahun lagi' : 'Habis') + INTI.baris('Dibeli', `umur ${i.a}, ${rp(i.beli)}`) + `</div>`;
    h += act('pakai|' + u, 'jubah', dip ? '#fde68a' : '#bbf7d0', dip ? 'Lepas / simpan' : 'Pakai', 'Satu barang untuk tiap jenis') + act('rawat|' + u, 'herb', '#bbf7d0', 'Rawat', 'Kondisi +12 · sekali setahun', rp(rw), sudah('rw' + u) || i.kond >= 98 || S().money < rw) + act('perbaiki|' + u, 'fist', '#fed7aa', i.gar > 0 ? 'Klaim garansi' : 'Perbaiki', 'Kondisi kembali ke 95', i.gar > 0 ? 'Gratis' : rp(bp), i.kond >= 85 || (i.gar <= 0 && S().money < bp));
    h += `<div class="sec">Jual kembali</div>` + act('jual|' + u, 'money', '#fde68a', 'Jual ke toko bekas', 'Uang langsung diterima', rp(B.jualToko(i))) + act('iklan|' + u, 'phone', '#bfdbfe', 'Pasang iklan', 'Laku di akhir tahun kalau kondisi minimal 40%', rp(Math.round(nilaiJual(i) * 1.4)));
    KS.sheet(b.n, h, null, back('inv'));
  };
  B.jualToko = i => Math.round(nilaiJual(i) * (G().org.bekas.rel >= 60 ? 1.15 : 1));
  V.garasi = () => {
    const L = S().assets.filter(a => a.vk), g = G();
    KS.sheet('Garasi', `<p class="sub">Kendaraan utama yang terawat menambah bahagia dan kinerja kerja. Yang rusak malah bikin terlambat.</p>` + (L.length ? L.map(a => nav('kd:' + a.vk.id, a.k, a.vk.id === g.utama ? '#bbf7d0' : '#fff', `${a.n} ${D().merek.dealer[a.vk.m][0]}`, `${a.vk.id === g.utama ? 'Utama · ' : ''}kondisi ${Math.round(a.vk.kond)}%${a.kpr ? ' · masih kredit' : ''}`, rp(a.val))).join('') : '<p class="story">Garasi kosong. Kunjungi dealer kendaraan.</p>') + KS.item('sim', 'hub', 'scroll', '#bfdbfe', 'SIM & pedang terbang', SIM.ket()), null, back('hub'));
  };
  V.kd = id => {
    const a = S().assets.find(x => x.vk && x.vk.id === id); if (!a) return V.garasi(); const v = a.vk, bs = biayaServis(a), cu = bulat(a.cost * .002);
    let h = `<div class="wcard"><b>${a.n} ${D().merek.dealer[v.m][0]}</b>` + KS.wbar('Kondisi', Math.round(v.kond), v.kond < 30 ? '#ef4444' : '#22c55e') + INTI.baris('Nilai jual', rp(a.val)) + INTI.baris('Garansi', v.gar > 0 ? v.gar + ' tahun lagi' : 'Habis') + INTI.baris('Efek', v.kond >= 60 ? 'Bahagia +1, kinerja kerja +2' : v.kond >= 30 ? 'Tidak ada' : 'Bahagia −2, kinerja kerja −2') + `</div>`;
    h += act('utama|' + id, 'medali', '#bbf7d0', 'Jadikan kendaraan utama', '', null, G().utama === id) + act('cuci|' + id, 'fish', '#bfdbfe', 'Cuci & poles', 'Kondisi +8 · sekali setahun', rp(cu), sudah('cu' + id) || v.kond >= 98 || S().money < cu) + act('servis|' + id, 'fist', '#fed7aa', v.gar > 0 ? 'Servis garansi' : 'Servis bengkel', 'Kondisi kembali ke 95', v.gar > 0 ? 'Gratis' : rp(bs), v.kond >= 90 || (v.gar <= 0 && S().money < bs)) + act('jalan|' + id, a.k, '#fde68a', 'Jalan-jalan bareng keluarga & teman', 'Bahagia +4 · hubungan 5 orang terdekat +3 · kondisi −4', rp(bulat(5e5 * ep())), sudah('jalan') || v.kond < 30 || S().age < 17 || S().money < bulat(5e5 * ep())) + act('jualkd|' + id, 'money', '#e5e7eb', 'Jual kendaraan', a.kpr ? 'Kreditnya masih berjalan, lunasi dulu' : 'Uang langsung diterima', rp(a.val), !!a.kpr);
    KS.sheet(a.n, h, null, back('garasi'));
  };
  V.org = t => {
    const p = G().org[t]; if (!p) return V.hub(); const md = KS.relMood(p.rel), kopi = bulat(100e3 * ep()), o = (x, ic, bg, a, s, rr, dis) => act(`o|${x}|${t}`, ic, bg, a, s, rr, dis);
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.kerja)} · ${p.age} tahun</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` + INTI.html('profil', p);
    if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    h += `<p class="story">Hubungan 60 memberi diskon 3%, hubungan 80 memberi 6%.${t === 'bekas' ? ' Dia juga membeli barangku 15% lebih mahal dan jujur soal cacat barang.' : ''}</p><div class="sec">Aksi</div>` + o('sapa', 'phone', '#bfdbfe', 'Mengobrol', 'Kenal seleranya · hubungan +3', null, sudah('sp' + t)) + o('kopi', 'cauldron', '#fed7aa', 'Bawakan kopi', 'Hubungan +5', rp(kopi), sudah('kp' + t) || S().money < kopi) + KS.item('hdhPilih', p.id, 'heart', '#fbcfe8', 'Beri hadiah', 'Pilih sesuai seleranya') + o('ulas', 'star', '#fde68a', 'Tulis ulasan bagus', 'Butuh pernah belanja di sini · makin terkenal makin berarti', `+${3 + Math.floor(S().fame / 20)}`, sudah('ul' + t) || !(G().total[t] > 0));
    KS.sheet(p.name, h, null, back('toko:' + t));
  };

  /* ============================================================
     AKSI
     ============================================================ */
  const cariInv = u => G().inv.find(x => x.u === u), cariKd = id => S().assets.find(a => a.vk && a.vk.id === id);
  const lepas = i => { const g = G(); Object.keys(g.pakai).forEach(k => { if (g.pakai[k] === i.u) delete g.pakai[k] }); g.inv = g.inv.filter(x => x !== i) };
  // dipakai juga oleh modul Rumah untuk pembelian perabot
  B.catat = (t, n, v) => { const g = G(); g.total[t] = (g.total[t] || 0) + Math.round(v); g.hist.unshift({ a: S().age, n, v }); g.hist.length = Math.min(g.hist.length, 20) };
  B.serah = (x, v) => {
    const b = B.brg(x.id), g = G(), m = mrk(b, x.m); let s = b.n;
    if (b.jenis === 'habis') { const a = g.inv.find(i => i.id === x.id && i.m === x.m && i.kond === 100); if (a) a.n++; else g.inv.push({ u: uid(), id: x.id, m: x.m, n: 1, kond: 100, a: S().age }) }
    else if (b.jenis === 'pakai') { const i = { u: uid(), id: x.id, m: x.m, kond: x.bek ? Math.max(5, x.kond - (x.cacat || 0)) : 100, gar: x.bek ? 0 : x.gar ? 3 : 1, beli: v, a: S().age }; g.inv.push(i); const l = cariInv(g.pakai[b.slot]); if (!l || l.kond < 30) g.pakai[b.slot] = i.u; if (x.bek && x.cacat) s += ' (ternyata ada cacat tersembunyi!)' }
    else { const a = { n: b.n, val: v || Math.round(B.harga(b, x.m) * .9), cost: B.harga(b, x.m), k: b.ic }; if (kend(a)) a.vk = { id: uid(), m: x.m, kond: 100, gar: x.gar ? 3 : 1 }; S().assets.push(a); KS.fx({ hap: b.hap }) }
    B.catat(x.bek ? 'bekas' : b.t, b.n + (bermerek(b) ? ' ' + m[0] : ''), v); return s;
  };
  B.a = {
    nego(t) {
      if (sudah('nego' + t)) return; tandai('nego' + t); const p = G().org[t];
      KRJ.E.skenario(D().nego, 2, f => { const d = Math.round((f * .08 + (p.tr === 'Pelit' ? -.02 : p.tr === 'Penyayang' || p.tr === 'Ceria' ? .02 : 0)) * 100) / 100; G().nego[t] = f < .35 ? 0 : cl(d * 100, 0, 10) / 100; p.rel = cl(p.rel + (f >= .5 ? 2 : -4)); KS.mem(p, f >= .5 ? 'Tawar-menawar yang seru denganku' : 'Kutawar dengan cara kurang enak'); res(KS.av(p), f >= .35 ? '#bbf7d0' : '#fecaca', G().nego[t] ? `${p.name}: "Ya sudah, khusus buat kamu." Diskon tambahan ${persen(G().nego[t])} sampai akhir tahun.` : `${p.name} menggeleng. "Harganya tetap segitu." Tidak ada diskon tambahan.`) });
    },
    masuk(id, m) { const b = B.brg(id); if (!b || S().age < T(b.t)[4] || S().jail || G().krj.length >= 12) return; G().krj.push({ id, m: +m }); KS.save(); KS.toast('Masuk keranjang') },
    masukbek(u) { const z = G().bek.find(x => x.u === u); if (!z || G().krj.some(k => k.u === u)) return; G().krj.push({ ...z, bek: 1 }); KS.setLast(() => B.v('toko:bekas')); KS.save(); KS.toast('Masuk keranjang') },
    cek(u) {
      const z = G().bek.find(x => x.u === u); if (!z || z.cek) return; const n = B.brg(z.id).n; z.cek = 1;
      if (z.cacat) { z.kond -= z.cacat; z.cacat = 0; z.ada = 1; res('book', '#fecaca', `Kuperiksa pelan-pelan. Ternyata ${n} ini pernah rusak. Kondisi aslinya hanya ${z.kond}%, jadi harganya ikut turun.`) }
      else res('book', '#bbf7d0', `Kuperiksa sudut demi sudut. ${n} ini aman dan sesuai kata penjualnya.`);
    },
    hapus(i) { G().krj.splice(+i, 1); KS.save() },
    gar(i) { const x = G().krj[+i]; if (x) x.gar = x.gar ? 0 : 1; KS.save() },
    kosong() { G().krj = []; KS.save(); KS.toast('Keranjang dikosongkan') },
    bayar(cara) {
      const g = G(), st = S(), tot = B.totalKrj(), L = g.krj.slice(); if (!L.length) return;
      if (cara === 'tunai') { if (tot > 0 && !INTI.bayar(tot, `Belanja ${L.length} barang`, 'belanja')) return }
      else if (cara === 'kartu') { const kk = st.uang.kk; if (!kk.aktif || kk.limit - kk.tagihan < tot) return KS.toast('Limit tidak cukup'); kk.tagihan += tot }
      else { const c = UANG.cicilan(tot, D().bungaCicil, D().tenorCicil); if (!bisaCicil() || st.age < 18 || st.uang.skor < 550 || c > UANG.ruangCicil()) return KS.toast('Cicilan ditolak'); st.uang.pin.push({ id: uid(), k: 'toko', n: 'Kredit belanja', pokok: tot, sisa: tot, r: D().bungaCicil, tenor: 3, sisaTh: 3, cic: c, telat: 0 }) }
      const nm = L.map(x => B.serah(x, hargaKrj(x))); const bk = L.filter(x => x.bek).map(x => x.u); if (g.bek) g.bek = g.bek.filter(z => !bk.includes(z.u));
      [...new Set(L.map(x => x.bek ? 'bekas' : B.brg(x.id).t))].forEach(t => { g.org[t].rel = cl(g.org[t].rel + 2) }); g.krj = []; KS.setLast(() => B.v('hub'));
      res('gate', '#bbf7d0', `Aku membeli ${nm.join(', ')}. Total ${rp(tot)}${cara === 'kartu' ? ' masuk tagihan kartu kredit' : cara === 'cicil' ? ' dicicil 3 tahun' : ''}.`);
    },
    pakai(u) { const i = cariInv(u); if (!i) return; const s = B.brg(i.id).slot, g = G(); if (g.pakai[s] === u) delete g.pakai[s]; else g.pakai[s] = u; KS.save(); KS.toast(g.pakai[s] ? 'Dipakai' : 'Disimpan') },
    rawat(u) { const i = cariInv(u); if (!i || sudah('rw' + u)) return; const b = B.brg(i.id); if (!INTI.bayar(bulat(Math.max(20e3 * ep(), B.harga(b, i.m) * .02)), 'Rawat ' + b.n, 'belanja')) return; tandai('rw' + u); i.kond = cl(i.kond + 12); res(b.ic, '#bbf7d0', `${b.n} kubersihkan dan kurawat. Kondisinya kini ${Math.round(i.kond)}%.`) },
    perbaiki(u) { const i = cariInv(u); if (!i || i.kond >= 85) return; const b = B.brg(i.id); if (i.gar <= 0 && !INTI.bayar(biayaPerbaiki(i), 'Perbaiki ' + b.n, 'belanja')) return; i.kond = 95; res(b.ic, '#fed7aa', i.gar > 0 ? `Garansi masih berlaku. ${b.n} diperbaiki gratis.` : `${b.n} selesai diperbaiki dan berfungsi normal lagi.`) },
    jual(u) { const i = cariInv(u); if (!i) return; const v = B.jualToko(i), b = B.brg(i.id); lepas(i); G().org.bekas.rel = cl(G().org.bekas.rel + 1); INTI.terima(v, 'Jual ' + b.n, 'belanja'); KS.setLast(() => B.v('inv')); res('money', '#fde68a', `${G().org.bekas.name} membeli ${b.n} milikku seharga ${rp(v)}.`) },
    iklan(u) { const i = cariInv(u); if (!i) return; lepas(i); G().iklan.push(i); KS.setLast(() => B.v('inv')); res('phone', '#bfdbfe', `Iklan ${B.brg(i.id).n} sudah tayang. Hasilnya terlihat akhir tahun.`) },
    guna(u) {
      const i = cariInv(u); if (!i) return; const b = B.brg(i.id), k = kuat(mrk(b, i.m)[1]), dn = S().done; if ((dn['b:hb' + b.id] || 0) >= b.maks) return; dn['b:hb' + b.id] = (dn['b:hb' + b.id] || 0) + 1; i.n--; if (i.n <= 0) lepas(i);
      const e = b.ef; let t = `${b.n} kupakai. `; KS.fx({ hea: Math.round((e.hea || 0) * k), hap: Math.round((e.hap || 0) * k) });
      if (e.perf) { if (S().job) { S().job.perf = cl(S().job.perf + Math.round(e.perf * k)); t += 'Kerja jadi lebih melek.' } else { KS.fx({ hap: 1 }); t += 'Pagi yang tenang dengan secangkir kopi.' } }
      else if (e.keb) { if (window.RMH && S().rumah) { const r = RMH.unit(); r.keb = cl(r.keb + Math.round(e.keb * k)) } t += 'Rumah jadi lebih wangi.' }
      else if (e.kel) { const L = S().people.filter(p => p.alive && /^(Ayah|Ibu|Kakak|Adik|Kakek|Nenek|Suami|Istri|Anak)$/.test(p.type)); L.forEach(p => { p.rel = cl(p.rel + Math.round(e.kel * k)) }); t += L.length ? `${L.length} anggota keluarga senang menerimanya.` : 'Karena tidak ada keluarga, isinya kunikmati sendiri.' }
      else t += e.hea ? 'Badan terasa lebih segar.' : 'Enak sekali.';
      res(b.ic, '#bbf7d0', t);
    },
    utama(id) { G().utama = id; KS.save(); KS.toast('Kendaraan utama diganti') },
    cuci(id) { const a = cariKd(id); if (!a || sudah('cu' + id) || !INTI.bayar(bulat(a.cost * .002), 'Cuci ' + a.n, 'belanja')) return; tandai('cu' + id); a.vk.kond = cl(a.vk.kond + 8); res(a.k, '#bfdbfe', `${a.n} mengilap lagi.`) },
    servis(id) { const a = cariKd(id); if (!a || a.vk.kond >= 90) return; if (a.vk.gar <= 0 && !INTI.bayar(biayaServis(a), 'Servis ' + a.n, 'belanja')) return; a.vk.kond = 95; res(a.k, '#fed7aa', `Oli, rem, dan mesin beres. ${a.n} siap jalan jauh${a.vk.gar > 0 ? ', gratis karena masih garansi' : ''}.`) },
    jalan(id) { const a = cariKd(id); if (!a || sudah('jalan') || !INTI.bayar(bulat(5e5 * ep()), 'Bensin & makan di jalan', 'hiburan')) return; tandai('jalan'); const L = S().people.filter(p => p.alive && !/Mantan|Musuh/.test(p.type)).sort((x, y) => y.rel - x.rel).slice(0, 5); L.forEach(p => { p.rel = cl(p.rel + 3); KS.mem(p, 'Jalan-jalan naik ' + a.n.toLowerCase()) }); KS.fx({ hap: 4 }); a.vk.kond = cl(a.vk.kond - 4); res(a.k, '#fde68a', L.length ? `Aku mengajak ${L.map(p => p.name.split(' ')[0]).join(', ')} jalan-jalan. Lagu diputar kencang sepanjang jalan.` : 'Aku menyetir sendirian ke pantai. Rasanya bebas.') },
    jualkd(id) { const a = cariKd(id); if (!a || a.kpr) return; S().assets.splice(S().assets.indexOf(a), 1); INTI.terima(a.val, 'Jual ' + a.n, 'belanja'); KS.setLast(() => B.v('garasi')); res(a.k, '#fde68a', `${a.n} terjual seharga ${rp(a.val)}.`) },
    o(x, t) {
      const p = G().org[t]; let s = '';
      if (x === 'sapa') { if (sudah('sp' + t)) return; tandai('sp' + t); p.rel = cl(p.rel + 3); s = `Aku mengobrol dengan ${p.name} di sela pembeli.` + INTI.pelajari(p) }
      else if (x === 'kopi') { if (sudah('kp' + t) || !INTI.bayar(bulat(100e3 * ep()), 'Kopi untuk ' + p.name, 'makan')) return; tandai('kp' + t); p.rel = cl(p.rel + 5); KS.mem(p, 'Kubawakan kopi'); s = `${p.name}: "Pas banget, lagi ngantuk!"` }
      else if (x === 'ulas') { if (sudah('ul' + t) || !(G().total[t] > 0)) return; tandai('ul' + t); p.rel = cl(p.rel + 3 + Math.floor(S().fame / 20)); KS.mem(p, 'Kutulis ulasan bagus'); s = `Ulasanku dibaca banyak orang. ${p.name} mengucapkan terima kasih.` }
      res(KS.av(p), '#bfdbfe', s);
    }
  };
  return B;
})();

INTI.daftar({
  id: 'belanja', dunia: 'fana',
  norm() { BLJ.fix() },
  tahun(t) { BLJ.tahun(t) },
  aset() {
    if (KS.S.world === 'abadi' || KS.S.jail) return ''; BLJ.fix(); const g = KS.S.belanja;
    return `<div class="sec">Belanja</div>` + KS.item('blj', 'hub', 'gate', '#bbf7d0', 'Pusat belanja & barangku', `8 toko · ${g.inv.length} barang · ${KS.S.assets.filter(a => a.vk).length} kendaraan${g.krj.length ? ` · keranjang ${g.krj.length}` : ''}`, null, false, true);
  },
  cari(id) { return BLJ.cari(id) },
  bukaOrang(id) { const g = KS.S.belanja, t = g && g.org && Object.keys(g.org).find(k => g.org[k].id === id); if (!t) return false; KS.open(() => BLJ.v('org:' + t)); return true },
  act: {
    blj: r => KS.open(() => BLJ.v(r)),
    bl: v => { const [a, ...x] = v.split('|'); BLJ.a[a] && BLJ.a[a](...x) }
  }
});
