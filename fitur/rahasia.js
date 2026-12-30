/* ============================================================
   ALAM RAHASIA
   Menu: Kultivasi > Alam rahasia > pilih alam > persimpangan (5-7 ruang) > pulang atau penjaga akhir
   Data di S.rahasia {run, tamat:{indeks:jumlah}}. run = penjelajahan yang sedang berjalan dan selalu tersimpan:
     {i alam, n ruang ke-, m jumlah ruang, pintu:[...], masuk (pintu yang sedang dijalani), hp 0..1, racun, asah, kantong:{st,hb,p}, tetap:[...], cerita}
   Isi pintu ditentukan saat persimpangan dibuat, jadi memuat ulang halaman tidak mengacaknya lagi.
   ============================================================ */
window.RHS = (function () {
  const M = {}, D = () => DATA.rahasia, k = INTI.kit('rhs', 'rh', 'rh:'), { nav, act } = k;
  const S = () => KS.S, C = () => KS.S.cv, G = () => KS.S.rahasia, R = (a, b) => KS.R(a, b), P = x => Math.random() < x, esc = t => KS.esc(t), big = n => KS.big(n), ambil = a => a[Math.floor(Math.random() * a.length)], cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const en = () => FKS.tk('pgm') >= 3 ? 20 : D().energi, AL = i => KS.SECRET[i], DA = i => D().alam[i], U = i => 25 * Math.pow(1.1, AL(i)[1]);
  M.fix = () => {
    const s = S(); if (!s) return; if (!s.rahasia || typeof s.rahasia !== 'object') s.rahasia = {}; const g = s.rahasia; if (!g.tamat || typeof g.tamat !== 'object') g.tamat = {};
    const r = g.run; if (r && !(AL(r.i) && DA(r.i) && Array.isArray(r.pintu) && r.pintu.length && r.pintu.every(p => p && D().pintu[p.t]) && r.kantong && r.kantong.p && r.hp > 0 && r.n < r.m)) g.run = null; else if (!r) g.run = null;
    // data dari file impor bisa berisi hal yang tidak dikenal
    if (g.run) { if (r.pintu.some(p => ('peti' in p || p.t === 'harta') ? !(Array.isArray(p.peti) && p.peti.length === 3 && p.peti.every(Array.isArray)) : p.t === 'segel' ? !D().segel[p.g] : ['musuh', 'pilihan', 'penjaga'].includes(p.t) && !(DATA.tarung.jenis[p.j] && DATA.tarung.kuat[p.el]))) { g.run = null; return } Object.keys(r.kantong.p).forEach(p => { if (!KS.PILL[p] || !(r.kantong.p[p] > 0)) delete r.kantong.p[p] });['st', 'hb'].forEach(x => { if (!(r.kantong[x] >= 0)) r.kantong[x] = 0 });['racun', 'asah'].forEach(x => { if (!(r[x] >= 0)) r[x] = 0 }); if (!Array.isArray(r.tetap)) r.tetap = [] }
  };

  /* ---------- persimpangan ---------- */
  const isi = (r, t) => {
    const a = DA(r.i), o = { t };
    if (t === 'musuh' || t === 'pilihan') { o.j = ambil(a.j); o.el = ambil(DATA.tarung.jenis[o.j].el) } if (t === 'penjaga') { o.j = a.p[1]; o.el = DATA.tarung.jenis[o.j].el[0] } if (t === 'segel') o.g = ambil(['kuis', 'tepat', 'ingat']);
    if (t === 'harta') { o.peti = ['bagus', 'biasa', 'jebakan'].map(x => [x, ambil(D().peti[x])]); for (let i = 2; i > 0; i--) { const j = R(0, i);[o.peti[i], o.peti[j]] = [o.peti[j], o.peti[i]] } } return o;
  };
  const buat = (r, lalu) => {
    if (r.n >= r.m - 1) return r.pintu = [isi(r, 'penjaga')]; const L = [['musuh', 4], ['pilihan', 2], ['segel', 3]]; if (lalu !== 'harta') L.push(['harta', 1.5]); if (r.n > 0 && lalu !== 'istirahat') L.push(['istirahat', 1.6]);
    const o = [ambil(['musuh', 'musuh', 'pilihan', 'segel'])], n = R(2, 3); while (o.length < n) { const s = L.filter(x => !o.includes(x[0])), z = s.reduce((a, b) => a + b[1], 0); let q = Math.random() * z; for (const x of s) { q -= x[1]; if (q <= 0) { o.push(x[0]); break } } } r.pintu = o.map(t => isi(r, t));
  };
  M.lawan = (r, d) => ({ n: d.t === 'penjaga' ? DA(r.i).p[0] : `${DATA.tarung.jenis[d.j].n} ${d.t === 'pilihan' ? 'terpilih' : 'liar'}`, e: Math.round(KS.base(AL(r.i)[1]) * D().kuat[d.t]), o: { jenis: d.j, el: d.el, hp: r.hp, racun: r.racun, kuat: 1 + r.asah } });
  M.baru = i => { const r = { i, n: 0, m: R(5, 7), pintu: [], masuk: null, hp: 1, racun: 0, asah: 0, kantong: { st: 0, hb: 0, p: {} }, tetap: [], cerita: '' }; buat(r, ''); return r };

  /* ---------- hasil ruang (dipakai tombol dan jelajah otomatis) ---------- */
  const kali = r => 1 + D().bonus * r.n;
  const jarah = (r, x, pil) => { const st = Math.max(1, Math.round(U(r.i) * x * kali(r) * (.8 + Math.random() * .4))), hb = R(0, 1) + Math.floor(AL(r.i)[1] / 14); r.kantong.st += st; r.kantong.hb += hb; let t = `+${big(st)} batu roh${hb ? `, +${hb} herba` : ''}`; if (P(pil)) { const s = AL(r.i)[1], p = ambil(s >= 60 ? ['dewa9', 'tembus', 'persik', 'qi'] : s < 10 ? ['qi', 'heal', 'nrg'] : s < 25 ? ['qi', 'tembus', 'cantik', 'heal'] : ['tembus', 'umur', 'qi', 'akar']); r.kantong.p[p] = (r.kantong.p[p] || 0) + 1; t += `, ${KS.PILL[p].n}` } return t + '.' };
  // kitab, pusaka, dan binatang roh langsung jadi milikku, tidak ikut hilang saat kalah
  const langka = (r, a, b, c) => {
    const cv = C(), s = AL(r.i)[1]; let t = ''; const T = KS.TECH;
    if (P(a)) { const g = s < 12 ? 'Bumi' : s < 40 ? 'Langit' : s < 60 ? 'Dewa' : 'Abadi', L = Object.keys(T).filter(x => T[x].g === g && !cv.techs.includes(x)); if (L.length) { const x = ambil(L); cv.techs.push(x); r.tetap.push(T[x].n); t += ` Mendapat kitab ${T[x].n}!` } }
    if (P(b)) { const x = Math.min(KS.ARTS.length - 1, Math.floor(s / 8) + R(0, 1)); if (!cv.arts.includes(x)) { cv.arts.push(x); r.tetap.push(KS.ARTS[x][0]); t += ` Mendapat pusaka ${KS.ARTS[x][0]}!` } }
    if (c && !cv.beast && P(c)) { const n = ambil(KS.BEAST); cv.beast = { n, L: s }; BNT.fix(); r.tetap.push(n); t += ` Menjinakkan ${n}!` } return t;
  };
  const telur = () => { if (!P(.18)) return ''; const e = BNT.telurBaru(); return e ? ` Di sarangnya ada sebutir telur berelemen ${e}!` : '' };
  const potong = (r, f) => { const q = r.kantong; q.st = Math.floor(q.st * (1 - f)); q.hb = Math.floor(q.hb * (1 - f)); Object.keys(q.p).forEach(p => { q.p[p] = Array.from({ length: q.p[p] }).filter(() => !P(f)).length; if (!q.p[p]) delete q.p[p] }) };
  const maju = (r, t) => { const d = r.pintu[r.masuk] || {}; r.masuk = null; r.cerita = t; r.n++; if (r.n < r.m) buat(r, d.t) };
  // mengembalikan 'lanjut', 'kalah', 'kabur', atau 'tamat'
  M.usai = (r, B) => {
    const d = r.pintu[r.masuk]; if (B.akhir === 'lose') { potong(r, D().rugi - BNT.penjaga() * .05); return 'kalah' } r.hp = cl(B.a.hp / B.a.mx, .01, 1); r.racun = Math.min(3, B.a.racun);
    if (B.akhir === 'flee') { potong(r, D().kabur); r.masuk = null; r.cerita = 'Aku kabur ke persimpangan. Sebagian isi kantong tercecer.'; return 'kabur' }
    const pn = d.t === 'penjaga'; let t = `${B.n} tumbang. ` + jarah(r, D().batu[d.t], pn ? .3 : d.t === 'pilihan' ? .15 : .04) + (pn ? langka(r, .12, .1, .1) + telur() : ''); maju(r, t); return pn ? 'tamat' : 'lanjut';
  };
  const luka = (r, x) => { r.hp = Math.max(.05, r.hp - x) };
  const tetes = r => { if (r.racun) luka(r, .02 * r.racun) };
  M.segel = (r, f) => { tetes(r); if (f < .34) { luka(r, .15); maju(r, 'Segelnya meledak di wajahku. HP −15%.') } else maju(r, (f > .9 ? 'Segel terbuka sempurna. ' : 'Segel terbuka sebagian. ') + jarah(r, D().batu.segel * f, f > .9 ? .15 : .05)) };
  M.peti = (r, x) => { const p = r.pintu[r.masuk].peti[x]; tetes(r); if (p[0] === 'jebakan') { luka(r, .2); r.racun = Math.min(3, r.racun + 1); maju(r, 'Jebakan! Jarum beracun menancap di lenganku. HP −20%.') } else maju(r, (p[0] === 'bagus' ? 'Peti terbaik di ruangan ini. ' : 'Isinya lumayan. ') + jarah(r, D().batu.harta * (p[0] === 'bagus' ? 1 : .4), p[0] === 'bagus' ? .4 : .1) + (p[0] === 'bagus' ? langka(r, .08, .06) : '')) };
  M.istirahat = (r, x) => { if (x === 'hp') r.hp = Math.min(1, r.hp + .35); else if (x === 'bersih') { r.racun = 0; r.hp = Math.min(1, r.hp + .12) } else r.asah = Math.min(.45, r.asah + .15); if (x !== 'bersih') tetes(r); maju(r, x === 'hp' ? 'Aku bersila sampai napasku tenang. HP +35%.' : x === 'bersih' ? 'Racun kukeluarkan perlahan. HP +12%.' : 'Kuasah jurusku. Serangan +15% sampai pulang.') };
  const cairkan = r => { const q = r.kantong, c = C(); c.stones += q.st; c.herbs += q.hb; Object.keys(q.p).forEach(p => c.pills[p] = (c.pills[p] || 0) + q.p[p]) };
  const daftar = r => { const q = r.kantong; return [`${big(q.st)} batu roh`, q.hb ? `${q.hb} herba` : ''].concat(Object.keys(q.p).map(p => `${q.p[p]} ${KS.PILL[p].n}`)).filter(Boolean).join(', ') };
  // menutup penjelajahan; how: pulang, tamat, kalah
  M.tutup = (r, how) => {
    const g = G(), nm = AL(r.i)[0]; g.run = null; cairkan(r); const tt = r.tetap.length ? ` Juga kubawa pulang: ${r.tetap.join(', ')}.` : '';
    if (how === 'kalah') { KS.fx({ hea: -R(12, 30) }); if (KS.checkDeath()) return null; return ['skull', '#fecaca', `Aku roboh di ${nm} dan merangkak pulang. Yang tersisa di kantong: ${daftar(r)}.${tt}`] }
    const l = Math.round((1 - r.hp) * 10); if (l > 0) KS.fx({ hea: -Math.min(l, Math.max(0, S().hea - 1)) });
    if (how === 'tamat') { g.tamat[r.i] = (g.tamat[r.i] || 0) + 1; KS.fx({ fame: 1 }); FKS.ubah('pgm', 3); return ['gate', '#fde68a', `${nm} kujelajahi sampai habis! ${r.cerita} Total kantong: ${daftar(r)}.${tt}` + KS.addQi(KS.qiGain(.5))] }
    if (!r.n) FKS.ubah('pgm', -2); return ['gate', '#bbf7d0', r.n ? `Aku pulang dari ${nm} setelah ${r.n} ruang. Hasil: ${daftar(r)}.${tt}` : `Aku berbalik di pintu masuk ${nm}.`];
  };
  // jelajah otomatis: hati-hati, menghindari musuh pilihan, pulang saat HP di bawah 40%
  M.auto = (r, batas, maks) => {
    let g = 0; batas = batas == null ? D().otomatis : batas;
    while (g++ < 40) {
      if ((r.hp < batas && r.n > 0) || r.n >= maks) return 'pulang'; const nl = { istirahat: r.hp < .7 || r.racun ? 9 : 2, harta: 5, segel: 4, musuh: 3, pilihan: r.hp > .85 ? 3.5 : 1, penjaga: 1 }; let b = 0; r.pintu.forEach((d, i) => { if (nl[d.t] > nl[r.pintu[b].t]) b = i }); const d = r.pintu[b]; r.masuk = b;
      if (d.t === 'istirahat') M.istirahat(r, r.hp < .7 ? 'hp' : r.racun ? 'bersih' : 'asah'); else if (d.t === 'harta') M.peti(r, R(0, 2)); else if (d.t === 'segel') M.segel(r, ambil([0, .5, .67, 1]));
      else { const l = M.lawan(r, d), B = TRG.jalan(TRG.baru(l.n, l.e, l.o)); if (r.nyata) pakai(B); S().st[B.akhir]++; const h = M.usai(r, B); if (h !== 'lanjut') return h }
    } return 'pulang';
  };
  const pakai = B => TRG.pakaiPil(B);

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r));
  const tampil = x => { KS.setLast(() => M.v('hub')); if (x) k.res(...x) };
  V.daftar = V.hub = () => {
    const g = G(); if (g.run) return V.run(); const c = C();
    KS.sheet('Alam Rahasia', `<p class="sub">${en()} energi per penjelajahan · tempurku ${big(KS.cp())} · energi ${S().cheat.nrg ? '∞' : c.en}</p>` + KS.SECRET.map((s, i) => { if (KS.abd() !== (s[2] >= 8)) return ''; const ok = c.r >= s[2], e = Math.round(KS.base(s[1]) * D().kuat.penjaga), p = DA(i).p; return nav('alam:' + i, 'gate', KS.REALM[s[2]].c, s[0], ok ? `Penjaga ${big(e)}, menang sekitar ${TRG.peluang(p[0], e, { jenis: p[1], el: DATA.tarung.jenis[p[1]].el[0] })}%${g.tamat[i] ? ` · tamat ${g.tamat[i]}×` : ''}` : `Butuh ranah ${KS.REALM[s[2]].n}`, null, !ok) }).join(''), null, KS.SUB.main ? () => KS.open(KS.SUB.main) : () => KS.open(KS.cvSheet));
  };
  V.alam = i => {
    const s = AL(i), a = DA(i); if (G().run || !s || C().r < s[2] || KS.abd() !== (s[2] >= 8)) return V.hub(); const T = DATA.tarung.jenis;
    KS.sheet(s[0], `<p class="story">${esc(a.c[0])}</p><div class="wcard">` + INTI.baris('Panjang', '5–7 ruang') + INTI.baris('Penghuni', a.j.map(x => T[x].n).join(', ')) + INTI.baris('Penjaga akhir', esc(a.p[0])) + `</div><p class="sub">HP terbawa dari ruang ke ruang. Hasil masuk kantong dan baru jadi milikku saat pulang. ${Math.round((D().rugi - BNT.penjaga() * .05) * 100)}% isi kantong hilang.</p>` + act('mulai|' + i, 'gate', '#fde68a', 'Masuk', `${en()} energi`) + act('otomatis|' + i, 'hourglass', '#e5e7eb', 'Jelajah otomatis', `${en()} energi · hati-hati, pulang saat HP di bawah ${D().otomatis * 100}%`), null, back('hub'));
  };
  V.run = () => {
    const r = G().run; if (!r) return V.daftar();
    if (r.masuk != null) { potong(r, D().kabur); luka(r, .15); r.masuk = null; r.cerita = 'Aku meninggalkan ruang itu di tengah jalan. HP −15% dan sebagian isi kantong tercecer.'; KS.save() }
    const a = DA(r.i), T = DATA.tarung.jenis, W = { kuis: 'kuis', tepat: 'ketepatan', ingat: 'ingatan' }, pil = C().pills.heal || 0;
    let h = `<div class="rjl">${Array.from({ length: r.m }, (_, i) => `<i class="${i < r.n ? 'ok' : i === r.n ? 'kini' : ''}">${i < r.n ? '✓' : i === r.m - 1 ? '★' : i + 1}</i>`).join('')}</div>` + KS.wbar('HP', Math.round(r.hp * 100), r.hp < .35 ? '#dc2626' : '#22c55e') + (r.racun || r.asah ? `<div class="efs kiri">${r.racun ? `<span class="ef" style="background:#bbf7d0">Racun ×${r.racun}</span>` : ''}${r.asah ? `<span class="ef" style="background:#fde68a">Serangan +${Math.round(r.asah * 100)}%</span>` : ''}</div>` : '') +
      `<p class="story">${esc(r.cerita ? r.cerita + ' ' : '')}${esc(a.c[Math.min(a.c.length - 1, Math.floor(r.n / (r.m - 1) * (a.c.length - 1)))])}</p>` + INTI.baris('Kantong', esc(daftar(r))) + `<div class="sec">Pilih pintu (hadiah +${Math.round((kali(r) - 1) * 100)}%)</div>`;
    h += r.pintu.map((d, i) => { const p = D().pintu[d.t]; let s; if (d.j) { const l = M.lawan(r, d); s = `${d.t === 'penjaga' ? esc(l.n) + ' · ' : ''}${T[d.j].n} · ${d.el} · menang sekitar ${TRG.peluang(l.n, l.e, l.o)}%` } else s = d.t === 'segel' ? `${D().segel[d.g]} (${W[d.g]}). Gagal: HP −15%` : d.t === 'harta' ? '3 peti, salah satunya jebakan' : 'Pulihkan HP, bersihkan racun, atau asah jurus'; return act('pintu|' + i, p[1], p[2], p[0], s) }).join('');
    h += act('pil', 'pill', '#fecaca', `Telan Pil Penyembuh (${pil})`, 'HP +45%', null, pil < 1 || r.hp >= 1) + act('pulang', 'house', '#bbf7d0', 'Pulang', r.n ? 'Semua isi kantong jadi milikku' : 'Energi tidak kembali'); KS.sheet(`${AL(r.i)[0]} · ruang ${r.n + 1}/${r.m}`, h, null, () => KS.open(KS.cvSheet));
  };
  V.peti = i => { const r = G().run, d = r && r.pintu[i]; if (!d || d.t !== 'harta') return V.hub(); KS.sheet('Ruang harta', '<p class="sub">Satu peti bagus, satu biasa, satu jebakan. Baca tandanya, lalu buka satu.</p>' + d.peti.map((p, x) => act(`peti|${i}|${x}`, 'stone', '#fde68a', `Peti ${x + 1}`, esc(p[1]))).join(''), null, back('hub')) };
  V.rehat = i => { const r = G().run, d = r && r.pintu[i]; if (!d || d.t !== 'istirahat') return V.hub(); KS.sheet('Tempat istirahat', KS.wbar('HP', Math.round(r.hp * 100), '#22c55e') + act(`rehat|${i}|hp`, 'heart', '#fecaca', 'Pulihkan diri', 'HP +35%') + act(`rehat|${i}|bersih`, 'herb', '#bbf7d0', 'Bersihkan racun', r.racun ? `Racun ×${r.racun} hilang, HP +12%` : 'Aku tidak keracunan. HP +12%') + act(`rehat|${i}|asah`, 'sword', '#e2e8f0', 'Asah jurus', r.asah >= .45 ? 'Sudah paling tajam' : 'Serangan +15% sampai pulang', null, r.asah >= .45), null, back('hub')) };
  const terus = (r, h) => { if (h === 'kalah' || h === 'tamat') return tampil(M.tutup(r, h)); KS.save(); KS.open(() => M.v('hub')) };
  M.a = {
    mulai(i) { i = +i; const s = AL(i); M.fix(); if (G().run) return KS.open(() => M.v('hub')); if (!s || C().r < s[2] || KS.abd() !== (s[2] >= 8) || !KS.spend(en())) return; G().run = M.baru(i); KS.save(); KS.render(); KS.open(() => M.v('hub')) },
    otomatis(i) { i = +i; const s = AL(i); M.fix(); if (G().run || !s || C().r < s[2] || KS.abd() !== (s[2] >= 8) || !KS.spend(en())) return; const r = M.baru(i); r.nyata = 1; let h = M.auto(r); if (h === 'kabur') h = 'pulang'; tampil(M.tutup(r, h)) },
    pintu(i) {
      const r = G().run, d = r && r.pintu[+i]; if (!d || r.masuk != null) return; if (d.t === 'harta') return KS.open(() => M.v('peti:' + i)); if (d.t === 'istirahat') return KS.open(() => M.v('rehat:' + i)); r.masuk = +i; KS.save();
      if (d.t === 'segel') { const f = (s, n) => { M.segel(r, s / n); terus(r, 'lanjut') }, j = D().segel[d.g]; if (d.g === 'kuis') INTI.kuis({ judul: j, topik: ['logika', 'umum'], lv: 2, n: 3, akhir: f }); else if (d.g === 'tepat') INTI.tepat({ judul: j, n: 3, lebar: 18, akhir: f }); else INTI.ingat({ judul: j, n: 3, mulai: 3, tampil: 520, akhir: f }); return }
      const l = M.lawan(r, d), p = D().pintu[d.t]; KS.fight(l.n, l.e, null, null, DATA.tarung.jenis[d.j].ic, p[2], Object.assign({ judul: AL(r.i)[0], selesai: B => { if (G().run !== r) return; terus(r, M.usai(r, B)) } }, l.o));
    },
    peti(i, x) { const r = G().run, d = r && r.pintu[+i]; if (!d || d.t !== 'harta' || !d.peti[+x]) return; r.masuk = +i; M.peti(r, +x); terus(r, 'lanjut') },
    rehat(i, x) { const r = G().run, d = r && r.pintu[+i]; if (!d || d.t !== 'istirahat' || !['hp', 'bersih', 'asah'].includes(x)) return; r.masuk = +i; M.istirahat(r, x); terus(r, 'lanjut') },
    pil() { const r = G().run, c = C(); if (!r || !(c.pills.heal > 0) || r.hp >= 1) return; if (TKD.tp()) return KS.toast('Tantangan Tanpa pil sedang berjalan'); c.pills.heal--; r.hp = Math.min(1, r.hp + .45); KS.save(); KS.open(() => M.v('hub')) },
    pulang() { const r = G().run; if (r) tampil(M.tutup(r, 'pulang')) }
  };
  return M;
})();
INTI.daftar({
  id: 'rahasia', dunia: 'keduanya', norm() { RHS.fix() },
  act: { rhs: r => KS.open(() => RHS.v(r)), rh: v => { const [a, ...x] = v.split('|'); RHS.a[a] && RHS.a[a](...x) } }
});
