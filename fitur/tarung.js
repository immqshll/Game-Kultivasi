/* ============================================================
   PERTARUNGAN
   Menu: Kultivasi > Susunan jurus > ganti jurus, Latihan, Buku musuh, Tabel elemen
   TRG.mulai(nama, kekuatan, menang, kalah, ikon, warna, opsi) dipakai semua pertarungan lewat KS.fight.
   Keadaan tarung (B) berupa data polos, jadi mesin yang sama dipakai tombol, mode otomatis, dan simulasi.
   Data di S.tarung {jurus:[kitab, kitab, kitab]}. Data tetap: data/tarung.js
   ============================================================ */
window.TRG = (function () {
  const M = {}, D = () => DATA.tarung, k = INTI.kit('trg', 'tj', 'tr:'), { nav, act } = k;
  const S = () => KS.S, C = () => KS.S.cv, P = x => Math.random() < x, cl = (v, a, b) => Math.max(a, Math.min(b, v)), esc = t => KS.esc(t), big = n => KS.big(n), J = id => D().jurus[id];

  /* ---------- susunan jurus ---------- */
  const T0 = {}, tek = id => KS.TECH[id] || (id === 'ciptaan' ? { cp: 50, q: 0, n: 'Kitab ciptaanku' } : T0), cipta = () => window.JLN && JLN.punyaJurus() ? ['ciptaan'] : [], punya = () => C().techs.filter(id => J(id) && !J(id).umum).concat(cipta()), mutuK = id => tek(id).cp + tek(id).q;
  M.fix = () => { const s = S(); if (!s) return; if (window.JLN) JLN.fix(); if (!s.tarung || typeof s.tarung !== 'object') s.tarung = {}; if (!Array.isArray(s.tarung.jurus)) s.tarung.jurus = []; s.tarung.jurus = [0, 1, 2].map(i => { const x = s.tarung.jurus[i]; return typeof x === 'string' && J(x) && punya().includes(x) ? x : null }).map((x, i, a) => x && a.indexOf(x) === i ? x : null) };
  // slot kosong diisi kitab terbaik yang belum dipakai
  M.susunan = () => { M.fix(); const p = S().tarung.jurus, sisa = punya().filter(x => !p.includes(x)).sort((a, b) => mutuK(b) - mutuK(a)); const u = ['beruntun', 'napas', 'hentak']; return p.map(x => x || sisa.shift() || u.shift()).filter(Boolean) };

  /* ---------- elemen & musuh ---------- */
  M.lawanEl = (a, b) => !a || !b ? 0 : D().kuat[a].includes(b) ? 1 : D().kuat[b].includes(a) ? -1 : 0;
  const elAtasi = e => Object.keys(D().kuat).find(x => D().kuat[x].includes(e));
  const ORANG = ['pendekar', 'racun', 'petir', 'es', 'bayangan'], JAGA = ['batu', 'binatang', 'es', 'petir', 'racun', 'iblis'];
  const KATA = [[/bayangan/i, 'bayangan'], [/iblis|setan|hantu|arwah|mayat|vampir|darah/i, 'iblis'], [/\b(laba|kalajengking|ular|racun|kelabang)\b/i, 'racun'], [/\b(naga|serigala|harimau|kera|rubah|burung|phoenix|qilin|kura|singa|binatang|beruang|paus|gurita)\b/i, 'binatang'], [/golem|batu|roh penjaga/i, 'batu'], [/petir|guntur/i, 'petir'], [/\bes\b|salju|beku/i, 'es'], [/pedang/i, 'pendekar']];
  M.kenali = n => {
    // penantang tanpa nama berganti tiap tahun; lawan bernama selalu sama
    const umum = /^(musuh misi|kultivator pengembara|penantang|perampok)/i.test(n), r = INTI.acak('tarung' + n + (umum ? S().age + '/' + (S().st.win + S().st.lose) : '')), a = r(), b = r();
    const kata = KATA.find(x => x[0].test(n)), L = /^penjaga/i.test(n) ? JAGA : ORANG, jenis = kata ? kata[1] : L[Math.floor(a * L.length)], E = D().jenis[jenis].el;
    const sebut = Object.keys(D().kuat).find(x => new RegExp('\\b' + x + '\\b', 'i').test(n)); return { jenis, el: sebut || E[Math.floor(b * E.length)] };
  };

  /* ============================================================
     MESIN
     ============================================================ */
  const pihak = hp => ({ hp, mx: hp, per: 0, bakar: 0, racun: 0, rt: 0, beku: 0, kbl: 0, lemah: 0, hindar: 0, goyah: 0 });
  // mengurangi stok pil sesuai yang diminum sejak terakhir dihitung (paling banyak 3 per pertarungan)
  M.pakaiPil = B => { const c = C(), n = B.pilA - B.pil; if (n > 0) c.pills.heal = Math.max(0, (c.pills.heal || 0) - n); B.pilA = B.pil };
  M.baru = (n, e, o) => {
    o = o || {}; if (!o.latih) e = TKD.musuh(e); const c = C(), id = o.jenis ? { jenis: o.jenis, el: o.el } : M.kenali(n), cp = KS.cp(), rasio = (a, b) => Math.pow(cl(a / Math.max(1, b), .02, 50), .55);
    const B = { n, e, cp, jenis: id.jenis, el: id.el, k: rasio(cp, e), a: pihak(Math.round((100 + (c.body || 0) * 20) * TKD.hpK())), m: pihak(100), J: (o.jurus || M.susunan()).slice(), at: o.at || {}, pk: {}, kuat: o.kuat || 1, cd: {}, els: c.els.slice(), elA: null, akhir: '', rd: 0, i: 0, pil: o.latih ? 0 : Math.min(3, TKD.pil('heal')), pilA: 0, tal: o.latih ? {} : Object.assign({}, c.tal), kebal: 0, jaga: 0, balas: 0, last: ['Pukulan', 1], dao: KS.daoLv(5), beast: null, sakti: S().cheat.menang ? 1 : 0, latih: o.latih ? 1 : 0, lg: [] };
    const bt = BNT.ikut(); if (bt) B.beast = { n: bt.n, k: rasio(KS.base(bt.L), e), el: bt.el, e: bt.e, f: bt.f * (window.FKS && FKS.tk('bnt') >= 3 ? 1.15 : 1), th: bt.th }; const at = B.at; if (at.elAkar && B.els.length) B.el = elAtasi(B.els[0]) || B.el; if (at.tanpaPil) { B.pil = 0; B.tal = {} } if (at.tanpaBeast) B.beast = null; if (at.perM) B.m.per = at.perM; if (at.perA) B.a.per = Math.round(B.a.mx * at.perA); if (at.racunA || o.racun) { B.a.racun = Math.min(5, (at.racunA || 0) + (o.racun || 0)); B.a.rt = 4 } B.a.hp = Math.max(1, Math.round(B.a.mx * (o.hp == null ? 1 : o.hp) * (at.hpAwal || 1)));
    B.pilA = B.pil;
    B.lg.push(`${n} menghadangku! Kekuatan tempurnya ${big(e)}, milikku ${big(cp)}.`); niat(B); return B;
  };
  const LUKA = 13, LUKAKU = 9, acak = () => .75 + Math.random() * .5;
  M.elJ = (B, id) => J(id).dua ? J(id).dua.slice().sort((a, b) => M.lawanEl(b, B.el) - M.lawanEl(a, B.el))[0] : J(id).lawan ? elAtasi(B.el) : tek(id).el || null;
  M.kali = (B, id) => { const e = M.elJ(B, id), w = M.lawanEl(e, B.el); return (w > 0 ? B.at.elKuat ? 1.8 : 1.4 : w < 0 ? B.at.elKuat ? .5 : .7 : 1) * (tek(id).el && B.els.includes(tek(id).el) ? 1.2 : 1) * (tek(id).el && KDM.elRoh().includes(tek(id).el) ? 1.1 : 1) };
  // jurus siap: tidak sedang jeda, elemennya tidak disegel, dan jatahnya masih ada
  const segel = (B, id) => (B.at.segel && B.at.segel.includes(M.elJ(B, id))) || (B.at.jatah && (B.pk[id] || 0) >= B.at.jatah);
  M.bisa = (B, id) => !(B.cd[id] > 0) && !segel(B, id);
  // perkiraan kerusakan satu serangan musuh sebelum perisai
  M.taksir = B => { const w = M.lawanEl(B.el, B.elA); return Math.max(B.niat.d ? 1 : 0, Math.round(LUKA * B.niat.d * D().jenis[B.jenis].f / B.k * (w > 0 ? 1.25 : w < 0 ? .8 : 1) * (B.m.lemah ? .75 : 1) * (B.at.keras ? 1.5 : 1))) };
  const niat = B => {
    const T = D().jenis[B.jenis], m = B.m; if (m.goyah) { B.niat = { n: 'Goyah, tidak bisa menyerang', d: 0, goyah: 1 }; return }
    const fase = T.luka && m.hp < (T.batas || 40); if (fase && T.bos && !B.fase) { B.fase = 1; B.i = 0; B.lg.push(`${B.n} memasuki fase kedua!`) } const L = fase ? T.luka : T.pola, [n, d, x] = T.g[L[B.i++ % L.length]]; B.niat = Object.assign({ n, d }, x);
    if (B.niat.tiru) { B.niat.n = 'Meniru ' + B.last[0]; B.niat.d = cl(B.last[1], .9, 1.9); if (B.niat.d >= 1.6) B.niat.besar = 1 }
  };
  const kenaPer = (x, d) => { const s = Math.min(x.per, d); x.per -= s; return [d - s, s] };
  const kasih = (x, o, siapa, B) => {
    if (o.bakar) { x.bakar = Math.max(x.bakar, o.bakar); B.lg.push(`${siapa} terbakar.`) } if (o.racun) { x.racun = Math.min(5, x.racun + o.racun); x.rt = 4; B.lg.push(`${siapa} keracunan (${x.racun} tumpuk).`) } if (o.lemah) { x.lemah = o.lemah + 1; B.lg.push(`${siapa} melemah.`) }
    if (o.beku && x.hp > 0) { if (x.kbl) B.lg.push(`${siapa} masih kebal beku.`); else if (P(o.beku)) { x.beku = 1; x.bakar = 0; B.lg.push(`${siapa} membeku!`) } }
  };
  const pukul = (B, d, el, nama, o) => {
    o = o || {}; const m = B.m; let tot = 0, krit = 0; if (m.hindar && !o.pasti) { m.hindar = 0; B.lg.push(`${nama} hanya mengenai bayangan. Meleset!`); return 0 }
    if (o.pecah && m.per) { m.per = 0; B.lg.push('Perisai musuh hancur!') } const bl = B.balas ? 1.5 : 1; B.balas = 0; let luput = 0;
    for (let i = 0; i < (o.x || 1); i++) { if (!o.pasti && P(.06)) { luput++; continue } const cr = P(.1); if (cr) krit = 1; const w = Math.max(1, Math.round(LUKAKU * d * B.k * B.kuat * (B.at.keras ? 1.5 : 1) * bl * (B.a.lemah ? .75 : 1) * (cr ? 1.6 : 1) * acak() * (B.sakti ? 999 : 1))), [z] = kenaPer(m, w); m.hp = Math.max(0, m.hp - z); tot += z }
    if (el === 'Air' || el === 'Es') m.bakar = 0; B.mk = 1; B.lg.push(luput === (o.x || 1) ? `${B.n} berkelit, ${nama} meleset!` : `${nama}${bl > 1 ? ' (serangan balik)' : ''}${krit ? ' KRITIS!' : ''}: −${tot} HP musuh${m.per > 0 && !tot ? ' (tertahan perisai)' : ''}.`); return tot;
  };
  const giliranMusuh = B => {
    const m = B.m, a = B.a, N = B.niat; if (m.beku) { m.beku = 0; m.kbl = 4; B.lg.push(`${B.n} membeku dan kehilangan giliran.`); return } if (m.goyah) { m.goyah = 0; B.lg.push(`${B.n} masih goyah.`); return }
    if (N.per) { m.per = Math.min(40, m.per + N.per); B.lg.push(`${B.n}: ${N.n}. Perisai +${N.per}.`) } if (N.siap) B.lg.push(`${B.n}: ${N.n}...`); if (N.hindar) m.hindar = 1;
    if (N.d) {
      if (a.hindar) { a.hindar = 0; B.lg.push(`Aku lenyap sebelum ${N.n.toLowerCase()} mengenaiku.`); return } if (P(.05 + B.dao * .02)) { B.lg.push(`Aku menghindari ${N.n.toLowerCase()}.`); return } if (B.kebal) { B.kebal = 0; B.lg.push(`Jimat Perisai Emas menahan ${N.n.toLowerCase()} sepenuhnya!`); return }
      let d = Math.max(1, Math.round(M.taksir(B) * acak() * (B.jaga ? .35 : 1) * (B.beast && P(B.beast.th / 900) ? .5 : 1))); const [z, s] = kenaPer(a, d); a.hp = Math.max(B.sakti ? 1 : 0, a.hp - z); if (z) B.ak = 1; B.lg.push(`${B.n}: ${N.n}! −${z} HP${s ? ` (${s} ditahan perisai)` : ''}.`);
      if (el2(B)) a.bakar = 0; if (N.serap && z) { const h = Math.round(z * B.k * N.serap); m.hp = Math.min(m.mx, m.hp + h); B.lg.push(`${B.n} memulihkan ${h} HP.`) }
      if (N.tunda && !B.jaga) { B.J.forEach(x => B.cd[x] = (B.cd[x] || 0) + (B.cd[x] ? 1 : 2)); B.lg.push('Hawa dingin memperlama jeda jurusku.') }
      kasih(a, { racun: N.racun, lemah: N.lemah, beku: B.jaga ? 0 : N.beku }, 'Aku', B); if (N.besar && B.jaga) { m.goyah = 1; B.lg.push(`Pertahananku membuat ${B.n} goyah!`) }
    }
  };
  const el2 = B => B.el === 'Air' || B.el === 'Es';
  const detak = (B, x, siapa, f) => { let t = 0; if (x.bakar) { const [z] = kenaPer(x, Math.max(1, Math.round(4 * f))); x.hp -= z; t += z; x.bakar-- } if (x.racun) { const z = Math.max(1, Math.round(1.7 * x.racun * f)); x.hp -= z; t += z; if (--x.rt <= 0) x.racun = 0 } if (x.lemah) x.lemah--; if (x.kbl) x.kbl--; x.hp = Math.max(0, x.hp); if (t) B.lg.push(`${siapa} kehilangan ${t} HP karena efek.`) };
  // kemampuan elemen binatang roh setelah evolusi
  const bantu = B => {
    const a = B.a, m = B.m, q = B.beast.e, n = B.beast.n; switch (B.beast.el) {
      case 'Api': m.bakar = Math.max(m.bakar, 1 + q); B.lg.push(`${n} membakar musuh.`); break; case 'Kayu': m.racun = Math.min(5, m.racun + q); m.rt = 3; B.lg.push(`${n} meracuni musuh.`); break;
      case 'Air': if (!B.at.tanpaPulih) { a.hp = Math.min(a.mx, a.hp + 3 * q); B.lg.push(`${n} memulihkan ${3 * q} HP-ku.`) } break; case 'Tanah': a.per = Math.min(Math.round(a.mx * .4), a.per + 4 * q); B.lg.push(`${n} melindungiku dengan perisai.`); break;
      case 'Logam': { const d = Math.max(1, Math.round(3 * q * B.k)); m.per = 0; m.hp = Math.max(1, m.hp - d); B.lg.push(`${n} merobek pertahanan musuh: −${d}.`); break } case 'Petir': { const d = Math.max(1, Math.round(4 * q * B.k)); m.hp = Math.max(1, m.hp - d); B.lg.push(`${n} menyambar lagi: −${d}.`); break }
      case 'Angin': if (P(.4)) { a.hindar = 1; B.lg.push(`${n} membawaku menjauh. Aku siap menghindar.`) } break; case 'Es': if (!m.kbl && P(.2 + q * .1)) { m.beku = 1; m.bakar = 0; B.lg.push(`${n} membekukan musuh!`) }
    }
  };
  M.langkah = (B, mv) => {
    if (B.akhir) return B; const a = B.a, m = B.m; B.rd++; B.ak = B.mk = 0; B.jaga = 0;
    if (a.beku) { a.beku = 0; a.kbl = 4; B.lg.push('Tubuhku membeku. Aku kehilangan giliran.') }
    else if (mv[0] === 'j' && B.J[+mv[1]] && M.bisa(B, B.J[+mv[1]])) {
      const id = B.J[+mv[1]], j = J(id), el = M.elJ(B, id), f = M.kali(B, id), w = M.lawanEl(el, B.el); B.cd[id] = Math.max(1, j.j + 1 + (B.at.jeda || 0)); B.pk[id] = (B.pk[id] || 0) + 1; const pl = !B.at.tanpaPulih; if (el) B.elA = el; const pw = j.d * (j.x || 1), z = pukul(B, j.d * f, el, j.n + (w > 0 ? ' (kuat)' : w < 0 ? ' (lemah)' : ''), j), hp0 = a.hp; B.last = [j.n, pw];
      if (j.bersih) a.bakar = a.racun = a.lemah = 0; if (j.pulih && pl) a.hp = Math.min(a.mx, a.hp + Math.round(a.mx * j.pulih)); if (j.serap && z && pl) a.hp = Math.min(a.mx, a.hp + Math.round(Math.min(z, 60) / B.k * j.serap)); if (a.hp > hp0) B.lg.push(`Aku memulihkan ${a.hp - hp0} HP.`);
      if (j.per) { a.per = Math.min(Math.round(a.mx * .4), a.per + Math.round(a.mx * j.per)); B.lg.push(`Perisaiku menahan ${a.per} kerusakan.`) } if (j.hindar) a.hindar = 1; if (j.balas) B.balas = 1; if (j.cepat) B.J.forEach(x => { if (x !== id) B.cd[x] = Math.max(0, (B.cd[x] || 0) - j.cepat) }); if (m.hp > 0) kasih(m, z || j.pasti ? j : {}, B.n, B);
    }
    else if (mv === 'def' && !B.at.tanpaJaga) { B.jaga = 1; B.balas = 1; B.lg.push('Aku memasang kuda-kuda bertahan dan bersiap membalas.') }
    else if (mv === 'pil' && B.pil > 0 && !B.at.tanpaPulih) { B.pil--; const h = Math.min(a.mx - a.hp, Math.round(a.mx * .45)); a.hp += h; B.lg.push(`Aku menelan Pil Penyembuh Giok: +${h} HP.`) }
    else if (mv === 'tp' && B.tal.petir > 0) { B.tal.petir--; pukul(B, 3, 'Petir', 'Jimat Petir Ungu', { pasti: 1 }) }
    else if (mv === 'ts' && B.tal.perisai > 0) { B.tal.perisai--; B.kebal = 1; B.lg.push('Jimat Perisai Emas menyelubungi tubuhku.') }
    else if (mv === 'tk' && B.tal.kabur > 0) { B.tal.kabur--; B.akhir = 'flee'; B.lg.push('Jimat Teleportasi membawaku pergi!'); return B }
    else if (mv === 'run') { if (B.dao >= 3 || P(cl(.45 + .15 * Math.log2(B.k), .1, .9))) { B.akhir = 'flee'; B.lg.push('Aku berhasil melarikan diri!'); return B } B.lg.push('Aku gagal kabur!') }
    else { pukul(B, B.at.serangLemah ? .5 : 1, null, 'Seranganku'); B.last = ['Pukulan', 1] }
    if (B.beast && m.hp > 0 && P(.5)) { const [z] = kenaPer(m, Math.max(1, Math.round(6 * B.beast.k * B.beast.f * (M.lawanEl(B.beast.el, B.el) > 0 ? 1.3 : M.lawanEl(B.beast.el, B.el) < 0 ? .8 : 1) * acak()))); m.hp = Math.max(0, m.hp - z); B.lg.push(`${B.beast.n} ikut menerkam: −${z}.`); if (B.beast.e && m.hp > 0 && P(.08 + B.beast.e * .03)) bantu(B) }
    if (m.hp > 0) giliranMusuh(B); if (m.hp > 0 && a.hp > 0) { if (B.at.apiDua) { a.bakar = Math.max(1, a.bakar); m.bakar = Math.max(1, m.bakar) } if (B.at.pulihM) m.hp = Math.min(m.mx, m.hp + B.at.pulihM); detak(B, m, B.n, B.k); if (m.hp > 0) detak(B, a, 'Aku', 1 / B.k); if (B.sakti) a.hp = Math.max(1, a.hp) }
    if (m.hp <= 0) { B.akhir = 'win'; B.lg.push(`${B.n} TUMBANG!`); return B } if (a.hp <= 0) { B.akhir = 'lose'; B.lg.push('Aku roboh tak berdaya...'); return B }
    if (B.at.batas && B.rd >= B.at.batas) { B.akhir = 'lose'; B.lg.push('Pasir waktu habis. Lantai ini mendorongku keluar.'); return B }
    if (B.rd >= 40) { B.akhir = a.hp / a.mx >= m.hp / 100 ? 'win' : 'lose'; B.lg.push('Pertarungan panjang berakhir karena kelelahan.'); return B }
    B.J.forEach(x => { if (B.cd[x] > 0) B.cd[x]-- }); niat(B); return B;
  };
  // pilihan mode otomatis: membaca niat musuh, memakai jurus yang paling cocok, minum pil saat perlu
  M.otomatis = B => {
    const a = B.a, m = B.m, siap = B.J.map((id, i) => ({ i, id, j: J(id), v: J(id).d * (J(id).x || 1) * M.kali(B, id) + (m.bakar ? 0 : (J(id).bakar || 0) * .3) + (J(id).racun && m.racun < 4 ? .7 : 0) })).filter(x => M.bisa(B, x.id)); if (a.beku) return 'atk';
    if (a.hp < a.mx * .35 && B.pil > 0 && !B.at.tanpaPulih) return 'pil'; const inc = m.beku ? 0 : M.taksir(B), cari = f => siap.find(x => f(x.j));
    if (m.hindar) { const p = cari(j => j.pasti); return p ? 'j' + p.i : 'atk' }
    if (B.niat.besar && !B.at.kabut && inc < 900) { const p = cari(j => j.beku && !m.kbl) || cari(j => j.hindar) || (inc < a.hp && cari(j => j.per)); if (p) return 'j' + p.i; if (inc > a.mx * .12 && !B.at.tanpaJaga) return 'def' }
    if (a.hp < a.mx * .6 && !B.at.tanpaPulih) { const p = cari(j => j.pulih >= .12 || j.serap); if (p) return 'j' + p.i } const s = siap.filter(x => x.v > 1).sort((x, y) => y.v - x.v)[0]; return s ? 'j' + s.i : 'atk';
  };
  M.jalan = B => { let g = 0; while (!B.akhir && g++ < 60) M.langkah(B, M.otomatis(B)); return B };

  // kekuatan lawan yang sepadan denganku (x = 1 setara), memperhitungkan HP dari Tempa Tubuh
  M.imbang = x => Math.round(KS.cp() * x * Math.pow((100 + (C().body || 0) * 20) / 120, .9));
  // perkiraan peluang menang (persen) dengan mode otomatis tanpa pil, dihitung dari 60 pertarungan contoh lalu diingat
  let ingatP = {};
  M.peluang = (n, e, o) => {
    if (S().cheat.menang) return 100; const c = C(), s = M.susunan(), id = [n, e, KS.cp(), s, c.els, c.body, JSON.stringify([BNT.ikut(), KDM.elRoh(), o || 0])].join('|'); if (ingatP[id] != null) return ingatP[id]; if (Object.keys(ingatP).length > 200) ingatP = {};
    let w = 0; for (let i = 0; i < 60; i++) { const B = M.baru(n, e, o); B.pil = 0; if (M.jalan(B).akhir === 'win') w++ } return ingatP[id] = Math.round(w / 60 * 20) * 5;
  };
  /* ============================================================
     LAYAR
     ============================================================ */
  const chip = (t, w) => `<span class="ef" style="background:${w}">${t}</span>`;
  const elChip = e => e ? chip(e, D().warna[e]) : chip('Netral', '#f5f5f4');
  const efek = (x, B, aku) => { const E = D().efek, o = []; if (x.per) o.push(chip(`${E.per[0]} ${x.per}`, E.per[1])); ['bakar', 'racun', 'lemah'].forEach(z => { if (x[z]) o.push(chip(`${E[z][0]} ${z === 'racun' ? '×' : ''}${x[z]}`, E[z][1])) });['beku', 'hindar', 'goyah'].forEach(z => { if (x[z]) o.push(chip(E[z][0], E[z][1])) }); if (aku && B.kebal) o.push(chip('Jimat', '#fde68a')); if (aku && B.balas) o.push(chip('Balas ×1,5', '#fbcfe8')); return `<div class="efs">${o.join('')}</div>` };
  M.mulai = (n, e, win, lose, ic, bg, o) => {
    o = o || {}; const c = C(), B = M.baru(n, e, o), T = D().jenis[B.jenis];
    const pakai = () => { if (B.latih) return; M.pakaiPil(B);['petir', 'perisai', 'kabur'].forEach(x => { if (B.tal[x] < c.tal[x]) c.tal[x] = B.tal[x] }) };
    const fin = () => { const r = B.akhir; if (r === 'flee' && !B.latih && window.FKS) FKS.ubah('pdg', -2); if (o.selesai) { S().st[r]++; return o.selesai(B) } if (B.latih) return KS.open(() => M.v('latih')); if (r === 'win') { const l = Math.round((1 - B.a.hp / B.a.mx) * 12); if (l > 0) KS.fx({ hea: -Math.min(l, Math.max(0, S().hea - 1)) }) } S().st[r]++; if (r === 'win') win(); else if (r === 'lose') lose(); else { KS.fx({ hea: -KS.R(0, 6) }); KS.done('gate', '#e5e7eb', `Aku berhasil kabur dari ${n}.`) } };
    if (KS.autoB() && !B.latih) { M.jalan(B); pakai(); return fin() }
    const ov = KS.card('', null, true), cd = ov.querySelector('.card'); cd.dataset.musik = 'tarung'; const hb = (x, w) => `<div class="hp"><i style="width:${Math.max(0, x.hp / x.mx * 100)}%;background:${w}"></i></div><small>${Math.round(x.hp)}/${x.mx}</small>`;
    let aset = null, la = null, lm = null; // gambar arena dan HP sebelumnya (gaya baru)
    const gambar = () => {
      const kb = B.at.kabut, N = kb ? { n: 'Tersembunyi di balik kabut', d: 0 } : B.niat, inc = M.taksir(B), tl = B.tal, sf = [N.besar && 'serangan besar', N.racun && 'racun', N.beku && 'bisa membekukan', N.serap && 'menghisap HP', N.lemah && 'melemahkan', N.tunda && 'memperlama jeda', N.per && `perisai +${N.per}`, N.siap && 'bersiap menyerang keras', N.hindar && 'akan menghindar'].filter(Boolean).join(', ');
      const baru = window.GYA && GYA.on() && GYA.arena; if (baru && !aset) { cd.classList.add('arena'); aset = { latar: GYA.panggung(), aku: GYA.aku, dia: GYA.potong(KS.foe(n, ic || T.ic, bg || '#fecaca', B.jenis)) } }
      cd.innerHTML = (baru ? GYA.arena(B, { ...aset, n, judul: B.latih ? 'Latihan' : o.judul || 'Pertarungan', catatan: o.catatan, la, lm, efA: efek(B.a, B, 1), efM: efek(B.m, B), el: `<div class="efs">${elChip(B.el)}</div>` }) : `<h2>${B.latih ? 'Latihan' : esc(o.judul || 'Pertarungan')}</h2>${o.catatan ? `<p class="sub" style="margin:2px 0">${esc(o.catatan)}</p>` : ''}<div class="bt"><div class="fg${B.ak ? ' hit' : ''}"><div class="pp">${KS.meAv()}</div><b>${esc(S().name)}</b>${hb(B.a, '#22c55e')}${efek(B.a, B, 1)}</div><div class="vs">VS</div><div class="fg${B.mk ? ' hit' : ''}"><div class="pp">${KS.foe(n, ic || T.ic, bg || '#fecaca', B.jenis)}</div><b>${esc(n)}</b>${hb(B.m, '#ef4444')}<div class="efs">${elChip(B.el)}</div>${efek(B.m, B)}</div></div>`) +
        (B.akhir ? '' : `<div class="niat${N.besar && !B.m.beku ? ' besar' : ''}" role="status"><small>${esc(T.n)} · giliran berikutnya</small><b>${B.m.beku ? 'Membeku, tidak bisa bergerak' : esc(N.n) + (N.d ? `, sekitar ${inc} HP` : '')}</b>${sf && !B.m.beku ? `<span>${sf}</span>` : ''}</div>`) +
        `<div class="blog" aria-live="polite">${B.lg.slice(-4).map(x => `<p>${esc(x)}</p>`).join('')}</div>` +
        (B.akhir ? `<button class="btn ${B.akhir === 'lose' ? 'r' : ''}" data-m="end">${B.akhir === 'win' ? 'Menang! Lanjut' : B.akhir === 'lose' ? 'Kalah... Lanjut' : 'Lanjut'}</button>` : B.a.beku ? `<button class="btn" data-m="atk">Membeku. Lewati giliran</button><button class="btn r" data-m="auto">Bertarung otomatis</button>` :
          `<div class="bjr">${B.J.map((id, i) => { const w = M.lawanEl(M.elJ(B, id), B.el), cdn = B.cd[id] > 0 ? B.cd[id] : 0; return `<button class="btn" data-m="j${i}" ${M.bisa(B, id) ? '' : 'disabled'}>${baru ? GYA.ikJurus(id, M.elJ(B, id)) : ''}<b>${esc(J(id).n)}</b><small>${segel(B, id) ? 'Tersegel' : cdn ? `Jeda ${cdn} ronde` : `${M.elJ(B, id) || 'Netral'}${w > 0 ? ' · Kuat' : w < 0 ? ' · Lemah' : ''}`}</small></button>` }).join('')}</div>` +
          `<div class="bmv"><button class="btn" data-m="atk">Serang</button><button class="btn g" data-m="def" ${B.at.tanpaJaga ? 'disabled' : ''}>Bertahan</button>` + (B.latih ? '' : `<button class="btn g" data-m="pil" ${B.pil < 1 || B.at.tanpaPulih ? 'disabled' : ''}>${baru ? `Pil <span class="pjg">penyembuh </span>(${B.pil})` : `Pil penyembuh (${B.pil})`}</button>` + (tl.petir > 0 ? `<button class="btn" data-m="tp">Jimat Petir (${tl.petir})</button>` : '') + (tl.perisai > 0 ? `<button class="btn g" data-m="ts">Jimat Perisai (${tl.perisai})</button>` : '') + (tl.kabur > 0 ? `<button class="btn g" data-m="tk">Jimat Teleport (${tl.kabur})</button>` : '')) + `<button class="btn g" data-m="run">Kabur</button></div><button class="btn r" data-m="auto">Bertarung otomatis</button>`);
      la = B.a.hp; lm = B.m.hp;
      cd.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
        const mv = b.dataset.m; if (mv === 'end') { if (B.tutup) return; B.tutup = 1; KS.close(ov); return fin() } const h0 = B.a.hp, elk = mv[0] === 'j' ? M.elJ(B, B.J[+mv[1]]) : null; if (mv === 'auto') M.jalan(B); else M.langkah(B, mv); pakai(); KS.sfx(B.akhir === 'win' ? 'win' : B.akhir === 'lose' ? 'lose' : B.mk || B.ak ? 'hit' : 'tap'); gambar(); if (baru) GYA.laga(cd, { mv, el: elk, elM: B.el, kena: B.mk, balas: B.ak, pulih: B.a.hp > h0, jaga: B.jaga, akhir: B.akhir });
      });
    }; gambar();
  };

  /* ---------- menu ---------- */
  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r)), ketJ = id => { const t = tek(id), ck = t.el && C().els.includes(t.el); return `${t.el || (J(id).dua ? J(id).dua.join('/') : J(id).lawan ? 'Menyesuaikan' : 'Netral')}${ck ? ' (cocok akarku, +20%)' : ''} · jeda ${J(id).j} · ${J(id).t}` };
  V.hub = () => {
    const p = S().tarung.jurus, s = M.susunan(); let h = `<p class="sub">Tiga jurus ini dibawa ke setiap pertarungan. Slot kosong diisi otomatis dari kitab terbaikku, atau jurus umum kalau kitabku kurang.</p>` + [0, 1, 2].map(i => { const id = s[i]; return nav('ganti:' + i, 'scroll', id && tek(id).el ? D().warna[tek(id).el] : '#fde68a', J(id).n, (J(id).umum && !J(id).dua ? 'Jurus umum · ' : '') + ketJ(id), p[i] ? '' : 'Otomatis') }).join('');
    h += act('kosong', 'hourglass', '#e5e7eb', 'Pilih otomatis', 'Kosongkan semua pilihanku', null, !p.some(Boolean)) + `<div class="sec">Belajar bertarung</div>` + nav('latih', 'fist', '#fecaca', 'Latihan', 'Lawan setara, tanpa hadiah dan tanpa luka') + nav('musuh', 'book', '#bfdbfe', 'Buku musuh', '8 jenis lawan dan polanya') + nav('elemen', 'yin', '#ddd6fe', 'Tabel elemen', 'Siapa kuat melawan siapa'); KS.sheet('Susunan jurus', h, null, () => KS.open(KS.cvSheet));
  };
  V.ganti = i => { const p = S().tarung.jurus; KS.sheet(`Pilih jurus ${+i + 1}`, punya().sort((a, b) => mutuK(b) - mutuK(a)).map(id => { const di = p.indexOf(id); return act(`pasang|${i}|${id}`, 'scroll', tek(id).el ? D().warna[tek(id).el] : '#fde68a', J(id).n, `${tek(id).n} · ${ketJ(id)}`, di >= 0 ? `Slot ${di + 1}` : '', di === +i) }).join('') || '<p class="story">Aku belum punya kitab.</p>', null, back('hub')) };
  V.latih = () => KS.sheet('Latihan', `<p class="sub">Lawan meniru kekuatan tempurku (${big(KS.cp())}). Pil dan jimat tidak dipakai.</p>` + Object.keys(D().jenis).filter(x => !D().jenis[x].bos).map(x => { const T = D().jenis[x]; return act('latih|' + x, T.ic, '#fecaca', T.n, T.d) }).join(''), null, back('hub'));
  V.musuh = () => KS.sheet('Buku musuh', Object.values(D().jenis).filter(T => !T.bos).map(T => `<div class="wcard"><b>${T.n}</b><p class="sub">${T.d} ${T.tip}</p><div class="efs kiri">${T.el.map(elChip).join('')}</div></div>`).join(''), null, back('hub'));
  V.elemen = () => { const K = D().kuat; KS.sheet('Tabel elemen', `<p class="sub">Jurus kuat ×1,4. Jurus lemah ×0,7. Elemen akarku: ${C().els.join(', ') || 'tidak ada'}.</p>` + Object.keys(K).map(e => `<div class="wcard"><div class="efs kiri">${elChip(e)}<span>kuat melawan</span>${K[e].map(elChip).join('')}</div><div class="efs kiri"><span>lemah melawan</span>${Object.keys(K).filter(x => K[x].includes(e)).map(elChip).join('')}</div></div>`).join(''), null, back('hub')) };
  M.a = {
    pasang(i, id) { M.fix(); const p = S().tarung.jurus; if (!(+i >= 0 && +i < 3) || !J(id) || !punya().includes(id)) return; const di = p.indexOf(id); if (di >= 0) p[di] = p[+i]; p[+i] = id; KS.save(); KS.toast(`${J(id).n} dipasang di slot ${+i + 1}`); KS.open(() => M.v('hub')) },
    kosong() { S().tarung.jurus = [null, null, null]; KS.save(); KS.open(() => M.v('hub')) },
    latih(x) { const T = D().jenis[x]; if (!T || T.bos) return; M.mulai('Lawan latihan', KS.cp(), null, null, T.ic, '#fecaca', { latih: 1, jenis: x, el: T.el[Math.floor(Math.random() * T.el.length)] }) }
  };
  return M;
})();
INTI.daftar({
  id: 'tarung', dunia: 'keduanya', norm() { TRG.fix() },
  act: { trg: r => KS.open(() => TRG.v(r)), tj: v => { const [a, ...x] = v.split('|'); TRG.a[a] && TRG.a[a](...x) } }
});
