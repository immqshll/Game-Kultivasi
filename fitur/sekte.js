/* ============================================================
   KEHIDUPAN SEKTE
   Menu: Kultivasi > Sekte > Kehidupan di sekte / murid andalan (sekte sendiri)
   Keanggotaan tetap di S.cv.sect, S.cv.srank, S.cv.contrib, dan S.ms. Data lain di S.sekte. Data tetap: data/sekte.js
   ============================================================ */
window.SKT = (function () {
  const M = {}, D = () => DATA.sekte, k = INTI.kit('skt', 'sq', 's:'), { nav, act, res, sudah, tandai } = k;
  const S = () => KS.S, G = () => KS.S.sekte, C = () => KS.S.cv, cl = (v, a, b) => KS.cl(v, a, b), esc = t => KS.esc(t), R = (a, b) => KS.R(a, b), big = n => KS.big(n);
  const TG = 5;
  M.fix = () => {
    const st = S(); if (!st) return; if (!st.sekte) st.sekte = {}; const g = st.sekte; if (!g.mur) g.mur = []; const id = st.cv.sect;
    if (id != null && g.id !== id) { g.id = id; g.wib = 5; g.aula = null; g.org = {}; Object.entries(D().org).forEach(([x, o]) => { g.org[x] = k.npc(o[0], o[1], o[2], x === 'saing' ? Math.max(8, st.age + R(-2, 4)) : x === 'kakak' ? st.age + R(3, 12) : R(80, 300), { cul: 1, ah: x === 'saing' ? Math.max(1, KS.L() + 1) : 0 }) }) }
    if (id == null) { g.id = null; g.org = null }
  };
  M.semua = () => { const g = S() && S().sekte; return g ? [...(g.org ? Object.values(g.org) : []), ...(g.mur || [])] : [] };
  M.cari = id => M.semua().find(p => p.id === id) || null;
  M.kuatSaing = () => Math.round(KS.base(G().org.saing.ah) * 1.6);
  const qi = m => KS.qiGain(m);
  M.tahun = t => {
    M.fix(); const st = S(), g = G(); if (g.org) { const s = g.org.saing; s.ah = Math.min(KS.L() + 4, s.ah + (Math.random() < .7 ? 1 : 0)); g.wib = cl(g.wib - 2); if (g.aula === 'pil') C().herbs += 15; if (g.wib >= 50) C().contrib += Math.round(g.wib * C().r); if (s.rel < 12 && g.wib > 10 && g.org.tetua.rel < 40) { C().contrib = Math.max(0, C().contrib - 40 * C().r); t.push(`${s.name} menyebar fitnah di sekte. Kontribusiku berkurang.`) } Object.values(g.org).forEach(p => { p.age++; if (p.rel > 50) p.rel-- }) }
    g.mur.slice().forEach(p => { p.age++; p.rel = cl(p.rel - 4); if (p.rel < 15) { g.mur = g.mur.filter(x => x !== p); t.push(`Murid andalanku, ${p.name}, pergi mencari guru lain.`) } }); if (!st.ms && g.mur.length && st.world !== 'abadi') { g.mur = [] }
  };

  const V = {}; M.v = k.rute(V, M.fix); const keSub = x => () => KS.open(() => KS.SUB[x]()), back = r => () => KS.open(() => M.v(r));
  V.hub = () => {
    const g = G(), s = KS.sect(); if (!s || !g.org) return S().ms ? V.murid() : KS.SUB.sect(); const sisa = INTI.sisa('tgs', TG);
    KS.sheet(s.n, `<div class="wcard"><b>${KS.SRANK[C().srank][0]}</b>` + KS.wbar('Wibawa', Math.round(g.wib), '#d4a017') + INTI.baris('Kontribusi', big(C().contrib)) + INTI.baris('Aula', g.aula ? D().aula.find(x => x[0] === g.aula)[1] : 'Belum memilih') + `</div><p class="sub">Wibawa 50 ke atas memberi kontribusi tambahan tiap tahun.</p>` + nav('tugas', 'scroll', '#bfdbfe', 'Kegiatan harian', `Sisa ${sisa} tahun ini`, null, false, sisa > 0) + nav('aula', 'temple', '#ddd6fe', 'Aula', 'Pilih jalan yang kutekuni') + act('sidang', 'gate', '#fde68a', 'Hadiri sidang sekte', sudah('sidang') ? 'Sudah tahun ini' : 'Wibawa dan hubungan tetua mengikuti pendapatku', null, sudah('sidang')) + act('duel', 'sword', '#fecaca', 'Duel resmi dengan saingan', sudah('duel') ? 'Sudah tahun ini' : `Tempurku ${big(KS.cp())} melawan ${big(M.kuatSaing())}`, null, sudah('duel')) + `<div class="sec">Orang di sekte</div>` + Object.entries(g.org).map(([x, p]) => nav('org:' + x, KS.av(p), '', p.name, p.kerja, p.rel + '%')).join(''), null, keSub('sect'));
  };
  V.tugas = () => { const g = G(), sisa = INTI.sisa('tgs', TG); if (!g.org) return V.hub(); KS.sheet('Kegiatan harian', `<p class="sub">Sisa ${sisa} kegiatan. Kontribusi yang cukup menaikkan pangkat secara otomatis.</p>` + D().tugas.map(x => act('tugas|' + x[0], x[2], '#fff', x[1], x[0] === 'ajar' && C().srank < 1 ? 'Butuh pangkat Murid Dalam' : x[3], null, !sisa || (x[0] === 'ajar' && C().srank < 1))).join(''), null, back('hub')) };
  V.aula = () => { const g = G(); if (!g.org) return V.hub(); KS.sheet('Aula', `<p class="sub">Pindah aula membuat wibawa turun 10.</p>` + D().aula.map(x => act('aula|' + x[0], x[2], g.aula === x[0] ? '#fde68a' : '#fff', x[1] + (g.aula === x[0] ? ' (sekarang)' : ''), `${x[4]} · ${x[3]}`, null, g.aula === x[0])).join(''), null, back('hub')) };
  V.org = x => {
    const g = G(), p = (g.org && g.org[x]) || g.mur.find(z => z.id === x); if (!p) return V.hub(); if (g.mur.includes(p)) return V.mr(p.id);
    let h = k.kepala(p, `${esc(p.kerja)} · ${p.age} tahun · ${p.tr}`) + INTI.html('profil', p) + k.kenangan(p); if (x === 'guru') h += act('rahasia', 'scroll', '#fde68a', 'Minta ajaran rahasia', p.rel < 75 ? 'Butuh hubungan 75' : 'Qi besar sekali setahun', null, p.rel < 75 || sudah('rahasia')); if (x === 'saing') h += act('rangkul', 'heart', '#bbf7d0', 'Tawarkan persahabatan', p.rel < 45 ? 'Butuh hubungan 45' : 'Dia berhenti mengganggu dan mau berlatih bersama', null, p.rel < 45 || !!p.damai) + '<p class="story">Hubungan di bawah 12 membuatnya menyebar fitnah.</p>'; if (x === 'tetua') h += '<p class="story">Hubungan 40 melindungiku dari fitnah.</p>'; if (x === 'kakak') h += act('kakak', 'fist', '#bfdbfe', 'Berlatih tanding', 'Qi dan sehat naik', null, sudah('kakak')); KS.sheet(p.name, h + k.dekat(x, p, 0), null, back('hub'));
  };
  V.murid = () => { const g = G(), m = S().ms; if (!m) return KS.SUB.sect(); KS.sheet('Murid andalan', `<p class="sub">Dari ${m.mem} murid ${esc(m.n)}, pilih sampai 5 untuk kubimbing sendiri.</p>` + g.mur.map(p => nav('mr:' + p.id, KS.av(p), '', p.name, `${D().bakat[p.bk]} · kekuatan ${p.ah}${p.ttu ? ' · Tetua' : ''}`, p.rel + '%')).join('') + act('angkat', 'star', '#bbf7d0', 'Pilih murid baru', g.mur.length >= 5 ? 'Sudah 5 murid' : 'Bakatnya mengikuti reputasi sekte', null, g.mur.length >= 5 || sudah('angkat')), null, keSub('mysect')) };
  V.mr = id => { const g = G(), p = g.mur.find(z => z.id === id); if (!p) return V.murid(); const u = KS.msU(); KS.sheet(p.name, k.kepala(p, `${p.ttu ? 'Tetua' : 'Murid andalan'} · ${p.age} tahun · ${p.tr}`) + KS.wbar('Kekuatan', p.ah, '#ef4444') + INTI.baris('Bakat', D().bakat[p.bk]) + k.kenangan(p) + `<div class="sec">Bimbing</div>` + act('bimbing|' + id, 'lotus', '#bbf7d0', 'Bimbing langsung', `Kekuatan +${6 + p.bk * 3} · kesetiaan +6`, null, sudah('bm' + id)) + act('sumber|' + id, 'stone', '#99f6e4', 'Beri batu roh', 'Kekuatan +5 · kesetiaan +8', big(u) + ' ◆', sudah('sb' + id) || C().stones < u) + `<div class="sec">Kirim menjalankan misi</div>` + D().misi.map((x, i) => act(`misi|${id}|${i}`, 'sword', p.ah >= x[1] ? '#bbf7d0' : '#fecaca', x[0], p.ah >= x[1] ? 'Kekuatannya cukup' : `Butuh kekuatan ${x[1]}, dia bisa terluka`, '+' + big(KS.msI() * x[2]) + ' ◆', sudah('ms' + id))).join('') + act('tetua|' + id, 'crown', '#fde68a', 'Angkat jadi Tetua', p.ttu ? 'Sudah menjadi Tetua' : 'Butuh kekuatan 70 dan kesetiaan 70 · reputasi sekte +10', null, !!p.ttu || p.ah < 70 || p.rel < 70), null, back('murid')) };

  const kontri = n => { C().contrib += n; return KS.promo() };
  M.a = {
    tugas(id) {
      const g = G(), r = Math.max(1, C().r); if (!g.org || (id === 'ajar' && C().srank < 1) || !INTI.kuota('tgs', TG)) return; const x = D().tugas.find(z => z[0] === id); let t;
      if (id === 'guru') { const n = qi((.6 + g.org.guru.rel / 100) * (g.aula === 'kitab' ? 1.4 : 1)); g.org.guru.rel = cl(g.org.guru.rel + 2); t = `${g.org.guru.name} mengoreksi aliran napasku. Qi +${big(n)}.` + KS.addQi(n) }
      else if (id === 'patroli') { const q = KS.base(KS.L()) * (1.2 + C().srank * .3), ok = KS.cp() >= q, n = Math.round((ok ? 55 : 15) * r * (g.aula === 'pedang' ? 1.5 : 1)); if (ok) g.wib = cl(g.wib + 3); else KS.fx({ hea: -6 }); t = (ok ? 'Kawanan siluman lari begitu melihat pedangku.' : 'Siluman kali ini terlalu kuat. Aku pulang terluka.') + ` Kontribusi +${n}.` + kontri(n) }
      else if (id === 'salin') { const n = 18 * r; KS.fx({ sma: 1 }); t = `Tinta, lilin, dan ribuan aksara kuno. Kontribusi +${n}.` + kontri(n) }
      else if (id === 'kebun') { const n = 8 + r * 3 + (g.aula === 'pil' ? 8 : 0), c = 10 * r; C().herbs += n; t = `Rumput roh tumbuh rapi di bawah tanganku. Herba +${n}, kontribusi +${c}.` + kontri(c) }
      else { const c = 15 * r; g.wib = cl(g.wib + 6); t = `Seorang murid kecil akhirnya bisa merasakan qi untuk pertama kali. Wibawa +6, kontribusi +${c}.` + kontri(c) } res(x[2], '#bfdbfe', t);
    },
    aula(id) { const g = G(); if (!g.org || g.aula === id) return; if (g.aula) g.wib = cl(g.wib - 10); g.aula = id; res('temple', '#ddd6fe', `Aku diterima di ${D().aula.find(x => x[0] === id)[1]}.`) },
    sidang() { const g = G(); if (!g.org || sudah('sidang')) return; tandai('sidang'); KRJ.E.skenario(D().sidang, 2, f => { const n = Math.round(f * 18 - 6); g.wib = cl(g.wib + n); g.org.tetua.rel = cl(g.org.tetua.rel + Math.round(n / 2)); const c = f >= .5 ? 20 * Math.max(1, C().r) : 0; res('gate', n > 0 ? '#bbf7d0' : '#fecaca', (n > 6 ? 'Aula hening, lalu para tetua mengangguk bersamaan.' : n > 0 ? 'Pendapatku dicatat.' : 'Kata-kataku membuat ruangan membeku.') + ` Wibawa ${n >= 0 ? '+' : '−'}${Math.abs(n)}.` + (c ? kontri(c) : '')) }) },
    duel() { const g = G(), s = g.org && g.org.saing; if (!s || sudah('duel')) return; tandai('duel'); INTI.tepat({ judul: 'Duel melawan ' + s.name, n: 3, lebar: 18 + daoLbr(), akhir: n => { const me = KS.cp() * (.75 + n * .17), ok = me >= M.kuatSaing(); if (ok) { g.wib = cl(g.wib + 12); s.rel = cl(s.rel + (s.damai ? 4 : -3)); const c = 40 * Math.max(1, C().r); KS.mem(s, 'Kukalahkan dalam duel resmi'); res('sword', '#bbf7d0', `Pedang ${s.name} terlempar ke pinggir arena. Wibawa +12, kontribusi +${c}.` + kontri(c)) } else { g.wib = cl(g.wib - 5); KS.fx({ hea: -8 }); KS.mem(s, 'Mengalahkanku dalam duel resmi'); res('sword', '#fecaca', `${s.name} terlalu kuat hari ini. "Berlatihlah seratus tahun lagi," ejeknya.`) } } }) },
    rahasia() { const g = G(), p = g.org && g.org.guru; if (!p || p.rel < 75 || sudah('rahasia')) return; tandai('rahasia'); const n = qi(3.5); KS.mem(p, 'Mewariskan ajaran rahasia'); res(KS.av(p), '#fde68a', `${p.name} menutup semua pintu dan membisikkan satu kalimat. Dunia terasa berbeda. Qi +${big(n)}.` + KS.addQi(n)) },
    rangkul() { const p = G().org && G().org.saing; if (!p || p.rel < 45 || p.damai) return; p.damai = 1; p.rel = cl(p.rel + 20); G().wib = cl(G().wib + 8); KS.mem(p, 'Berdamai denganku'); res(KS.av(p), '#bbf7d0', `${p.name} menatap tanganku lama, lalu menjabatnya. "Jangan kira aku akan mengalah di arena."`) },
    kakak() { const p = G().org && G().org.kakak; if (!p || sudah('kakak')) return; tandai('kakak'); p.rel = cl(p.rel + 4); KS.fx({ hea: 2 }); const n = qi(.8); res(KS.av(p), '#bfdbfe', `${p.name} menahan kekuatannya, tapi tetap membuatku terjungkal tiga kali. Qi +${big(n)}.` + KS.addQi(n)) },
    angkat() { const g = G(), m = S().ms; if (!m || g.mur.length >= 5 || sudah('angkat')) return; tandai('angkat'); const bk = m.rep >= 70 ? R(1, 2) : m.rep >= 30 ? R(0, 2) : R(0, 1), p = k.npc('Murid', 'Murid andalan', 55, R(10, 20), { cul: 1, bk, ah: 10 + bk * 8 }); g.mur.push(p); res(KS.av(p), '#bbf7d0', `${p.name} bersujud tiga kali. Bakatnya ${D().bakat[bk].toLowerCase()}.`) },
    bimbing(id) { const p = G().mur.find(z => z.id === id); if (!p || sudah('bm' + id)) return; tandai('bm' + id); p.ah = cl(p.ah + 6 + p.bk * 3, 0, 100); p.rel = cl(p.rel + 6); KS.mem(p, 'Kubimbing langsung'); res(KS.av(p), '#bbf7d0', `${p.name} mengulang jurus yang sama sampai matahari terbenam. Kekuatannya kini ${p.ah}.`) },
    sumber(id) { const p = G().mur.find(z => z.id === id), u = KS.msU(); if (!p || sudah('sb' + id) || C().stones < u) return; tandai('sb' + id); C().stones -= u; p.ah = cl(p.ah + 5, 0, 100); p.rel = cl(p.rel + 8); res('stone', '#99f6e4', `${p.name} memegang batu roh itu seperti memegang bintang.`) },
    misi(id, i) { const p = G().mur.find(z => z.id === id), x = D().misi[+i]; if (!p || !x || sudah('ms' + id) || !S().ms) return; tandai('ms' + id); if (p.ah >= x[1]) { const n = Math.round(KS.msI() * x[2]); C().stones += n; p.ah = cl(p.ah + 3, 0, 100); p.rel = cl(p.rel + 2); S().ms.rep = Math.min(100, S().ms.rep + 1); KS.mem(p, 'Berhasil: ' + x[0].toLowerCase()); res(KS.av(p), '#bbf7d0', `${p.name} pulang dengan jubah robek dan senyum lebar. +${big(n)} batu roh.`) } else { p.rel = cl(p.rel - 14); p.ah = Math.max(5, p.ah - 4); res(KS.av(p), '#fecaca', `${p.name} pulang ditandu. Misi itu terlalu berat, dan dia tahu aku yang mengirimnya.`) } },
    tetua(id) { const p = G().mur.find(z => z.id === id); if (!p || p.ttu || p.ah < 70 || p.rel < 70 || !S().ms) return; p.ttu = 1; p.kerja = 'Tetua sekte'; S().ms.rep = Math.min(100, S().ms.rep + 10); S().ms.mem += 5; KS.mem(p, 'Kuangkat menjadi Tetua'); res(KS.av(p), '#fde68a', `${p.name} menerima jubah Tetua. Lima murid baru datang karena namanya.`) },
    sapa(x) { k.sapa(x, (G().org || {})[x]) }
  };
  const daoLbr = () => Math.min(14, Math.max(0, C().r));
  return M;
})();
INTI.daftar({
  id: 'sekte', norm() { SKT.fix() }, tahun(t) { SKT.tahun(t) },
  sekteku() { SKT.fix(); const g = KS.S.sekte; return g.org ? KS.item('skt', 'hub', 'temple', '#bbf7d0', 'Kehidupan di sekte', `Wibawa ${Math.round(g.wib)} · guru, saingan, aula, kegiatan`, null, false, true) : '' },
  sektemilik() { SKT.fix(); return KS.item('skt', 'murid', 'star', '#fde68a', 'Murid andalan', `${KS.S.sekte.mur.length}/5 murid kubimbing sendiri`, null, false, true) },
  cari(id) { return SKT.cari(id) }, bukaOrang(id) { const g = KS.S.sekte; if (!SKT.cari(id)) return false; const x = g.org && Object.keys(g.org).find(z => g.org[z].id === id); KS.open(() => SKT.v(x ? 'org:' + x : 'mr:' + id)); return true },
  act: { skt: r => KS.open(() => SKT.v(r)), sq: v => { const [a, ...x] = v.split('|'); SKT.a[a] && SKT.a[a](...x) } }
});
