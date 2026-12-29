/* ============================================================
   RUMAH
   Menu: Aset > Tempat tinggal > Ruangan / Perabot / Perawatan / Pindah / Tetangga / Asisten / Properti
   Data disimpan di S.rumah. Rumah milik tetap ada di S.assets (ditandai rid).
   Data: data/rumah.js
   ============================================================ */
window.RMH = (function () {
  const H = {}, D = () => DATA.rumah;
  const S = () => KS.S, G = () => KS.S.rumah;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('rmh', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('rm', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['r:' + k];
  const tandai = k => { S().done['r:' + k] = 1 };
  const ep = () => KS.eco().price;
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const hrg = n => bulat(n * ep());
  const properti = a => !!D().milik[a.n];
  const abadi = () => S().world === 'abadi';

  /* ---------- data & migrasi ---------- */
  const npc = (type, kerja, rel, extra) => { const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru(type, g, R(24, 62), Object.assign({ rel }, extra || {})); p.name = ch(KS.NM[g]) + ' ' + ch(KS.SUR); p.kerja = kerja; return p };
  H.ortuHidup = () => S().people.filter(p => p.alive && /^(Ayah|Ibu)$/.test(p.type));
  H.aset = rid => S().assets.find(a => a.rid === rid);
  H.kunci = () => { const g = G(); return g.tipe === 'milik' ? g.rid : g.tipe === 'sewa' ? 'sw:' + g.sw : 'ortu' };
  const unitBaru = ruang => ({ kond: 80, keb: 70, ruang: Object.assign({}, ruang) });
  H.unit = k => {
    const g = G(); k = k || H.kunci();
    if (!g.unit[k]) {
      const a = H.aset(k), s = k.slice(0, 3) === 'sw:' ? D().sewa.find(x => x[0] === k.slice(3)) : null;
      g.unit[k] = unitBaru(a ? D().milik[a.n][2] : s ? s[5] : { kamar: 1, dapur: 1, mandi: 1, tamu: 1 });
    }
    return g.unit[k];
  };
  // info tempat tinggal sekarang: nama, lingkungan, daya tampung perabot, nyaman dasar
  H.info = () => {
    const g = G();
    if (g.tipe === 'milik') { const a = H.aset(g.rid), m = D().milik[a.n]; return { n: a.n, l: m[0], cap: m[1], dasar: m[3], ic: a.k } }
    if (g.tipe === 'sewa') { const s = D().sewa.find(x => x[0] === g.sw); return { n: s[1], l: s[3], cap: s[4], dasar: s[6], ic: 'house' } }
    const f = Math.min(3, S().fam || 0); return { n: 'Rumah orang tua', l: D().ortu[0][f], cap: 5, dasar: D().ortu[1][f], ic: 'house' };
  };
  H.fix = () => {
    const st = S(); if (!st) return; let g = st.rumah;
    st.assets.forEach(a => { if (properti(a) && !a.rid) a.rid = Math.random().toString(36).slice(2, 9) });
    if (!g) g = st.rumah = {};
    if (!g.unit) g.unit = {}; if (!g.perabot) g.perabot = []; if (!g.jasa) g.jasa = {}; if (!g.tet) g.tet = []; if (!g.asur) g.asur = {}; if (!g.disewa) g.disewa = {}; if (!g.hist) g.hist = []; if (g.tunggak == null) g.tunggak = 0;
    const milik = st.assets.filter(properti);
    if (!g.tipe) {
      if (st.age >= 18 && milik.length) { g.tipe = 'milik'; g.rid = milik.slice().sort((a, b) => b.val - a.val)[0].rid }
      else if (st.age < 18 || H.ortuHidup().length) g.tipe = 'ortu';
      else { g.tipe = 'sewa'; g.sw = 'kos' }
    }
    // rumah yang dijual, disita, atau terbakar: pindah ke tempat lain
    if (g.tipe === 'milik' && !H.aset(g.rid)) { if (milik.length) g.rid = milik[0].rid; else H.kembali() }
    Object.keys(g.disewa).forEach(r => { if (!H.aset(r)) delete g.disewa[r] });
    Object.keys(g.asur).forEach(r => { if (!H.aset(r)) delete g.asur[r] });
    Object.keys(g.unit).forEach(k => { if (k !== 'ortu' && k.slice(0, 3) !== 'sw:' && !H.aset(k)) delete g.unit[k] });
    if (g.tipe === 'sewa' && !g.pemilik) g.pemilik = npc('Pemilik kontrakan', 'Pemilik ' + H.info().n, 50);
    H.warga();
  };
  H.kembali = () => { const g = G(); if (H.ortuHidup().length || S().age < 18) g.tipe = 'ortu'; else { g.tipe = 'sewa'; g.sw = 'kos'; g.pemilik = null } g.tunggak = 0 };
  // tetangga mengikuti tempat tinggal; yang akrab tetap jadi teman setelah pindah
  H.warga = () => {
    const g = G(), k = H.kunci(); if (g.tetK === k && g.tet.length) return;
    g.tet.forEach(p => { if (p.rel >= 70 && p.alive !== false) { p.type = 'Teman'; p.job = p.job || p.kerja; if (!S().people.includes(p)) S().people.push(p) } });
    const L = D().lingkungan[H.info().l], kj = L[2].slice(); g.tet = [];
    for (let i = 0; i < L[3]; i++) { const x = kj.splice(R(0, kj.length - 1), 1)[0]; const p = npc('Tetangga', x, R(35, 55)); p.bising = i === 0 ? 1 : 0; g.tet.push(p) }
    g.tetK = k;
  };
  H.cari = id => { const g = S() && S().rumah; if (!g || !g.tet) return null; return [...g.tet, ...Object.values(g.jasa), ...Object.values(g.disewa), g.pemilik].find(p => p && p.id === id) || null };

  /* ---------- hitungan ---------- */
  const pbt = id => D().perabot.find(x => x[0] === id);
  H.lv = r => H.unit().ruang[r] || 0;
  // perabot yang terpakai: ruangnya ada dan muat di daya tampung
  H.pakai = () => G().perabot.filter(id => { const p = pbt(id); return p && (!p[4] || H.lv(p[4])) }).slice(0, H.info().cap);
  H.efek = e => H.pakai().filter(id => pbt(id)[5] === e).length;
  H.rinci = () => {
    const i = H.info(), u = H.unit(), g = G();
    return [['Tempat dasar', i.dasar], ['Lingkungan', D().lingkungan[i.l][4]],
      ['Ruangan', Object.values(u.ruang).reduce((a, x) => a + x, 0) * 2], ['Perabot', Math.min(26, Math.round(H.pakai().reduce((a, id) => a + pbt(id)[3], 0) * .4))],
      ['Kondisi bangunan', Math.round((u.kond - 60) / 4)], ['Kebersihan', Math.round((u.keb - 60) / 4)],
      ['Tetangga bising', -5 * g.tet.filter(p => p.bising).length], ['Kerukunan', g.tet.length ? Math.round((g.tet.reduce((a, p) => a + p.rel, 0) / g.tet.length - 50) / 8) : 0]];
  };
  H.nyaman = () => Math.round(cl(H.rinci().reduce((a, x) => a + x[1], 0), 0, 100));
  H.gelar = n => n >= 80 ? ['Istana impian', '#22c55e'] : n >= 60 ? ['Nyaman', '#3b82f6'] : n >= 40 ? ['Lumayan', '#d4a017'] : ['Kurang nyaman', '#ef4444'];
  const aktif = () => { const st = S(); return st && st.rumah && st.rumah.tipe && !abadi() && !st.jail && (st.rumah.tipe !== 'milik' || H.aset(st.rumah.rid)) };
  H.qiK = () => aktif() ? 1 + H.lv('latih') * .04 + H.efek('qi') * .02 + H.efek('qi2') * .12 : 1;
  H.hidupK = () => aktif() ? (G().tipe === 'ortu' ? .7 : 1) * (1 - H.lv('dapur') * .04 - H.efek('hidup') * .03) : 1;
  H.nilai = () => G().tipe === 'milik' ? H.aset(G().rid).val : 0;
  H.biayaTukang = () => { const k = 100 - H.unit().kond; return Math.max(hrg(5e5), bulat((G().tipe === 'milik' ? H.nilai() * .04 : 30e6 * ep()) * k / 100)) };
  H.biayaRuang = r => { const x = D().ruang.find(z => z[0] === r), lv = H.lv(r); return lv >= 3 ? 0 : hrg(x[4][lv] * (H.info().l === 'elite' ? 1.5 : 1) * (S().done['r:diskon'] ? .85 : 1)) };
  H.hargaP = p => Math.round(hrg(p[2]) * (window.BLJ ? BLJ.k('furnitur') : 1));
  H.sewaTh = id => hrg(D().sewa.find(x => x[0] === id)[2]);
  const potong = (n, ket) => window.UANG && S().uang ? UANG.debet(n, ket, 'rumah') : (S().money >= n ? (S().money -= n, INTI.catat(-n, ket, 'rumah'), true) : false);

  /* ---------- akhir tahun ---------- */
  H.tahun = t => {
    H.fix(); const st = S(), g = G(); if (abadi() || st.jail) return;
    const u = H.unit(), n = H.nyaman(), dewasa = st.age >= 18;
    // dampak rumah ke diriku
    const hap = Math.round((n - 50) / 10) + (H.lv('taman') ? H.lv('taman') : 0) + Math.min(2, H.efek('hap')), hea = H.lv('kamar') - 1 + Math.min(2, H.efek('hea')) - (u.kond < 35 ? 3 : 0) - (u.keb < 25 ? 2 : 0);
    KS.fx({ hap, hea, sma: H.efek('sma') });
    if (st.job) st.job.perf = cl(st.job.perf + H.lv('kerja') * 2 + H.efek('perf') * 2);
    if (st.sk) { if (H.efek('game')) st.sk.game = cl((st.sk.game || 0) + 2); if (H.efek('music')) st.sk.music = cl((st.sk.music || 0) + 2) }
    if (u.kond < 35) t.push('Atap rumah bocor dan dindingnya lembap. Aku jadi gampang sakit.');
    if (u.keb < 25) t.push('Rumahku kotor sekali. Kecoak mulai betah.');
    if (n >= 80) t.push('Pulang ke rumah selalu jadi bagian terbaik hariku.');
    if (g.tipe === 'ortu' && st.age >= 27) { KS.fx({ hap: -2 }); t.push('Keluarga besar mulai bertanya kapan aku punya rumah sendiri.') }
    g.hist.push({ a: st.age, n }); if (g.hist.length > 30) g.hist.shift();
    // sewa tahun depan
    if (g.tipe === 'sewa' && dewasa) {
      const s = H.sewaTh(g.sw);
      if (potong(s, 'Sewa ' + H.info().n)) { g.tunggak = 0; g.pemilik.rel = cl(g.pemilik.rel + 2) }
      else {
        g.tunggak++; g.pemilik.rel = cl(g.pemilik.rel - 15);
        if (g.tunggak >= 2) { const lama = H.info().n; KS.fx({ hap: -12 }); H.kembali(); t.push(`Aku diusir dari ${lama} karena dua tahun menunggak sewa. Sekarang aku tinggal di ${H.info().n}.`) }
        else t.push(`Aku menunggak sewa ${H.info().n}. Kalau tahun depan masih menunggak, aku diusir.`);
      }
    }
    // asisten
    D().jasa.forEach(([k, nm, gaji]) => { const p = g.jasa[k]; if (!p) return; const b = hrg(gaji); if (potong(b, 'Gaji ' + p.name)) p.rel = cl(p.rel + 1); else { delete g.jasa[k]; t.push(`${p.name} berhenti karena gajinya tidak kubayar.`) } });
    // asuransi dan rumah yang disewakan
    Object.keys(g.asur).forEach(r => { const a = H.aset(r), b = bulat(a.val * D().asuransi); if (!potong(b, 'Premi asuransi ' + a.n)) { delete g.asur[r]; t.push(`Asuransi ${a.n} berhenti karena premi tidak dibayar.`) } });
    Object.entries(g.disewa).forEach(([r, p]) => {
      const a = H.aset(r), v = H.unit(r), b = H.sewaMasuk(r);
      if (p.rel >= 30) { INTI.terima(b, 'Sewa dari ' + p.name, 'rumah'); t.push(`${p.name} membayar sewa ${a.n} ${rp(b)}.`) } else { p.utang = (p.utang || 0) + b; t.push(`${p.name} menunggak sewa ${a.n}.`) }
      if (v.kond < 45) p.rel = cl(p.rel - 12);
    });
    // rumah menua
    st.assets.filter(properti).forEach(a => { const v = H.unit(a.rid); if (a.rid !== g.rid || g.tipe !== 'milik') v.kond = cl(v.kond - (g.disewa[a.rid] ? 7 : 4)); a.val = Math.round(a.val * (1 + (v.kond - 70) / 1200)) });
    const w = H.unit(); w.kond = cl(w.kond - (g.jasa.kebun ? 3 : 6)); w.keb = g.jasa.art ? Math.max(w.keb, 90) : cl(w.keb - 35 + H.lv('mandi') * 6);
    if (g.tipe === 'ortu') { w.kond = Math.max(w.kond, 55); w.keb = Math.max(w.keb, 45) }
    g.tet.forEach(p => { p.age++; if (p.rel > 50) p.rel--; });
    [...Object.values(g.jasa), ...Object.values(g.disewa), g.pemilik].forEach(p => { if (p) p.age++ });
    H.fix();
  };
  H.sewaMasuk = r => bulat(H.aset(r).val * D().sewakan * H.unit(r).kond / 100);
  // dipanggil peristiwa kebakaran lama: mengembalikan kalimat klaim asuransi
  H.terbakar = a => { const g = S().rumah; if (!g || !a.rid) return ''; const ok = g.asur && g.asur[a.rid]; let s = ''; if (ok) { const b = Math.round(a.val * .8); INTI.terima(b, 'Klaim asuransi ' + a.n, 'rumah'); s = ` Untung ada asuransi. Aku menerima ${rp(b)}.` } H.fix(); return s };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  H.v = r => { H.fix(); const [a, x] = String(r).split(':'); (V[a] || V.hub)(x) };
  const back = r => () => KS.open(() => H.v(r));
  const tanda = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);

  V.hub = () => {
    const g = G(), i = H.info(), u = H.unit(), n = H.nyaman(), gl = H.gelar(n), L = D().lingkungan[i.l], st = S(), lain = st.assets.filter(properti).length;
    let h = `<div class="wcard"><b>${esc(i.n)}</b><p class="sub">${L[0]} · ${L[1]}</p>` + KS.wbar(`Kenyamanan <span style="color:${gl[1]}">${gl[0]}</span>`, n, gl[1]) + KS.wbar('Kondisi bangunan', Math.round(u.kond), '#d97706') + KS.wbar('Kebersihan', Math.round(u.keb), '#22c55e') +
      INTI.baris('Status', g.tipe === 'milik' ? 'Milik sendiri' : g.tipe === 'sewa' ? `Sewa ${rp(H.sewaTh(g.sw))}/tahun` : 'Menumpang orang tua') + (g.tunggak ? INTI.baris('Tunggakan', g.tunggak + ' tahun') : '') + `</div>`;
    h += `<div class="sec">Rumahku</div>` + nav('ruang', 'house', '#fde68a', 'Ruangan & renovasi', Object.keys(u.ruang).length + ' ruangan') +
      nav('perabot', 'gate', '#fed7aa', 'Perabot', `${H.pakai().length}/${i.cap} terpasang`) + nav('rawat', 'fist', '#bbf7d0', 'Perawatan', u.kond < 45 || u.keb < 40 ? 'Rumah perlu diurus' : 'Bersihkan, perbaiki, periksa kenyamanan', null, false, u.kond < 45 || u.keb < 40) +
      nav('pesta', 'music', '#fbcfe8', 'Adakan acara di rumah', sudah('pesta') ? 'Sudah tahun ini' : 'Undang tetangga dan teman');
    h += `<div class="sec">Orang di sekitar</div>` + nav('tet', 'heart', '#fbcfe8', 'Tetangga', g.tet.map(p => p.name.split(' ')[0]).join(', ')) +
      nav('jasa', 'herb', '#bbf7d0', 'Asisten rumah', Object.keys(g.jasa).length ? Object.values(g.jasa).map(p => p.name).join(', ') : 'Belum ada') +
      (g.tipe === 'sewa' ? nav('org:' + g.pemilik.id, KS.av(g.pemilik), '', g.pemilik.name, 'Pemilik ' + i.n, KS.relMood(g.pemilik.rel)[0]) : '');
    h += `<div class="sec">Tempat lain</div>` + nav('pindah', 'plane', '#bae6fd', 'Pindah rumah', st.age < 18 ? 'Bisa mulai umur 18' : 'Sewa, beli, atau pulang ke orang tua', null, st.age < 18) +
      nav('prop', 'chart', '#ddd6fe', 'Properti milikku', lain ? `${lain} properti · asuransi & sewakan` : 'Belum punya properti');
    if (g.hist.length) h += `<div class="sec">Riwayat kenyamanan</div><p class="story">${g.hist.slice(-8).map(x => `Umur ${x.a}: ${x.n}`).join(' · ')}</p>`;
    KS.sheet('Tempat tinggal', h, null, () => KS.tab('aset'));
  };

  V.ruang = () => {
    const g = G(), milik = g.tipe === 'milik';
    let h = `<p class="sub">${milik ? 'Renovasi menaikkan efek ruangan dan nilai jual rumah. Satu renovasi per tahun.' : 'Hanya rumah milik sendiri yang bisa direnovasi.'}</p>`;
    if (milik) h += act('tawar', 'dice', '#fde68a', 'Hitung kebutuhan bersama kontraktor', sudah('diskon') ? 'Diskon 15% sudah didapat' : 'Jawab 3 hitungan luas, minimal 2 benar untuk diskon 15%', null, sudah('tawar') || sudah('renov'));
    h += D().ruang.map(x => { const lv = H.lv(x[0]); return nav('rg:' + x[0], x[2], lv ? '#bbf7d0' : '#fff', x[1], `${D().tingkat[lv]} · ${x[3]}`, milik && lv < 3 ? rp(H.biayaRuang(x[0])) : null) }).join('');
    KS.sheet('Ruangan & renovasi', h, null, back('hub'));
  };
  V.rg = r => {
    const x = D().ruang.find(z => z[0] === r), lv = H.lv(r), b = H.biayaRuang(r), milik = G().tipe === 'milik', isi = H.pakai().filter(id => pbt(id)[4] === r);
    let h = `<div class="wcard"><b>${x[1]}</b>` + INTI.baris('Tingkat', `${D().tingkat[lv]} (${lv}/3)`) + INTI.baris('Efek', x[3]) + INTI.baris('Perabot di sini', isi.length ? isi.map(id => pbt(id)[1]).join(', ') : '-') + `</div>`;
    h += lv >= 3 ? '<p class="story">Ruangan ini sudah semewah mungkin.</p>' : act('renov|' + r, 'house', '#fde68a', lv ? `Tingkatkan ke ${D().tingkat[lv + 1]}` : `Bangun ${x[1].toLowerCase()}`, !milik ? 'Harus rumah milik sendiri' : sudah('renov') ? 'Tukang baru bisa datang lagi tahun depan' : `Nilai rumah naik ${rp(Math.round(b * .7))}`, rp(b), !milik || sudah('renov') || S().money < b);
    KS.sheet(x[1], h, null, back('ruang'));
  };
  V.perabot = () => {
    const g = G(), i = H.info(), pk = H.pakai();
    let h = INTI.baris('Terpasang', `${pk.length}/${i.cap}`) + `<p class="sub">Makin tinggi kelas perabot, makin nyaman rumahnya. Perabot ikut pindah bersamaku. Yang tidak muat atau tidak ada ruangannya disimpan di gudang.</p>`;
    h += `<div class="sec">Punyaku</div>` + (g.perabot.length ? g.perabot.map(id => { const p = pbt(id); return act('jualp|' + id, p[7], pk.includes(id) ? '#bbf7d0' : '#e5e7eb', p[1], `${pk.includes(id) ? 'Terpasang' : 'Di gudang'} · kelas ${p[3]}${p[6] ? ' · ' + p[6] : ''}`, 'Jual ' + rp(hrg(p[2] * .5))) }).join('') : '<p class="story">Belum punya perabot sendiri.</p>');
    h += `<div class="sec">Toko perabot</div>` + D().perabot.filter(p => !g.perabot.includes(p[0])).map(p => { const no = p[4] && !H.lv(p[4]), b = H.hargaP(p); return act('beli|' + p[0], p[7], '#fff', p[1], `Kelas ${p[3]}${p[6] ? ' · ' + p[6] : ''}${no ? ' · butuh ' + D().ruang.find(z => z[0] === p[4])[1].toLowerCase() : ''}`, rp(b), no || S().money < b) }).join('');
    KS.sheet('Perabot', h, null, back('hub'));
  };
  V.rawat = () => {
    const g = G(), u = H.unit(), sisa = INTI.sisa('bersih', 3), pinjam = g.tet.some(p => p.rel >= 60);
    let h = `<div class="wcard"><b>Kenapa nyaman ${H.nyaman()}?</b>` + H.rinci().map(x => INTI.baris(x[0], tanda(x[1]))).join('') + `</div><div class="sec">Kebersihan (${Math.round(u.keb)})</div>` +
      act('bersih', 'herb', '#bbf7d0', 'Bersih-bersih sendiri', `Kebersihan +25 · bahagia −1 · sisa ${sisa}×`, 'Gratis', !sisa || u.keb >= 100) + act('jasabersih', 'star', '#bfdbfe', 'Panggil jasa kebersihan', 'Bersih total', rp(hrg(1.5e6)), u.keb >= 98 || S().money < hrg(1.5e6));
    h += `<div class="sec">Bangunan (${Math.round(u.kond)})</div>` + act('sendiri', 'fist', '#fde68a', 'Perbaiki sendiri', `3 soal hitungan bahan. Makin banyak benar makin rapi${pinjam ? ' · tetangga meminjamkan alat, hasil +5' : ''}`, rp(hrg(2e6)), sudah('sendiri') || u.kond >= 98 || S().money < hrg(2e6)) +
      (g.tipe === 'sewa' ? act('lapor', 'phone', '#bfdbfe', 'Lapor ke pemilik', g.pemilik.rel >= 45 ? `${g.pemilik.name} akan memperbaikinya` : 'Hubungan kurang baik, kemungkinan ditolak (butuh 45)', 'Gratis', sudah('lapor') || u.kond >= 90) : '') +
      act('tukang', 'house', '#fed7aa', 'Panggil tukang', 'Kondisi kembali ke 95', rp(H.biayaTukang()), u.kond >= 90 || S().money < H.biayaTukang());
    KS.sheet('Perawatan', h, null, back('hub'));
  };
  const ACARA = [['makan', 'Makan malam kecil', 2e6, 5, 2, 0], ['arisan', 'Arisan warga', 4e6, 8, 3, 0], ['pesta', 'Pesta besar', 25e6, 12, 7, 2]];
  V.pesta = () => {
    const n = H.nyaman();
    let h = `<p class="sub">Satu acara per tahun. Hasilnya tergantung kenyamanan rumah (${n}) dan tingkat ruang tamu (${H.lv('tamu')}). Rumah yang kotor bikin tamu ilfil.</p>`;
    h += ACARA.map(x => act('acara|' + x[0], 'music', '#fbcfe8', x[1], `Hubungan tetangga & teman sekitar +${H.hasilAcara(x)}${x[5] ? ' · ketenaran +' + x[5] : ''} · kebersihan −30`, rp(hrg(x[2])), sudah('pesta') || S().age < 13 || S().money < hrg(x[2]))).join('');
    KS.sheet('Acara di rumah', h, null, back('hub'));
  };
  H.hasilAcara = x => H.unit().keb < 35 ? -3 : Math.max(1, Math.round(x[3] * (.4 + H.nyaman() / 100) + H.lv('tamu')));

  V.pindah = () => {
    const g = G(), st = S(), has = window.UANG ? UANG.hasil() : 0, biaya = hrg(2e6);
    let h = `<p class="sub">Ongkos pindahan ${rp(biaya)}. Sewa tahun pertama dibayar di depan. Tetangga yang akrab tetap jadi teman.</p><div class="sec">Sewa</div>`;
    h += D().sewa.map(s => { const c = H.sewaTh(s[0]), ini = g.tipe === 'sewa' && g.sw === s[0], bisa = c <= has * .5 || st.money >= c * 3; return act('sewa|' + s[0], 'house', ini ? '#fde68a' : '#fff', s[1] + (ini ? ' (sekarang)' : ''), `${D().lingkungan[s[3]][0]} · ${s[7]}${bisa ? '' : ' · pemilik minta penghasilan 2× sewa atau uang 3× sewa'}`, rp(c) + '/th', ini || !bisa || st.money < c + biaya) }).join('');
    const ml = st.assets.filter(properti);
    h += `<div class="sec">Properti milikku</div>` + (ml.length ? ml.map(a => { const ini = g.tipe === 'milik' && g.rid === a.rid; return act('milik|' + a.rid, a.k, ini ? '#fde68a' : '#bbf7d0', a.n + (ini ? ' (sekarang)' : ''), g.disewa[a.rid] ? 'Sedang disewakan' : D().lingkungan[D().milik[a.n][0]][0], rp(biaya), ini || !!g.disewa[a.rid] || st.money < biaya) }).join('') : '<p class="story">Belum punya properti.</p>');
    h += (window.UANG ? KS.item('uang', 'aj:kpr', 'temple', '#bfdbfe', 'Beli dengan KPR', 'Uang muka 20%') : '') + act('toko', 'money', '#bbf7d0', 'Beli tunai', 'Lewat agen properti');
    const o = H.ortuHidup(), rel = o.length ? Math.max(...o.map(p => p.rel)) : 0;
    h += `<div class="sec">Keluarga</div>` + act('ortu', 'heart', '#fbcfe8', 'Pulang ke rumah orang tua', !o.length ? 'Orang tua sudah tiada' : rel < 30 ? 'Butuh hubungan 30 dengan Ayah atau Ibu' : 'Tanpa sewa, biaya hidup −30%', rp(biaya), g.tipe === 'ortu' || !o.length || rel < 30 || st.money < biaya);
    KS.sheet('Pindah rumah', h, null, back('hub'));
  };
  V.prop = () => {
    const ml = S().assets.filter(properti), g = G();
    KS.sheet('Properti milikku', ml.length ? ml.map(a => nav('pr:' + a.rid, a.k, '#ddd6fe', a.n, `Nilai ${rp(a.val)} · kondisi ${Math.round(H.unit(a.rid).kond)}${g.tipe === 'milik' && g.rid === a.rid ? ' · kutinggali' : g.disewa[a.rid] ? ' · disewa ' + esc(g.disewa[a.rid].name) : ' · kosong'}${g.asur[a.rid] ? ' · diasuransikan' : ''}`)).join('') : '<p class="story">Belum punya properti. Beli tunai lewat agen properti di menu Belanja, atau pakai KPR dari menu Pindah rumah.</p>', null, back('hub'));
  };
  V.pr = r => {
    const a = H.aset(r), g = G(); if (!a) return V.prop(); const u = H.unit(r), p = g.disewa[r], ini = g.tipe === 'milik' && g.rid === r, premi = bulat(a.val * D().asuransi), bt = Math.max(hrg(5e5), bulat(a.val * .04 * (100 - u.kond) / 100));
    let h = `<div class="wcard"><b>${esc(a.n)}</b>` + KS.wbar('Kondisi', Math.round(u.kond), '#d97706') + INTI.baris('Nilai jual', rp(a.val)) + INTI.baris('Status', ini ? 'Kutinggali' : p ? 'Disewakan' : 'Kosong') + INTI.baris('Potensi sewa', rp(H.sewaMasuk(r)) + '/th') + (a.kpr ? INTI.baris('Jaminan', 'KPR bank') : '') + `</div>`;
    h += act('asur|' + r, 'cross', g.asur[r] ? '#bbf7d0' : '#fff', g.asur[r] ? 'Hentikan asuransi' : 'Asuransikan', 'Mengganti 80% nilai kalau terbakar', rp(premi) + '/th') + act('rapikan|' + r, 'fist', '#fed7aa', 'Perbaiki lewat tukang', 'Kondisi kembali ke 95', rp(bt), u.kond >= 90 || S().money < bt);
    h += `<div class="sec">Sewakan</div>` + (p ? nav('org:' + p.id, KS.av(p), '', p.name, `Penyewa${p.utang ? ' · menunggak ' + rp(p.utang) : ''}`, KS.relMood(p.rel)[0]) : act('sewakan|' + r, 'money', '#bbf7d0', 'Cari penyewa', ini ? 'Aku masih tinggal di sini' : u.kond < 50 ? 'Kondisi minimal 50' : 'Penyewa bayar tiap akhir tahun', rp(H.sewaMasuk(r)) + '/th', ini || u.kond < 50));
    KS.sheet(a.n, h, null, back('prop'));
  };
  V.tet = () => {
    const g = G();
    KS.sheet('Tetangga', `<p class="sub">Tetangga yang rukun menambah kenyamanan. Kalau hubungan sudah 70, mereka tetap berteman walau aku pindah.</p>` + g.tet.map(p => nav('org:' + p.id, KS.av(p), '', p.name, `${p.kerja} · ${p.tr}${p.bising ? ' · sering bising' : ''}`, KS.relMood(p.rel)[0] + ' ' + p.rel + '%')).join('') +
      act('bakti', 'fist', '#bbf7d0', 'Ajak kerja bakti', 'Semua tetangga +4 · kondisi +4 · bahagia −1', 'Gratis', sudah('bakti') || S().age < 10), null, back('hub'));
  };
  V.jasa = () => {
    const g = G(), boleh = G().tipe !== 'ortu';
    KS.sheet('Asisten rumah', (boleh ? '' : '<p class="story">Di rumah orang tua, semua dikerjakan bersama. Asisten bisa disewa setelah punya tempat sendiri.</p>') + D().jasa.map(([k, n, gaji, d, ic]) => { const p = g.jasa[k]; return p ? nav('org:' + p.id, KS.av(p), '', p.name, `${n} · ${rp(hrg(gaji))}/th`, KS.relMood(p.rel)[0]) : act('sewajasa|' + k, ic, '#fff', 'Cari ' + n.toLowerCase(), d, rp(hrg(gaji)) + '/th', !boleh) }).join(''), null, back('hub'));
  };
  V.org = id => {
    const p = H.cari(id), g = G(); if (!p) return V.hub(); const md = KS.relMood(p.rel), tet = g.tet.includes(p), jk = Object.keys(g.jasa).find(k => g.jasa[k] === p), sr = Object.keys(g.disewa).find(k => g.disewa[k] === p);
    const o = (x, ic, bg, t, s, rr, dis) => act(`o|${x}|${id}`, ic, bg, t, s, rr, dis), kopi = hrg(150e3);
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.kerja)} · ${p.age} tahun · ${p.tr}</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` + INTI.html('profil', p);
    if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    h += `<div class="sec">Aksi</div>` + o('sapa', 'phone', '#bfdbfe', 'Mengobrol', 'Kenal seleranya · hubungan +3', null, sudah('sp' + id)) + o('masak', 'cauldron', '#fed7aa', 'Antar makanan', `Hubungan +${5 + H.lv('dapur')} (dapur ikut berpengaruh)`, rp(kopi), sudah('ms' + id) || S().money < kopi) + KS.item('hdhPilih', id, 'heart', '#fbcfe8', 'Beri hadiah', 'Pilih sesuai seleranya');
    if (tet) h += o('bantu', 'fist', '#bbf7d0', 'Bantu urusannya', 'Hubungan +7 · karma +1 · sehat −1', null, sudah('bt' + id)) + (p.bising ? o('tegur', 'bolt', '#fecaca', 'Tegur soal bising', `Berhasil kalau hubungan ${H.batasTegur(p)}+`, null, sudah('tg' + id)) : '');
    if (jk) h += o('bonus', 'money', '#bbf7d0', 'Beri bonus', 'Hubungan +10', rp(hrg(2e6)), sudah('bn' + id) || S().money < hrg(2e6)) + o('pecat', 'skull', '#e5e7eb', 'Akhiri kerja sama', 'Dia berhenti bekerja di sini');
    if (sr) h += (p.utang ? o('tagih', 'money', '#fde68a', 'Tagih tunggakan', 'Tegas atau baik, penyewa membayar sesuai hubungan', rp(p.utang), sudah('th' + id)) : '') + o('usir', 'skull', '#fecaca', 'Akhiri sewa', p.utang ? 'Tunggakan dianggap hilang' : 'Rumah jadi kosong lagi');
    KS.sheet(p.name, h, null, back(tet ? 'tet' : jk ? 'jasa' : sr ? 'pr:' + sr : 'hub'));
  };
  H.batasTegur = p => p.tr === 'Pemarah' ? 65 : p.tr === 'Bijak' || p.tr === 'Penyayang' ? 40 : 52;

  /* ============================================================
     AKSI
     ============================================================ */
  const kePindah = (ubah, teks, ic) => { const g = G(); if (!INTI.bayar(hrg(2e6), 'Ongkos pindahan', 'rumah')) return; ubah(g); g.tunggak = 0; H.fix(); KS.setLast(() => H.v('hub')); const o = g.tet[0]; res(ic || 'house', '#bae6fd', teks + ` Tetangga pertamaku yang menyapa adalah ${o.name}, ${o.kerja.toLowerCase()}.`) };
  H.a = {
    tawar() { if (sudah('tawar')) return; tandai('tawar'); INTI.kuis({ judul: 'Hitung bersama kontraktor', topik: 'luas', n: 3, akhir: b => { if (b >= 2) tandai('diskon'); res('dice', b >= 2 ? '#bbf7d0' : '#fecaca', b >= 2 ? `${b} dari 3 benar. Kontraktor tidak bisa melebihkan harga: diskon 15% untuk renovasi tahun ini.` : `Hanya ${b} benar. Kontraktor tersenyum dan memakai hitungannya sendiri. Tidak ada diskon.`) } }) },
    renov(r) { const b = H.biayaRuang(r), x = D().ruang.find(z => z[0] === r); if (G().tipe !== 'milik' || sudah('renov') || H.lv(r) >= 3 || !INTI.bayar(b, 'Renovasi ' + x[1].toLowerCase(), 'rumah')) return; tandai('renov'); const u = H.unit(); u.ruang[r] = (u.ruang[r] || 0) + 1; u.keb = cl(u.keb - 15); const a = H.aset(G().rid); a.val += Math.round(b * .7); res('house', '#fde68a', `${x[1]} selesai direnovasi jadi ${D().tingkat[u.ruang[r]].toLowerCase()}. Debu di mana-mana, tapi hasilnya memuaskan.`) },
    beli(id) { const p = pbt(id); const b = H.hargaP(p); if (G().perabot.includes(id) || (b > 0 && !INTI.bayar(b, 'Beli ' + p[1].toLowerCase(), 'rumah'))) return; G().perabot.push(id); if (window.BLJ && S().belanja) BLJ.catat('furnitur', p[1], b); res(p[7], '#fed7aa', H.pakai().includes(id) ? `${p[1]} sudah terpasang di rumah.` : `${p[1]} kubeli, tapi rumah sudah penuh. Sementara masuk gudang.`) },
    jualp(id) { const g = G(), p = pbt(id); if (!g.perabot.includes(id)) return; g.perabot = g.perabot.filter(x => x !== id); INTI.terima(hrg(p[2] * .5), 'Jual ' + p[1].toLowerCase(), 'rumah'); res(p[7], '#fde68a', `${p[1]} terjual seharga ${rp(hrg(p[2] * .5))}.`) },
    bersih() { if (!INTI.kuota('bersih', 3, 'Sudah cukup bersih-bersih tahun ini')) return; const u = H.unit(); u.keb = cl(u.keb + 25); KS.fx({ hap: -1 }); if (G().tipe === 'ortu') H.ortuHidup().forEach(p => { p.rel = cl(p.rel + 1) }); res('herb', '#bbf7d0', G().tipe === 'ortu' ? 'Aku membantu membersihkan rumah. Orang tuaku senang.' : 'Menyapu, mengepel, menata ulang. Capek, tapi rumah terasa baru.') },
    jasabersih() { if (!INTI.bayar(hrg(1.5e6), 'Jasa kebersihan', 'rumah')) return; H.unit().keb = 100; res('star', '#bfdbfe', 'Petugas kebersihan datang dan rumah berkilau dalam tiga jam.') },
    sendiri() {
      if (sudah('sendiri') || !INTI.bayar(hrg(2e6), 'Bahan perbaikan', 'rumah')) return; tandai('sendiri');
      INTI.kuis({ judul: 'Hitung bahan', topik: 'luas', n: 3, akhir: b => { const alat = G().tet.find(p => p.rel >= 60), d = (b ? b * 8 : -4) + (alat ? 5 : 0); H.unit().kond = cl(H.unit().kond + d); res('fist', d > 10 ? '#bbf7d0' : '#fde68a', (b === 3 ? 'Ukuranku pas semua. Hasilnya rapi seperti buatan tukang.' : b ? 'Ada potongan yang kurang pas, tapi lumayan.' : 'Hitunganku kacau dan bahan banyak terbuang.') + (alat ? ` ${alat.name} meminjamkan alat.` : '') + ` Kondisi ${tanda(d)}.`) } });
    },
    lapor() { const g = G(), p = g.pemilik; if (g.tipe !== 'sewa' || sudah('lapor')) return; tandai('lapor'); if (p.rel >= 45) { H.unit().kond = cl(H.unit().kond + 30); KS.mem(p, 'Memperbaiki rumah sewaanku'); res(KS.av(p), '#bbf7d0', `${p.name}: "Baik, besok saya kirim tukang." Kondisi +30.`) } else { p.rel = cl(p.rel - 3); res(KS.av(p), '#fecaca', `${p.name}: "Itu tanggung jawab penyewa." Laporanku ditolak.`) } },
    tukang() { const u = H.unit(), b = H.biayaTukang(); if (u.kond >= 90 || !INTI.bayar(b, 'Tukang perbaikan rumah', 'rumah')) return; u.kond = 95; res('house', '#fed7aa', 'Tukang bekerja seminggu. Atap, cat, dan pipa kembali seperti baru.') },
    acara(k) {
      const x = ACARA.find(z => z[0] === k); if (sudah('pesta') || !INTI.bayar(hrg(x[2]), x[1], 'rumah')) return; tandai('pesta'); const d = H.hasilAcara(x), g = G(), tm = S().people.filter(p => p.alive && p.type === 'Teman').slice(0, 6);
      g.tet.forEach(p => { p.rel = cl(p.rel + d); KS.mem(p, (d > 0 ? 'Datang ke ' : 'Kecewa di ') + x[1].toLowerCase() + ' di rumahku') }); tm.forEach(p => { p.rel = cl(p.rel + Math.ceil(d / 2)) }); H.unit().keb = cl(H.unit().keb - 30); KS.fx({ hap: d > 0 ? x[4] : -4, fame: d > 0 ? x[5] : 0 });
      res('music', d > 0 ? '#fbcfe8' : '#fecaca', d > 0 ? `${x[1]} berjalan hangat. ${g.tet.length + tm.length} orang datang dan hubungan kami makin dekat (+${d}).` : 'Rumahku terlalu kotor. Tamu pulang cepat sambil menahan napas.');
    },
    sewa(id) { const s = D().sewa.find(x => x[0] === id), c = H.sewaTh(id), g = G(); if (S().age < 18 || S().money < c + hrg(2e6)) return KS.toast('Uang tidak cukup'); if (g.tipe === 'sewa' && g.sw === id) return; INTI.bayar(c, 'Sewa ' + s[1], 'rumah'); kePindah(g => { g.tipe = 'sewa'; g.sw = id; g.pemilik = null; g.unit['sw:' + id] = unitBaru(s[5]) }, `Aku pindah ke ${s[1].toLowerCase()} di ${D().lingkungan[s[3]][0].toLowerCase()}.`) },
    milik(r) { const a = H.aset(r); if (!a || G().disewa[r]) return; kePindah(g => { g.tipe = 'milik'; g.rid = r }, `Aku pindah ke ${a.n} milikku sendiri.`, a.k) },
    ortu() { if (!H.ortuHidup().length) return; kePindah(g => { g.tipe = 'ortu' }, 'Aku pulang ke rumah orang tua. Kamarku masih sama seperti dulu.') },
    toko() { if (window.BLJ) KS.open(() => BLJ.v('toko:properti')); else KS.tab('aset') },
    asur(r) { const g = G(), a = H.aset(r); if (g.asur[r]) delete g.asur[r]; else g.asur[r] = 1; res('cross', '#bbf7d0', g.asur[r] ? `${a.n} kini diasuransikan. Premi ditarik tiap akhir tahun.` : `Asuransi ${a.n} dihentikan.`) },
    rapikan(r) { const a = H.aset(r), u = H.unit(r), b = Math.max(hrg(5e5), bulat(a.val * .04 * (100 - u.kond) / 100)); if (!INTI.bayar(b, 'Perbaikan ' + a.n, 'rumah')) return; u.kond = 95; const p = G().disewa[r]; if (p) { p.rel = cl(p.rel + 8); KS.mem(p, 'Senang rumah sewanya kuperbaiki') } res('house', '#fed7aa', `${a.n} selesai diperbaiki.` + (p ? ` ${p.name} berterima kasih.` : '')) },
    sewakan(r) { const g = G(), a = H.aset(r); if (g.disewa[r] || (g.tipe === 'milik' && g.rid === r)) return; const p = npc('Penyewa', 'Penyewa ' + a.n, R(45, 60)); g.disewa[r] = p; res(KS.av(p), '#bbf7d0', `${p.name} menyewa ${a.n}. Uang sewa ${rp(H.sewaMasuk(r))} masuk tiap akhir tahun.`) },
    sewajasa(k) { const j = D().jasa.find(x => x[0] === k); if (G().jasa[k] || G().tipe === 'ortu') return; const p = npc('Asisten', j[1], 50); G().jasa[k] = p; if (k === 'art') H.unit().keb = Math.max(90, H.unit().keb); res(KS.av(p), '#bbf7d0', `${p.name} mulai bekerja sebagai ${j[1].toLowerCase()}. Gaji ${rp(hrg(j[2]))} per tahun.`) },
    bakti() { if (sudah('bakti')) return; tandai('bakti'); G().tet.forEach(p => { p.rel = cl(p.rel + 4) }); H.unit().kond = cl(H.unit().kond + 4); KS.fx({ hap: -1, karma: 1 }); res('fist', '#bbf7d0', 'Got dibersihkan, rumput dipangkas, lalu makan gorengan bersama. Lingkungan jadi rapi dan rukun.') },
    o(x, id) {
      const p = H.cari(id), g = G(); if (!p) return; let t = '';
      if (x === 'sapa') { if (sudah('sp' + id)) return; tandai('sp' + id); p.rel = cl(p.rel + 3); t = `Aku mengobrol santai dengan ${p.name}.` + INTI.pelajari(p) }
      else if (x === 'masak') { if (sudah('ms' + id) || !INTI.bayar(hrg(150e3), 'Makanan untuk ' + p.name, 'makan')) return; tandai('ms' + id); p.rel = cl(p.rel + 5 + H.lv('dapur')); KS.mem(p, 'Kuantarkan makanan'); t = `${p.name}: "Wah, repot-repot. Terima kasih!"` }
      else if (x === 'bantu') { if (sudah('bt' + id)) return; tandai('bt' + id); p.rel = cl(p.rel + 7); KS.fx({ karma: 1, hea: -1 }); KS.mem(p, 'Kubantu saat repot'); t = `Aku membantu ${p.name} seharian. Dia tidak akan lupa.` }
      else if (x === 'tegur') { if (sudah('tg' + id)) return; tandai('tg' + id); if (p.rel >= H.batasTegur(p)) { p.bising = 0; KS.mem(p, 'Kutegur baik-baik soal bising'); t = `${p.name} minta maaf dan berjanji lebih tenang. Malamku kembali damai.` } else { p.rel = cl(p.rel - 8); t = `${p.name} tersinggung. "Ini rumahku, terserah aku!" Lebih baik akrab dulu sebelum menegur.` } }
      else if (x === 'bonus') { if (sudah('bn' + id) || !INTI.bayar(hrg(2e6), 'Bonus ' + p.name, 'rumah')) return; tandai('bn' + id); p.rel = cl(p.rel + 10); KS.mem(p, 'Mendapat bonus dariku'); t = `${p.name} tersenyum lebar menerima bonus.` }
      else if (x === 'pecat') { const k = Object.keys(g.jasa).find(k => g.jasa[k] === p); if (!k) return; delete g.jasa[k]; KS.setLast(() => H.v('jasa')); t = `${p.name} berpamitan dan berhenti bekerja.` }
      else if (x === 'tagih') { if (sudah('th' + id) || !p.utang) return; tandai('th' + id); const b = Math.round(p.utang * cl(p.rel + 30, 30, 100) / 100); p.utang -= b; if (p.utang < 1000) p.utang = 0; p.rel = cl(p.rel - 2); INTI.terima(b, 'Tunggakan ' + p.name, 'rumah'); t = `${p.name} membayar ${rp(b)}` + (p.utang ? ` dan masih berutang ${rp(p.utang)}.` : '. Lunas.') }
      else if (x === 'usir') { const r = Object.keys(g.disewa).find(k => g.disewa[k] === p); if (!r) return; delete g.disewa[r]; KS.setLast(() => H.v('pr:' + r)); t = `${p.name} mengemasi barang dan menyerahkan kunci.` }
      res(KS.av(p), '#bfdbfe', t);
    }
  };
  return H;
})();

INTI.daftar({
  id: 'rumah', dunia: 'fana',
  norm() { RMH.fix() },
  tahun(t) { RMH.tahun(t) },
  aset() {
    if (KS.S.world === 'abadi' || KS.S.jail) return ''; RMH.fix(); const i = RMH.info(), n = RMH.nyaman(), u = RMH.unit();
    return `<div class="sec">Tempat tinggal</div>` + KS.item('rmh', 'hub', i.ic, '#fde68a', i.n, `Kenyamanan ${n} (${RMH.gelar(n)[0].toLowerCase()}) · kondisi ${Math.round(u.kond)} · bersih ${Math.round(u.keb)}`, null, false, true);
  },
  cari(id) { return RMH.cari(id) },
  bukaOrang(id) { if (!RMH.cari(id)) return false; KS.open(() => RMH.v('org:' + id)); return true },
  act: {
    rmh: r => KS.open(() => RMH.v(r)),
    rm: v => { const [a, ...x] = v.split('|'); RMH.a[a] && RMH.a[a](...x) }
  }
});
