/* ============================================================
   USAHA SENDIRI
   Menu: Aset > Bisnis > Kelola usaha > Operasional / Produk & harga / Karyawan / Promosi / Peningkatan & cabang / Pemasok / Pesaing / Laporan laba-rugi / Jual
   Simulasi tahunan: permintaan tiap produk dihitung dari lokasi, reputasi, kesadaran merek, ekonomi, harga, tren, pesaing.
   Penjualan dibatasi stok dan kapasitas karyawan. Hasilnya masuk laporan laba-rugi.
   Data: data/usaha.js · Status: S.biz (lama: t, n, val; tetap dipakai)
   ============================================================ */
window.USH = (function () {
  const U = {}, D = () => DATA.usaha;
  const S = () => KS.S, B = () => KS.S.biz;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('ush', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('us', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => KS.done(ic, bg, t);
  const sudah = k => !!S().done['u:' + k];
  const sekali = k => { if (S().done['u:' + k]) { KS.toast('Sudah dilakukan tahun ini'); return false } S().done['u:' + k] = 1; return true };
  const kartu = (h, b) => KS.card(h, b, true);
  const PM = [.8, .9, 1, 1.1, 1.2, 1.4];
  const pc = x => Math.round(x * 100) + '%';

  U.J = () => D().jenis[B().t];
  U.ep = () => KS.eco().price;
  U.org = id => id && (B().org[id] || S().people.find(p => p.id === id && p.alive)) || null;
  U.kar = () => B().kar.map(U.org).filter(Boolean);
  U.sup = () => U.org(B().sup);
  U.kom = () => U.org(B().kom);
  U.punyaUp = c => U.J().up.some((u, i) => B().up.includes(i) && u[1] === c);
  U.maksKar = () => U.J().maks + (B().cab - 1) * 3;
  U.lok = () => U.J().lok[B().lok];

  /* ---------- angka-angka ---------- */
  U.gaji = p => Math.round(U.J().peran[p.uR][2] * p.uG * U.ep());
  U.kap = p => U.J().peran[p.uR][1] * (.6 + p.uS / 100) * (p.uM < 30 ? .7 : 1) * U.ep();
  U.kapTotal = () => (U.kar().reduce((a, p) => a + U.kap(p), 0) + (B().cur.jaga || 0) * U.ep()) * (U.punyaUp('c') ? 1.15 : 1);
  U.kual = () => { const k = U.kar(); return Math.round(cl(30 + B().up.filter(i => U.J().up[i][1] === 'q').length * 12 + (k.length ? k.reduce((a, p) => a + p.uS, 0) / k.length : 0) * .4)) };
  U.diskonSup = () => { const s = U.sup(); return cl((s ? (s.rel - 50) / 1000 : 0) + (B().cur.nego || 0) + U.bonusIlmu(), -.03, .12) };
  U.bonusIlmu = () => S().edu && S().edu.major === 'Bisnis' && S().edu.lv >= 4 ? .02 : 0;
  U.modalUnit = i => Math.round(U.J().produk[i][1] * U.ep() * (U.punyaUp('h') ? .92 : 1) * (1 - U.diskonSup()));
  U.harga = i => Math.round(U.J().produk[i][2] * U.ep() * B().prod[i].pm / 500) * 500 || 1;
  U.tren = () => { const r = INTI.acak('tren' + B().t + ':' + S().age), n = U.J().produk.length, up = Math.floor(r() * n); let dn = Math.floor(r() * n); if (dn === up) dn = (dn + 1) % n; return { up, dn } };
  U.econ = () => [1.15, 1, .88, .75][KS.eco().ph] || 1;
  U.pmRata = () => B().prod.reduce((a, p) => a + p.pm, 0) / B().prod.length;
  U.faktorKom = () => { const k = U.kom(); if (!k) return 1; const d = U.pmRata() - k.kpm; return 1 - k.kstr / 220 * (d > .05 ? 1.3 : d < -.05 ? .7 : 1) };
  U.umum = () => { const b = B(); return U.lok()[1] * (.5 + b.rep / 100) * (1 + b.aw / 100) * U.econ() * (1 + .8 * (b.cab - 1)) * (U.punyaUp('t') ? 1.12 : 1) * U.faktorKom() * (b.cur.diskon ? 1.1 : 1) };
  U.minta = (i, tanpaTren) => {
    const b = B(), p = b.prod[i], t = U.tren();
    let d = U.J().produk[i][3] * U.umum() * Math.pow(1 / p.pm, 1.6);
    if (p.pm > 1 + b.rep / 250) d *= .7;
    if (!tanpaTren) d *= i === t.up ? 1.5 : i === t.dn ? .7 : 1;
    return Math.max(0, Math.round(d));
  };
  U.riset = () => B().riset === S().age;
  U.perkiraan = i => U.riset() ? U.minta(i) : B().prod[i].d ? B().prod[i].d : U.minta(i, true);
  U.nilaiStok = () => B().prod.reduce((a, p, i) => a + p.st * (p.ac || U.modalUnit(i)), 0);
  U.biayaTetap = () => { const b = B(), j = U.J(); return { sewa: Math.round(j.sewa * U.lok()[2] * b.cab * U.ep()), util: Math.round(j.util * b.cab * U.ep()), gaji: U.kar().reduce((a, p) => a + U.gaji(p), 0) } };
  U.hitungNilai = () => {
    const b = B(), j = U.J(), h = b.hist.slice(-3), rata = h.length ? h.reduce((a, x) => a + x.laba, 0) / h.length : 0;
    const inv = b.up.reduce((a, i) => a + j.up[i][2], 0) * U.ep();
    return Math.round(Math.max(j.modal * .3, Math.max(0, rata) * 4 + U.nilaiStok() + inv * .5 + j.modal * .6 + (b.cab - 1) * j.modal * .4));
  };

  /* ---------- membuat & memperbaiki data ---------- */
  const nm = g => ch(KS.NM[g]) + ' ' + ch(KS.SUR);
  U.karBaru = (r, sk, extra) => {
    const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Karyawan', g, R(19, 45), Object.assign({ out: 'work', rel: R(45, 60) }, extra || {}));
    p.name = nm(g); p.uR = r; p.uS = sk; p.uG = +(.85 + sk / 250).toFixed(2); p.uM = 60; p.uk = 1; return p;
  };
  U.rekrut = p => { const b = B(); if (!S().people.includes(p)) b.org[p.id] = p; b.kar.push(p.id) };
  U.fix = () => {
    const b = B(); if (!b) return;
    const j = D().jenis[b.t] || D().jenis[0], lama = !b.nama;
    if (b.t == null || !D().jenis[b.t]) b.t = 0;
    if (!b.n) b.n = j.n;
    if (!b.nama) b.nama = ch(D().namaUsaha[b.t]);
    if (b.lok == null) b.lok = 1; if (!b.cab) b.cab = 1; if (b.rep == null) b.rep = 50; if (b.aw == null) b.aw = 10;
    if (!b.up) b.up = []; if (!b.org) b.org = {}; if (!b.kar) b.kar = []; if (!b.hist) b.hist = []; if (!b.cur) b.cur = {};
    if (!b.ft) b.ft = S().age; if (!b.val) b.val = j.modal;
    if (!b.prod || b.prod.length !== j.produk.length) b.prod = j.produk.map(() => ({ pm: 1, st: 0, d: 0, s: 0, ac: 0 }));
    if (!b.sup) { const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Pemasok', g, R(30, 60), { out: 'work', rel: 50 }); p.name = nm(g); p.usaha = ch(D().pemasok); p.uk = 1; b.org[p.id] = p; b.sup = p.id }
    if (!b.kom) { const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Pesaing', g, R(28, 55), { out: 'work', rel: 35 }); p.name = nm(g); p.usaha = ch(D().namaUsaha[b.t].filter(x => x !== b.nama)); p.kstr = R(25, 45); p.kpm = +(R(90, 110) / 100).toFixed(2); p.uk = 1; b.org[p.id] = p; b.kom = p.id }
    if (lama) {
      // save lama: usaha sudah berjalan, jadi diberi tim inti, manajer (restok otomatis) dan stok setahun
      U.timAwal(45); U.rekrut(U.karBaru(2, 50));
      b.prod.forEach((p, i) => { p.st = U.minta(i, true); p.ac = U.modalUnit(i) });
    }
  };
  // tim awal cukup untuk ±60% perkiraan permintaan (minimal 2, maksimal separuh kuota)
  U.timAwal = sk => {
    const j = U.J(), pot = j.produk.reduce((a, p, i) => a + U.minta(i, true) * U.harga(i), 0), capR = (j.peran[0][1] + j.peran[1][1]) / 2 * (.6 + sk / 100) * U.ep();
    const n = Math.max(2, Math.min(Math.floor(j.maks / 2), Math.ceil(pot * .6 / capR)));
    for (let k = 0; k < n; k++) U.rekrut(U.karBaru(k % 2, sk));
  };
  U.buka = (t, lok, nama) => {
    const j = D().jenis[t];
    S().biz = { t, n: j.n, nama, lok, cab: 1, rep: 45, aw: 15, up: [], org: {}, kar: [], hist: [], cur: {}, ft: S().age, val: j.modal, prod: j.produk.map(() => ({ pm: 1, st: 0, d: 0, s: 0, ac: 0 })) };
    U.fix();
    U.timAwal(R(25, 40));
    S().biz.prod.forEach((p, i) => { p.st = Math.round(U.minta(i, true) * .4); p.ac = U.modalUnit(i) }); // modal sudah termasuk stok awal
  };
  // manajer membeli stok sampai perkiraan permintaan (sebisa uang yang ada)
  U.restokMgr = () => {
    let tot = 0; if (!U.kar().some(p => p.uR === 2)) return 0;
    B().prod.forEach((p, i) => { const c = U.modalUnit(i); let q = Math.max(0, Math.round(U.minta(i, true) * 1.05) - p.st); q = Math.min(q, Math.floor(Math.max(0, S().money) / c)); if (q > 0) { beli(i, q); tot += q * c } });
    return tot;
  };
  U.lepasKar = (p, alasan) => {
    const b = B(); b.kar = b.kar.filter(x => x !== p.id);
    if (S().people.includes(p)) { delete p.job; delete p.uR; delete p.uS; delete p.uG; delete p.uM; return }
    delete b.org[p.id];
    if (alasan !== 'pecat' && p.rel >= 70) { p.type = 'Teman'; p.dari = b.nama; S().people.push(p) }
  };
  U.tutup = () => {
    const b = B(); U.kar().forEach(p => U.lepasKar(p, 'tutup'));
    [U.sup(), U.kom()].forEach(p => { if (p && p.rel >= 70) { p.type = 'Teman'; p.dari = b.nama; S().people.push(p) } });
    S().biz = null;
  };

  /* ---------- simulasi akhir tahun ---------- */
  U.tahun = t => {
    const b = B(); if (!b) return; U.fix(); const j = U.J(), ep = U.ep();
    const D0 = b.prod.map((p, i) => U.minta(i)), jual0 = b.prod.map((p, i) => Math.min(D0[i], p.st));
    const potensi = jual0.reduce((a, q, i) => a + q * U.harga(i), 0), kap = U.kapTotal(), f = potensi > kap ? kap / potensi : 1;
    const sold = jual0.map(q => Math.floor(q * f));
    let rev = 0, hpp = 0, rusak = 0;
    b.prod.forEach((p, i) => {
      const ac = p.ac || U.modalUnit(i); rev += sold[i] * U.harga(i); hpp += sold[i] * ac;
      p.st -= sold[i]; const busuk = Math.floor(p.st * j.basi); rusak += busuk * ac; p.st -= busuk; if (!p.st) p.ac = 0;
      p.d = D0[i]; p.s = sold[i];
    });
    if (b.cur.diskon) rev = Math.round(rev * .95);
    const tot = D0.reduce((a, x) => a + x, 0), ratio = tot ? sold.reduce((a, x) => a + x, 0) / tot : 0;
    const ft = U.biayaTetap(), promo = b.cur.promo || 0;
    const sebelum = rev - hpp - rusak - ft.gaji - ft.sewa - ft.util - promo, pajak = Math.max(0, Math.round(sebelum * .1)), laba = sebelum - pajak;
    const kas = rev - ft.gaji - ft.sewa - ft.util - pajak;
    if (kas >= 0) INTI.terima(kas, 'Hasil usaha ' + b.nama, 'usaha'); else { S().money += kas; INTI.catat(kas, 'Rugi operasional ' + b.nama, 'usaha') }
    const rp0 = b.rep, pmR = U.pmRata();
    b.rep = Math.round(cl(b.rep + (tot ? (ratio - .75) * 20 : -8) + (U.kual() - 50) / 12 + (pmR < .95 ? 2 : pmR > 1.3 ? -4 : 0) + (b.cur.rep || 0)));
    b.aw = Math.round(b.aw * .55);
    b.hist.push({ a: S().age, rev, hpp, rusak, gaji: ft.gaji, sewa: ft.sewa, util: ft.util, promo, pajak, laba, ratio: Math.round(ratio * 100), rep: b.rep, sold, dem: D0 });
    if (b.hist.length > 25) b.hist.shift();
    // karyawan
    const sibuk = potensi > kap * 1.2, keluar = [];
    U.kar().forEach(p => {
      p.uS = cl(p.uS + 2); p.uM = Math.round(cl(p.uM + (p.uG - 1) * 60 + (sibuk ? -8 : 2) + (laba > 0 ? 2 : -4) + (50 - p.uM) * .1));
      if (S().people.includes(p)) p.uM = Math.max(p.uM, 30);
      if (p.uM < 20) keluar.push(p);
    });
    keluar.forEach(p => { KS.mem(p, 'Resign dari ' + b.nama + ' karena tidak betah'); U.lepasKar(p, 'resign') });
    // pesaing
    const k = U.kom(); if (k) { k.kstr = cl(k.kstr + 2 + (b.rep > 70 ? 2 : 0) - (b.cur.kerjasama ? 6 : 0), 10, 90); k.kpm = +cl(k.kpm + (b.rep > rp0 ? -.02 : .01), .75, 1.3).toFixed(2) }
    // manajer merestok otomatis
    const restok = U.restokMgr();
    b.cur = {}; b.val = U.hitungNilai();
    t.push(`${b.nama} ${laba >= 0 ? 'untung' : 'rugi'} ${rp(Math.abs(laba))} tahun ini (omzet ${rp(rev)}, ${Math.round(ratio * 100)}% permintaan terlayani). Reputasi ${b.rep}.`);
    if (!tot || sold.every(x => !x)) t.push(`${b.nama} hampir tidak berjualan. Cek stok dan karyawan!`);
    if (f < .8) t.push(`Karyawan ${b.nama} kewalahan, banyak pembeli tidak terlayani.`);
    if (keluar.length) t.push(`${keluar.map(p => p.name).join(', ')} resign dari ${b.nama} karena tidak betah.`);
    if (restok) t.push(`Manajer merestok ${b.nama} senilai ${rp(restok)}.`);
  };
  const beli = (i, q) => { const p = B().prod[i], c = U.modalUnit(i), tot = q * c; p.ac = Math.round(((p.ac || c) * p.st + tot) / (p.st + q)); p.st += q; INTI.bayar(tot, 'Restok ' + U.J().produk[i][0], 'usaha') };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  U.v = r => { U.fix(); const [a, x] = String(r).split(':'); if (a === 'dirikan') return V.dirikan(x); if (!B()) return KS.tab('aset'); (V[a] || V.hub)(x) };
  const back = r => () => KS.open(() => U.v(r));
  const L = () => B().hist[B().hist.length - 1];

  U.pilihNama = 0;
  V.dirikan = t => {
    t = +t; const j = D().jenis[t], nama = D().namaUsaha[t], md = Math.round(j.modal * U.ep());
    let h = `<div class="wcard"><b>${esc(j.n)}</b><p class="sub">Modal pendirian ${rp(md)} · maksimal ${j.maks} karyawan · ${esc(j.stok.toLowerCase())}${j.basi ? ` (${pc(j.basi)} sisa stok rusak tiap akhir tahun)` : ''}</p>` +
      `<div class="sec">Produk</div>` + j.produk.map(p => INTI.baris(esc(p[0]), `${rp(Math.round(p[1] * U.ep()))} → ${rp(Math.round(p[2] * U.ep()))}`)).join('') + `</div>`;
    h += `<div class="sec">Nama usaha</div><div class="seg" data-g="nm">${nama.map((x, i) => `<button data-v="${i}" class="${i === U.pilihNama ? 'on' : ''}">${esc(x)}</button>`).join('')}</div>`;
    h += `<div class="sec">Pilih lokasi</div><p class="sub">Lokasi ramai menaikkan pembeli, tapi sewanya mahal. Setelah buka, isi stok dan atur harga dulu.</p>` +
      j.lok.map((l, i) => act(`buka|${t}|${i}`, j.ic, '#bbf7d0', l[0], `Pengunjung ×${l[1]} · sewa ${rp(Math.round(j.sewa * l[2] * U.ep()))}/th`, rp(md), S().money < md || S().age < 18)).join('');
    KS.sheet('Dirikan ' + j.n, h, ov => ov.querySelectorAll('[data-g=nm] button').forEach(bt => bt.onclick = () => { U.pilihNama = +bt.dataset.v; ov.querySelectorAll('[data-g=nm] button').forEach(x => x.classList.toggle('on', x === bt)) }), () => KS.tab('aset'));
  };

  V.hub = () => {
    const b = B(), j = U.J(), l = L(), ft = U.biayaTetap(), kap = U.kapTotal();
    const pot = b.prod.reduce((a, p, i) => a + Math.min(U.perkiraan(i), p.st) * U.harga(i), 0);
    let h = `<div class="wcard"><b>${esc(b.nama)}</b><p class="sub">${esc(j.n)} · ${esc(U.lok()[0])}${b.cab > 1 ? ` · ${b.cab} cabang` : ''} · berdiri sejak umur ${b.ft}</p>` +
      KS.wbar('Reputasi', b.rep, '#22c55e') + KS.wbar('Kesadaran merek', Math.min(100, b.aw), '#3b82f6') + KS.wbar('Kualitas', U.kual(), '#d4a017') +
      INTI.baris('Laba tahun lalu', l ? (l.laba >= 0 ? '' : '−') + rp(Math.abs(l.laba)) : 'belum ada') + INTI.baris('Nilai usaha', rp(b.val)) +
      INTI.baris('Perkiraan omzet tahun ini', rp(Math.min(pot, kap))) + INTI.baris('Kapasitas layanan karyawan', rp(Math.round(kap))) +
      INTI.baris('Biaya tetap / th', rp(ft.gaji + ft.sewa + ft.util)) + `</div>`;
    const kosong = b.prod.filter(p => !p.st).length;
    if (kosong) h += `<p class="story">⚠️ ${kosong} produk stoknya kosong. Isi di menu Produk & harga${U.kar().some(p => p.uR === 2) ? ' (manajer baru merestok di akhir tahun)' : ''}.</p>`;
    if (pot > kap * 1.1) h += `<p class="story">⚠️ Kapasitas karyawan kurang dari perkiraan permintaan. Rekrut atau latih karyawan.</p>`;
    const qJaga = S().job ? 1 : 3;
    h += `<div class="sec">Operasional</div>` +
      act('jaga', 'house', '#fde68a', 'Jaga toko sendiri', `Kapasitas & reputasi naik · sisa ${INTI.sisa('ujaga', qJaga)}×${S().job ? ' (sibuk kerja kantoran)' : ''}`, null, !INTI.sisa('ujaga', qJaga)) +
      act('riset', 'chart', '#bfdbfe', 'Riset pasar', U.riset() ? 'Sudah: perkiraan akurat & tren terlihat' : 'Perkiraan permintaan jadi akurat, tren tahun ini terlihat', rp(Math.round(j.modal * .01 * U.ep())), U.riset()) +
      act('rapat', 'heart', '#fbcfe8', 'Rapat karyawan', 'Semangat tim naik kalau caranya tepat', null, sudah('rapat') || !U.kar().length);
    h += `<div class="sec">Kelola</div>` +
      nav('produk', j.ic, '#bbf7d0', 'Produk, harga & stok', b.prod.map((p, i) => `${j.produk[i][0]} ${p.st}`).join(' · ')) +
      nav('kar', 'heart', '#fbcfe8', 'Karyawan', `${U.kar().length}/${U.maksKar()} orang · gaji ${rp(ft.gaji)}/th`) +
      nav('promo', 'star', '#fde68a', 'Promosi', `Kesadaran merek ${b.aw} · biaya promosi tahun ini ${rp(b.cur.promo || 0)}`) +
      nav('up', 'chart', '#ddd6fe', 'Peningkatan, cabang & lokasi', `${b.up.length}/${j.up.length} peningkatan · ${b.cab} cabang`) +
      nav('org:' + b.sup, KS.av(U.sup()), '', 'Pemasok: ' + U.sup().name, `${U.sup().usaha} · diskon ${pc(U.diskonSup())}`, U.sup().rel + '%') +
      nav('org:' + b.kom, KS.av(U.kom()), '', 'Pesaing: ' + U.kom().usaha, `${U.kom().name} · kekuatan ${U.kom().kstr}`, U.kom().rel + '%');
    h += `<div class="sec">Laporan</div>` + nav('lap', 'scroll', '#fff', 'Laporan laba-rugi', `${b.hist.length} tahun tercatat`) +
      act('jual', 'money', '#fde68a', 'Jual usaha', 'Karyawan ikut dilepas', rp(b.val));
    KS.sheet(b.nama, h, null, () => KS.tab('aset'));
  };

  V.produk = () => {
    const b = B(), j = U.J(), t = U.tren();
    let h = `<p class="sub">Atur harga dan stok tiap produk. Harga lebih murah menarik lebih banyak pembeli; harga terlalu mahal dibanding reputasi membuat pembeli kabur. ${j.basi ? `Sisa stok ${pc(j.basi)} rusak di akhir tahun, jangan menimbun.` : 'Stok tidak rusak.'}</p>`;
    if (U.riset()) h += `<p class="story">📈 Tren tahun ini: <b>${esc(j.produk[t.up][0])}</b> sedang laris, <b>${esc(j.produk[t.dn][0])}</b> sedang sepi.</p>`;
    h += b.prod.map((p, i) => nav('pr:' + i, j.ic, p.st ? '#bbf7d0' : '#fecaca', j.produk[i][0], `Harga ${rp(U.harga(i))} (${pc(p.pm)}) · stok ${p.st} · perkiraan laku ${U.perkiraan(i)}${U.riset() ? '' : '±'}`, p.s ? `laku ${p.s}` : '')).join('');
    KS.sheet('Produk, harga & stok', h, null, back('hub'));
  };
  V.pr = i => {
    i = +i; const b = B(), j = U.J(), p = b.prod[i], pk = U.perkiraan(i), mu = U.modalUnit(i), hg = U.harga(i);
    let h = `<div class="wcard"><b>${esc(j.produk[i][0])}</b>` + INTI.baris('Harga jual', `${rp(hg)} (${pc(p.pm)} harga pasar)`) + INTI.baris('Modal per unit', rp(mu)) + INTI.baris('Untung per unit', rp(hg - mu)) +
      INTI.baris(j.stok, p.st) + INTI.baris('Perkiraan laku tahun ini', pk + (U.riset() ? ' (hasil riset)' : ' (perkiraan kasar)')) +
      INTI.baris('Tahun lalu', p.d ? `diminta ${p.d}, terjual ${p.s}` : 'belum ada data') + `</div>`;
    h += `<div class="sec">Atur harga</div><p class="sub">Batas wajar dengan reputasimu: sampai ${pc(1 + b.rep / 250)} harga pasar.</p>` +
      PM.map(m => act(`harga|${i}|${m}`, 'money', m === p.pm ? '#fde68a' : '#fff', `${pc(m)} → ${rp(Math.round(j.produk[i][2] * U.ep() * m / 500) * 500)}`, m < 1 ? 'Lebih laris, untung tipis' : m > 1 ? 'Untung tebal, pembeli berkurang' : 'Harga pasar', m === p.pm ? 'dipakai' : '', m === p.pm)).join('');
    h += `<div class="sec">Isi stok</div>` + [[.5, 'Setengah perkiraan'], [1, 'Sesuai perkiraan'], [1.3, 'Lebih banyak (+30%)']].map(([x, t]) => { const q = Math.max(1, Math.round(pk * x) - (x === 1 ? p.st : 0)); return act(`beli|${i}|${q}`, 'cauldron', '#bbf7d0', `${t}: +${q}`, `${rp(mu)}/unit`, rp(q * mu), S().money < q * mu) }).join('');
    KS.sheet(j.produk[i][0], h, null, back('produk'));
  };

  V.kar = () => {
    const b = B(), j = U.J(), ks = U.kar();
    let h = `<p class="sub">Kapasitas tiap karyawan tergantung peran dan keahliannya. Semangat turun kalau gaji di bawah pasar atau kerjanya terlalu berat; di bawah 20 mereka resign di akhir tahun.</p>`;
    h += ks.length ? ks.map(p => nav('org:' + p.id, KS.av(p), '', p.name, `${j.peran[p.uR][0]} · keahlian ${p.uS} · semangat ${p.uM} · ${rp(U.gaji(p))}/th${S().people.includes(p) ? ' · ' + p.type : ''}`, KS.relMood(p.rel)[0])).join('') : '<p class="story">Belum ada karyawan. Tanpa karyawan usaha tidak bisa melayani pembeli.</p>';
    h += `<div class="sec">Tambah karyawan</div>` + nav('calon', 'star', '#bbf7d0', 'Lihat pelamar', `${U.calon().length} pelamar tahun ini`, null, ks.length >= U.maksKar()) +
      nav('kenalan', 'heart', '#fbcfe8', 'Ajak teman atau keluarga', 'Lebih setia, tapi memecat mereka merusak hubungan', null, ks.length >= U.maksKar());
    KS.sheet('Karyawan', h, null, back('hub'));
  };
  U.calon = () => {
    const b = B(); if (!b.calon || b.calon.a !== S().age) {
      const ada = U.kar().some(p => p.uR === 2);
      b.calon = { a: S().age, l: [0, 1, 2, 3].map(k => U.karBaru(k === 3 && !ada ? 2 : k % 2, R(15, 70))) };
    }
    return b.calon.l;
  };
  V.calon = () => {
    const j = U.J();
    let h = `<p class="sub">Pelamar tahun ini. Keahlian tinggi minta gaji lebih tinggi. Sifat memengaruhi cara mereka bekerja sama.</p>`;
    h += U.calon().map((p, i) => act('hire|' + i, KS.av(p), '', `${p.name} · ${j.peran[p.uR][0]}`, `${p.tr} · keahlian ${p.uS} · minta ${rp(U.gaji(p))}/th · ${j.peran[p.uR][3]}`, 'Rekrut', U.kar().length >= U.maksKar() || (p.uR === 2 && U.kar().some(q => q.uR === 2)))).join('') || '<p class="story">Semua pelamar sudah direkrut. Tahun depan ada pelamar baru.</p>';
    KS.sheet('Pelamar', h, null, back('kar'));
  };
  U.kenalanList = () => S().people.filter(p => p.alive && p.age >= 17 && !p.job && p.uR == null && !p.imm && ['Teman', 'Sahabat', 'Adik', 'Kakak', 'Anak', 'Sepupu', 'Pacar', 'Suami', 'Istri'].includes(p.type));
  V.kenalan = () => {
    const j = U.J(), l = U.kenalanList();
    let h = `<p class="sub">Orang terdekat yang sedang tidak bekerja. Mereka mulai sebagai ${esc(j.peran[0][0])}, semangatnya tidak pernah di bawah 30, dan hubungan kalian ikut naik turun.</p>`;
    h += l.length ? l.map(p => act('ajak|' + p.id, KS.av(p), '', `${p.name} (${p.type})`, `Keahlian awal ${25 + Math.round(p.rel / 5)} · hubungan ${p.rel}`, 'Ajak', p.rel < 40 || U.kar().length >= U.maksKar())).join('') : '<p class="story">Tidak ada teman atau keluarga dewasa yang sedang menganggur.</p>';
    KS.sheet('Ajak teman atau keluarga', h, null, back('kar'));
  };

  V.org = id => {
    const p = U.org(id); if (!p) return V.hub();
    const b = B(), j = U.J(), md = KS.relMood(p.rel), sup = id === b.sup, kom = id === b.kom;
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${sup ? 'Pemasok · ' + esc(p.usaha) : kom ? 'Pemilik ' + esc(p.usaha) + ' (pesaing)' : esc(j.peran[p.uR][0]) + ' di ' + esc(b.nama)} · ${p.age} tahun</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>`;
    if (!sup && !kom) h += KS.wbar('Keahlian', p.uS, '#3b82f6') + KS.wbar('Semangat', p.uM, '#22c55e') + INTI.baris('Gaji', `${rp(U.gaji(p))}/th (${pc(p.uG)} pasar)`) + INTI.baris('Kapasitas', rp(Math.round(U.kap(p))) + '/th');
    if (kom) h += INTI.baris('Kekuatan usahanya', p.kstr) + INTI.baris('Harganya', b.cur.pantau ? pc(p.kpm) + ' harga pasar' : '??? (pantau dulu)') + INTI.baris('Hargaku rata-rata', pc(U.pmRata())) + `<p class="story">Kalau hargaku lebih mahal dari dia, pembeli lebih mudah pindah ke tempatnya.</p>`;
    if (sup) h += INTI.baris('Diskon dari hubungan', pc(cl((p.rel - 50) / 1000, -.03, .05))) + INTI.baris('Diskon hasil negosiasi', pc(b.cur.nego || 0)) + INTI.baris('Bonus ilmu (sarjana Bisnis)', pc(U.bonusIlmu()));
    if (!S().people.includes(p)) h += INTI.html('profil', p);
    if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    const o = (x, ic, bg, t, s2, rr, dis) => act(`o|${x}|${id}`, ic, bg, t, s2, rr, dis);
    h += `<div class="sec">Aksi</div>` + o('ngobrol', 'phone', '#bfdbfe', 'Ngobrol', 'Kenal seleranya', null, sudah('no' + id)) + KS.item('hdhPilih', id, 'herb', '#bbf7d0', 'Beri hadiah', 'Pilih sesuai seleranya');
    if (sup) h += o('nego', 'money', '#bbf7d0', 'Negosiasi harga', 'Diskon sampai 6% tahun ini tergantung caramu', null, sudah('nego')) + o('traktir', 'cauldron', '#fed7aa', 'Traktir makan', 'Hubungan naik → diskon permanen', rp(Math.round(300e3 * U.ep())), sudah('tr' + id));
    else if (kom) h += o('pantau', 'mask', '#e5e7eb', 'Pantau usahanya', 'Lihat harga & kekuatannya', null, !!b.cur.pantau) + o('kerjasama', 'ring', '#bbf7d0', 'Ajak kerja sama', `Butuh hubungan 60 · kekuatannya turun`, null, p.rel < 60 || !!b.cur.kerjasama);
    else {
      const sk = Math.round(U.gaji(p) * .2);
      h += o('bonus', 'money', '#bbf7d0', 'Beri bonus', 'Semangat +15', rp(Math.round(U.gaji(p) * .1)), sudah('bo' + id)) +
        o('latih', 'book', '#ddd6fe', 'Kirim pelatihan', 'Keahlian +8', rp(sk), sudah('la' + id) || p.uS >= 100) +
        o('naik', 'chart', '#bbf7d0', 'Naikkan gaji 10%', 'Semangat +10 · gaji naik permanen', null, sudah('ng' + id)) +
        o('turun', 'skull', '#fecaca', 'Potong gaji 10%', 'Hemat, tapi semangat −15', null, sudah('ng' + id) || p.uG <= .6) +
        (p.uR !== 2 ? o('peran', 'star', '#fde68a', 'Pindah ke ' + j.peran[p.uR ? 0 : 1][0], j.peran[p.uR ? 0 : 1][3]) : '') +
        (p.uR !== 2 && !U.kar().some(q => q.uR === 2) ? o('mgr', 'crown', '#fde68a', 'Angkat jadi ' + j.peran[2][0], 'Butuh keahlian 60 · restok otomatis tiap tahun', null, p.uS < 60) : '') +
        o('pecat', 'house', '#fecaca', 'Berhentikan', S().people.includes(p) ? 'Hubungan kalian akan rusak' : 'Dia kecewa');
    }
    KS.sheet(p.name, h, null, back(sup || kom ? 'hub' : 'kar'));
  };

  V.promo = () => {
    const b = B(), j = U.J(), inf = S().people.find(p => p.alive && p.job && /Influencer/.test(p.job) && p.rel >= 60), sub = (S().kanal || {}).subs || 0;
    let h = `<p class="sub">Kesadaran merek menambah pembeli, tapi berkurang hampir separuh tiap tahun. Tiap promosi sekali setahun.</p>` + KS.wbar('Kesadaran merek', Math.min(100, b.aw), '#3b82f6');
    h += D().promosi.map((x, i) => {
      let biaya = Math.round(j.modal * x[1] * U.ep()), ket = x[3], dis = sudah('pr' + i);
      if (i === 1) ket += ` (ketenaranku ${S().fame})`;
      if (i === 3 && inf) { biaya = 0; ket = `Gratis: temanku ${inf.name} mau bantu` }
      if (i === 4) { ket = sub >= 1000 ? `${sub.toLocaleString('id-ID')} pengikut · kesadaran +${Math.min(35, Math.round(sub / 2000))}` : 'Butuh kanal dengan 1.000 pengikut'; dis = dis || sub < 1000 }
      return act('promo|' + i, 'star', '#fde68a', x[0], ket, biaya ? rp(biaya) : 'gratis', dis || S().money < biaya);
    }).join('');
    KS.sheet('Promosi', h, null, back('hub'));
  };
  V.up = () => {
    const b = B(), j = U.J(), l = L(), bc = Math.round(j.modal * .6 * b.cab * U.ep());
    let h = `<div class="sec">Peningkatan</div>` + j.up.map((u, i) => act('up|' + i, 'chart', '#ddd6fe', u[0], b.up.includes(i) ? 'Sudah dimiliki' : u[3], rp(Math.round(u[2] * U.ep())), b.up.includes(i) || S().money < u[2] * U.ep())).join('');
    const syaratCab = b.rep >= 55 && l && l.laba > 0;
    h += `<div class="sec">Cabang (${b.cab}/5)</div><p class="sub">Tiap cabang menambah pembeli ±80%, tapi sewa & utilitas ikut berlipat, perlu karyawan dan stok lebih banyak.</p>` +
      act('cabang', 'house', '#bbf7d0', 'Buka cabang baru', syaratCab ? 'Syarat terpenuhi' : 'Butuh reputasi 55 & laba tahun lalu positif', rp(bc), !syaratCab || b.cab >= 5 || S().money < bc) +
      (b.cab > 1 ? act('tutupcab', 'skull', '#fecaca', 'Tutup satu cabang', 'Dapat kembali 30% biaya buka') : '');
    h += `<div class="sec">Pindah lokasi</div><p class="sub">Biaya pindah ${rp(Math.round(j.modal * .1 * U.ep()))}, reputasi −5. Sekali setahun.</p>` +
      j.lok.map((x, i) => act('pindah|' + i, 'house', i === b.lok ? '#fde68a' : '#fff', x[0], `Pengunjung ×${x[1]} · sewa ${rp(Math.round(j.sewa * x[2] * U.ep()))}/th per cabang`, i === b.lok ? 'sekarang' : '', i === b.lok || sudah('pindah'))).join('');
    KS.sheet('Peningkatan, cabang & lokasi', h, null, back('hub'));
  };
  V.lap = () => {
    const b = B(), j = U.J(), l = L();
    let h = '';
    if (l) {
      const r = (t, v, neg) => INTI.baris(t, (neg && v ? '−' : '') + rp(Math.abs(v)));
      h += `<div class="sec">Laporan laba-rugi · umur ${l.a}</div><div class="wcard">` + r('Pendapatan (omzet)', l.rev) + r('Harga pokok penjualan', l.hpp, 1) + r('Stok rusak / terbuang', l.rusak, 1) + INTI.baris('<b>Laba kotor</b>', rp(l.rev - l.hpp - l.rusak)) +
        r('Gaji karyawan', l.gaji, 1) + r('Sewa tempat', l.sewa, 1) + r('Listrik, air, internet', l.util, 1) + r('Promosi', l.promo, 1) + r('Pajak 10%', l.pajak, 1) +
        INTI.baris('<b>Laba bersih</b>', `<span style="color:${l.laba >= 0 ? 'var(--jade)' : 'var(--red)'}">${l.laba < 0 ? '−' : ''}${rp(Math.abs(l.laba))}</span>`) + `</div>`;
      h += `<div class="sec">Penjualan per produk</div>` + j.produk.map((p, i) => INTI.baris(esc(p[0]), `${l.sold[i]} dari ${l.dem[i]} diminta`)).join('') + INTI.baris('Permintaan terlayani', l.ratio + '%');
    } else h += `<p class="story">Laporan pertama keluar di akhir tahun ini.</p>`;
    h += `<div class="sec">Neraca singkat</div>` + INTI.baris('Nilai stok', rp(U.nilaiStok())) + INTI.baris('Nilai usaha', rp(b.val));
    if (b.hist.length > 1) h += `<div class="sec">Riwayat</div>` + b.hist.slice().reverse().map(x => `<p class="story"><b>Umur ${x.a}</b> · omzet ${rp(x.rev)} · laba ${x.laba < 0 ? '−' : ''}${rp(Math.abs(x.laba))} · reputasi ${x.rep}</p>`).join('');
    KS.sheet('Laporan ' + b.nama, h, null, back('hub'));
  };

  /* ============================================================
     AKSI
     ============================================================ */
  U.a = {
    buka(t, lok) {
      t = +t; const j = D().jenis[t], md = Math.round(j.modal * U.ep());
      if (B()) return KS.toast('Sudah punya usaha'); if (S().age < 18) return KS.toast('Minimal 18 tahun');
      if (!INTI.bayar(md, 'Modal ' + j.n, 'usaha')) return;
      const nama = D().namaUsaha[t][U.pilihNama] || D().namaUsaha[t][0]; U.buka(t, +lok, nama);
      KS.setLast(() => U.v('hub'));
      res(j.ic, '#bbf7d0', `Aku mendirikan ${nama} (${j.n}) di ${j.lok[+lok][0]} dengan modal ${rp(md)}. ${B().kar.length} karyawan pertama sudah direkrut dan modal sudah termasuk stok awal. Cek harga dan tambah stok!`);
    },
    harga(i, m) { B().prod[+i].pm = +m; KS.save(); KS.toast('Harga ' + U.J().produk[+i][0] + ' diubah ke ' + pc(+m)) },
    beli(i, q) { i = +i; q = +q; const c = q * U.modalUnit(i); if (S().money < c) return KS.toast('Uang tidak cukup'); beli(i, q); KS.save(); KS.toast(`+${q} ${U.J().produk[i][0]} (${rp(c)})`) },
    jaga() {
      const q = S().job ? 1 : 3; if (!INTI.kuota('ujaga', q, 'Sudah cukup jaga toko tahun ini')) return;
      KRJ.E.skenario(D().skenario.toko, 2, f => {
        const b = B(), tambah = Math.round(U.J().peran[0][1] * .25 * f); b.cur.jaga = (b.cur.jaga || 0) + tambah; b.cur.rep = (b.cur.rep || 0) + Math.round(f * 2);
        U.kar().forEach(p => p.uM = cl(p.uM + 2)); KS.fx({ hap: -1 });
        res('house', '#fde68a', `Aku turun langsung menjaga ${b.nama}. Hasil ${Math.round(f * 100)}%: kapasitas layanan +${rp(Math.round(tambah * U.ep()))}, karyawan senang melihat bosnya ikut kerja.`);
      });
    },
    riset() {
      const b = B(), c = Math.round(U.J().modal * .01 * U.ep()); if (U.riset()) return;
      if (!INTI.bayar(c, 'Riset pasar ' + b.nama, 'usaha')) return; b.riset = S().age; const t = U.tren(), j = U.J();
      res('chart', '#bfdbfe', `Hasil riset: ${j.produk[t.up][0]} sedang naik daun tahun ini, ${j.produk[t.dn][0]} sedang sepi. Perkiraan permintaan sekarang akurat.`);
    },
    rapat() {
      if (!sekali('rapat')) return;
      KRJ.E.skenario(D().skenario.rapat, 1, f => { const d = Math.round(f * 14) - 4; U.kar().forEach(p => p.uM = cl(p.uM + d)); res('heart', '#fbcfe8', d > 0 ? `Rapat berjalan baik. Semangat semua karyawan +${d}.` : `Rapat malah membuat suasana tegang. Semangat karyawan ${d}.`) });
    },
    hire(i) {
      const b = B(), p = U.calon()[+i]; if (!p) return; if (U.kar().length >= U.maksKar()) return KS.toast('Karyawan sudah penuh');
      b.calon.l.splice(+i, 1); U.rekrut(p); KS.mem(p, 'Mulai bekerja di ' + b.nama);
      const rs = p.uR === 2 ? U.restokMgr() : 0;
      res(KS.av(p), '#bbf7d0', `${p.name} resmi bekerja sebagai ${U.J().peran[p.uR][0]} dengan gaji ${rp(U.gaji(p))}/tahun.` + (rs ? ` Hari pertama dia langsung merestok senilai ${rp(rs)}.` : ''));
    },
    ajak(id) {
      const p = S().people.find(x => x.id === id), b = B(); if (!p || U.kar().length >= U.maksKar()) return;
      if (p.rel < 40) return KS.toast('Hubungan kalian kurang dekat');
      p.uR = 0; p.uS = cl(25 + Math.round(p.rel / 5)); p.uG = .9; p.uM = 70; p.job = U.J().peran[0][0] + ' di ' + b.nama; b.kar.push(p.id); p.rel = cl(p.rel + 5); KS.mem(p, 'Kuajak bekerja di ' + b.nama);
      res(KS.av(p), '#bbf7d0', `${p.name} senang diajak bekerja di ${b.nama}. "Aku nggak akan mengecewakanmu!"`);
    },
    promo(i) {
      i = +i; const b = B(), j = U.J(), x = D().promosi[i]; if (!sekali('pr' + i)) return;
      const inf = S().people.find(p => p.alive && p.job && /Influencer/.test(p.job) && p.rel >= 60);
      let biaya = Math.round(j.modal * x[1] * U.ep()), naik = x[2], t = '';
      if (i === 3 && inf) { biaya = 0; t = ` ${inf.name} mempromosikan ${b.nama} di akunnya.`; inf.rel = cl(inf.rel + 2) }
      if (i === 1) naik = Math.round(naik * (1 + S().fame / 100));
      if (i === 4) { const sub = (S().kanal || {}).subs || 0; if (sub < 1000) { S().done['u:pr4'] = 0; return KS.toast('Butuh 1.000 pengikut') } naik = Math.min(35, Math.round(sub / 2000)); t = ' Penontonku penasaran dan mampir.' }
      if (biaya && !INTI.bayar(biaya, x[0] + ' ' + b.nama, 'usaha')) { S().done['u:pr' + i] = 0; return }
      b.cur.promo = (b.cur.promo || 0) + biaya; b.aw = Math.min(150, b.aw + naik); if (i === 2) { b.cur.rep = (b.cur.rep || 0) + 3; b.cur.diskon = 1 }
      res('star', '#fde68a', `${x[0]} untuk ${b.nama}: kesadaran merek +${naik}.${t}`);
    },
    up(i) {
      i = +i; const b = B(), u = U.J().up[i]; if (b.up.includes(i)) return;
      if (!INTI.bayar(Math.round(u[2] * U.ep()), u[0], 'usaha')) return; b.up.push(i); b.val = U.hitungNilai();
      res('chart', '#ddd6fe', `${b.nama} kini punya ${u[0].toLowerCase()}. ${u[3]}.`);
    },
    cabang() {
      const b = B(), j = U.J(), c = Math.round(j.modal * .6 * b.cab * U.ep()), l = L();
      if (b.cab >= 5 || b.rep < 55 || !l || l.laba <= 0) return KS.toast('Syarat belum terpenuhi');
      if (!INTI.bayar(c, 'Buka cabang ' + b.nama, 'usaha')) return; b.cab++; b.val = U.hitungNilai(); KS.fx({ fame: 1, hap: 5 });
      res('house', '#bbf7d0', `Cabang ke-${b.cab} ${b.nama} resmi dibuka! Jangan lupa tambah karyawan dan stok.`);
    },
    tutupcab() { const b = B(), j = U.J(); if (b.cab <= 1) return; b.cab--; const k = Math.round(j.modal * .6 * b.cab * U.ep() * .3); INTI.terima(k, 'Tutup cabang ' + b.nama, 'usaha'); b.val = U.hitungNilai(); res('skull', '#e5e7eb', `Satu cabang ditutup. Aku mendapat kembali ${rp(k)}.`) },
    pindah(i) { const b = B(), j = U.J(); if (!sekali('pindah')) return; if (!INTI.bayar(Math.round(j.modal * .1 * U.ep()), 'Pindah lokasi', 'usaha')) { S().done['u:pindah'] = 0; return } b.lok = +i; b.rep = cl(b.rep - 5); res('house', '#bbf7d0', `${b.nama} pindah ke ${j.lok[+i][0]}. Beberapa pelanggan lama kehilangan jejak.`) },
    jual() {
      const b = B(), v = b.val;
      kartu(`<div class="pic">${KS.ico('money', '#fde68a')}</div><h2>Jual ${esc(b.nama)}?</h2><p>Pembeli menawar <b>${rp(v)}</b>. Nilai dihitung dari laba rata-rata 3 tahun terakhir, stok, peningkatan, dan cabang.</p><button class="btn" data-a1>Jual</button><button class="btn g" data-a2>Batal</button>`, ov => {
        ov.querySelector('[data-a1]').onclick = () => { KS.close(ov); const n = b.nama; INTI.terima(v, 'Jual usaha ' + n, 'usaha'); U.tutup(); KS.setLast(() => KS.tab('aset')); res('money', '#fde68a', `Aku menjual ${n} seharga ${rp(v)}.`) };
        ov.querySelector('[data-a2]').onclick = () => KS.close(ov);
      });
    },
    o(x, id) {
      const p = U.org(id), b = B(); if (!p) return; let t = '';
      if (x === 'ngobrol') { if (!sekali('no' + id)) return; p.rel = cl(p.rel + 3); if (p.uM != null) p.uM = cl(p.uM + 3); t = `Aku ngobrol santai dengan ${p.name}.` + INTI.pelajari(p) }
      else if (x === 'bonus') { if (sudah('bo' + id)) return; if (!INTI.bayar(Math.round(U.gaji(p) * .1), 'Bonus ' + p.name, 'usaha')) return; S().done['u:bo' + id] = 1; p.uM = cl(p.uM + 15); p.rel = cl(p.rel + 4); t = `${p.name} menerima bonus. "Wah, makasih Bos!"` }
      else if (x === 'latih') { if (sudah('la' + id)) return; if (!INTI.bayar(Math.round(U.gaji(p) * .2), 'Pelatihan ' + p.name, 'usaha')) return; S().done['u:la' + id] = 1; p.uS = cl(p.uS + 8); t = `${p.name} pulang dari pelatihan. Keahliannya jadi ${p.uS}.` }
      else if (x === 'naik') { if (!sekali('ng' + id)) return; p.uG = +(p.uG * 1.1).toFixed(2); p.uM = cl(p.uM + 10); p.rel = cl(p.rel + 5); t = `Gaji ${p.name} naik jadi ${rp(U.gaji(p))}/tahun.` }
      else if (x === 'turun') { if (!sekali('ng' + id)) return; p.uG = +(p.uG * .9).toFixed(2); p.uM = cl(p.uM - 15); p.rel = cl(p.rel - 8); KS.mem(p, 'Gajinya kupotong'); t = `Gaji ${p.name} dipotong jadi ${rp(U.gaji(p))}/tahun. Wajahnya muram.` }
      else if (x === 'peran') { if (p.uR === 2) return; p.uR = p.uR ? 0 : 1; if (S().people.includes(p)) p.job = U.J().peran[p.uR][0] + ' di ' + b.nama; t = `${p.name} sekarang bertugas sebagai ${U.J().peran[p.uR][0]}.` }
      else if (x === 'mgr') { if (p.uS < 60 || U.kar().some(q => q.uR === 2)) return KS.toast('Butuh keahlian 60'); p.uR = 2; p.uG = +(p.uG * 1.2).toFixed(2); p.uM = cl(p.uM + 15); KS.mem(p, 'Diangkat jadi ' + U.J().peran[2][0]); if (S().people.includes(p)) p.job = U.J().peran[2][0] + ' di ' + b.nama; const rs = U.restokMgr(); t = `${p.name} diangkat menjadi ${U.J().peran[2][0]}. Dia merestok otomatis tiap akhir tahun.` + (rs ? ` Hari ini dia langsung belanja stok ${rp(rs)}.` : '') }
      else if (x === 'pecat') { const kel = S().people.includes(p); p.rel = cl(p.rel - (kel ? 25 : 15)); KS.mem(p, 'Kuberhentikan dari ' + b.nama); U.lepasKar(p, 'pecat'); KS.setLast(() => U.v('kar')); t = `${p.name} kuberhentikan.` + (kel ? ' Hubungan kami jadi canggung.' : '') }
      else if (x === 'nego') { if (!sekali('nego')) return; KRJ.E.skenario(D().skenario.nego, 2, f => { b.cur.nego = +(f * .06).toFixed(3); p.rel = cl(p.rel + (f >= .5 ? 3 : -4)); res('money', '#bbf7d0', `Negosiasi selesai. Diskon tambahan ${pc(b.cur.nego)} untuk belanja stok tahun ini.`) }); return }
      else if (x === 'traktir') { if (sudah('tr' + id)) return; if (!INTI.bayar(Math.round(300e3 * U.ep()), 'Traktir ' + p.name, 'makan')) return; S().done['u:tr' + id] = 1; p.rel = cl(p.rel + 6); t = `Aku mentraktir ${p.name}. Diskon langganan kini ${pc(U.diskonSup())}.` }
      else if (x === 'pantau') { b.cur.pantau = 1; t = `${p.usaha} memasang harga sekitar ${pc(p.kpm)} harga pasar. Kekuatan usahanya ${p.kstr}.` + (U.pmRata() > p.kpm + .05 ? ' Hargaku lebih mahal, pembeli bisa pindah ke sana.' : '') }
      else if (x === 'kerjasama') { if (p.rel < 60 || b.cur.kerjasama) return; b.cur.kerjasama = 1; p.kstr = cl(p.kstr - 12, 10, 90); p.rel = cl(p.rel + 3); KS.mem(p, 'Sepakat tidak saling menjatuhkan'); t = `Aku dan ${p.name} sepakat berbagi pasar dan tidak perang harga. Kekuatan pesaing turun jadi ${p.kstr}.` }
      KS.save(); res(KS.av(p), '#fbcfe8', t);
    }
  };
  return U;
})();

INTI.daftar({
  id: 'usaha', dunia: 'fana',
  norm() { USH.fix() },
  tahun(t) { USH.tahun(t) },
  aset() {
    const S = KS.S, b = S.biz;
    if (b) { USH.fix(); const l = b.hist[b.hist.length - 1]; return `<div class="sec">Bisnis</div>` + KS.item('ush', 'hub', USH.J().ic, '#bbf7d0', 'Kelola ' + b.nama, `${b.n} · reputasi ${b.rep}${l ? ' · laba tahun lalu ' + (l.laba < 0 ? '−' : '') + KS.rp(Math.abs(l.laba)) : ''}`, KS.rp(b.val), false, true) }
    return `<div class="sec">Bisnis</div><p class="sub">Dirikan usaha sendiri: atur stok, harga, karyawan, promosi, dan pantau laba-ruginya.</p>` +
      DATA.usaha.jenis.map((j, i) => { const m = Math.round(j.modal * KS.eco().price); return KS.item('bizStart', i, j.ic, '#bbf7d0', 'Dirikan ' + j.n, `${j.produk.map(p => p[0]).join(', ')}`, KS.rp(m), S.age < 18) }).join('');
  },
  cari(id) { const b = KS.S.biz; return b && b.org && b.org[id] || null },
  bukaOrang(id) { const b = KS.S.biz; if (b && b.org && b.org[id]) { KS.open(() => USH.v('org:' + id)); return true } return false },
  profil(p) { return p.uR != null && KS.S.biz ? INTI.baris('Bekerja di', KS.esc(KS.S.biz.nama)) : '' },
  act: {
    ush: r => KS.open(() => USH.v(r)),
    us: v => { const [a, ...x] = v.split('|'); USH.a[a] && USH.a[a](...x) },
    bizStart: i => KS.open(() => USH.v('dirikan:' + i)),
    bizGrow: () => KS.open(() => USH.v('hub')),
    bizSell: () => KS.S.biz && USH.a.jual()
  }
});
