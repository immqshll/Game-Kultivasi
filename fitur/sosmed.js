/* ============================================================
   MEDIA SOSIAL
   Menu: Aktivitas > Kabarin > Beranda / Buat postingan / Postinganku / DM / Orang / Sponsor / Statistik
   Data di S.sosmed. Kanal video pekerjaan Influencer tetap di S.kanal. Data tetap: data/sosmed.js
   ============================================================ */
window.SOS = (function () {
  const M = {}, D = () => DATA.sosmed;
  const S = () => KS.S, G = () => KS.S.sosmed;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('sos', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('sm', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['m:' + k], tandai = k => { S().done['m:' + k] = 1 };
  const ep = () => KS.eco().price;
  const uid = () => Math.random().toString(36).slice(2, 9);
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const ang = n => n >= 1e6 ? (Math.round(n / 1e5) / 10).toString().replace('.', ',') + ' jt' : n >= 1e4 ? Math.round(n / 1e3) + ' rb' : Math.round(n).toLocaleString('id-ID');
  const Tp = id => D().topik.find(x => x[0] === id), Jn = id => D().jenis.find(x => x[0] === id), Gy = id => D().gaya.findIndex(x => x[0] === id);
  const POS = 6;

  /* ---------- data & migrasi ---------- */
  M.fix = () => {
    const st = S(); if (!st) return; if (!st.sosmed) st.sosmed = {}; const g = st.sosmed;
    if (!g.posts) g.posts = []; if (!g.sk) g.sk = { foto: 5, tulis: 5, video: 5, live: 5 }; if (!g.unf) g.unf = {}; if (!g.blok) g.blok = {}; if (!g.hist) g.hist = []; if (!g.kon) g.kon = []; if (!g.dm) g.dm = []; if (!g.feed) g.feed = []; if (!g.tw) g.tw = [];
    if (g.fol == null) g.fol = 0; if (g.per == null) g.per = 55; if (g.panas == null) g.panas = 0; if (!g.dr) g.dr = { jen: 'foto', top: 'harian', gay: 'jujur' }; if (g.view == null) g.view = 0; if (g.uang == null) g.uang = 0;
    if (!g.org) { g.org = {}; D().kreator.forEach((k, i) => { const x = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Kreator', x, R(20, 34), { rel: R(32, 45) }); p.name = ch(KS.NM[x]) + ' ' + ch(KS.SUR); p.kerja = k[0]; p.top = k[1]; p.fol = k[2]; g.org['c' + i] = p }) }
    if (g.akun && g.th !== st.age) { g.th = st.age; M.isiTahun() }
  };
  M.kenalan = () => S().people.filter(p => p.alive && p.age >= 10 && p.age < 90);
  M.semua = () => [...M.kenalan(), ...Object.values(G().org)];
  M.org = id => M.semua().find(p => p.id === id);
  M.cari = id => { const g = S() && S().sosmed; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };
  M.tren = () => { const r = INTI.acak('tren' + S().age + 'k'), L = D().topik.map(x => x[0]), a = Math.floor(r() * L.length); return [L[a], L[(a + 1 + Math.floor(r() * (L.length - 1))) % L.length]] };
  // beranda, pesan, dan tawaran baru tiap tahun; tersimpan sampai tahun berganti
  M.isiTahun = () => {
    const g = G(), kn = M.semua().filter(p => !g.unf[p.id] && !g.blok[p.id]), pick = (L, n) => L.slice().sort(() => Math.random() - .5).slice(0, n);
    g.feed = pick(kn, 8).map(p => { INTI.npcIsi(p); const kerja = (p.job || p.kerja) && Math.random() < .3, h = D().hobi[p.hobi]; return { u: uid(), id: p.id, t: kerja ? ch(D().kerja) : h && Math.random() < .65 ? h : ch(D().umum), l: p.fol ? Math.round(p.fol * .05) : R(8, 120) } });
    const L = pick(D().dm.map((x, i) => i), 5), kk = pick(M.kenalan().filter(p => !g.blok[p.id]), 5); g.dm = [];
    L.forEach(i => { if (g.dm.length >= 3) return; const x = D().dm[i]; if (x[0] === 'kenal') { const p = kk.pop(); if (p) g.dm.push({ u: uid(), i, id: p.id }) } else g.dm.push({ u: uid(), i, nm: ch(D().warganet) }) });
    g.tw = g.fol >= 1000 ? pick(D().sponsor.filter(x => !(x[0] === 'Jimat Kaya' && S().karma > 90)), 3).map(x => ({ u: uid(), m: x[0], bayar: bulat(Math.min(g.fol, 5e6) * 220 * x[3] * (.6 + g.per / 125) * (g.ver ? 1.25 : 1) * ep()), n: x[2] ? 2 : 1 })) : [];
  };

  /* ---------- hitungan ---------- */
  M.bahan = t => {
    const s = S(), sk = s.sk || {}, v = {
      harian: () => 25 + s.hap * .5, hobi: () => 30 + Math.max(sk.music || 0, sk.write || 0, sk.game || 0) * .65, karier: () => s.job ? 25 + s.job.perf * .45 + s.job.lvl * 4 : 35,
      kuliner: () => 35 + (window.RMH && s.rumah ? RMH.lv('dapur') * 15 : 0), rumah: () => window.RMH && s.rumah ? RMH.nyaman() : 30, gaya: () => s.loo * .75 + (window.BLJ ? (BLJ.efek().loo || 0) * 5 : 0),
      koleksi: () => window.LLG && s.lelang ? Math.min(95, 10 + s.lelang.kol.length * 9) : 10, usaha: () => s.biz ? 30 + (s.biz.rep || 40) * .6 : 0, kultivasi: () => s.cv.r >= 1 ? 40 + s.cv.r * 9 : 8, opini: () => s.sma * .85, amal: () => s.karma * .75
    }[t]; return Math.round(cl(v(), 0, 100));
  };
  // nilai postingan 0-100 beserta rinciannya
  M.nilai = d => {
    const g = G(), j = Jn(d.jen), sama = g.posts.filter(p => p.a === S().age && p.top === d.top).length, cam = window.BLJ && S().belanja && (d.jen === 'foto' || d.jen === 'video') ? Math.min(8, Math.round((BLJ.efek().kanal || 0) * 4)) : 0;
    const r = [['Bahan: ' + Tp(d.top)[3], Math.round(M.bahan(d.top) * .4)], ['Keahlian ' + j[1].toLowerCase(), Math.round(g.sk[d.jen] * .4)], ['Bentuk cocok dengan topik', j[3].includes(d.top) ? 8 : 0], ['Kamera', cam],
      ['Gaya', d.gay === 'lucu' ? Math.round((S().hap - 45) / 6) : d.gay === 'rapi' ? Math.round(g.sk.foto / 10) : d.gay === 'jujur' ? 4 : 0], ['Ciri khas akun', g.akun && g.akun.niche === d.top ? 8 : 0], ['Topik terlalu sering', sama >= 2 ? -8 * (sama - 1) : 0]];
    return { r, n: Math.round(cl(r.reduce((a, x) => a + x[1], 0), 3, 100)) };
  };
  M.jangkau = d => { const g = G(); return (60 + M.kenalan().length * 4 + g.fol * .4) * Math.pow(M.nilai(d).n / 50, 2) * (M.tren().includes(d.top) ? 1.5 : 1) * (d.gay === 'panas' ? 1.6 : 1) * (g.ver ? 1.15 : 1) * (.5 + g.per / 110) };
  M.gelar = () => D().gelar.filter(x => G().fol >= x[0]).pop()[1];
  M.targetFame = () => { const f = G().fol; return f < 1000 ? 0 : Math.min(90, Math.round((Math.log10(f) - 3) * 20 + 3)) };
  const warta = () => G().panas >= 60 ? ['Panas', '#ef4444'] : G().panas >= 30 ? ['Mulai ramai', '#d97706'] : ['Tenang', '#22c55e'];
  const tambah = n => { const g = G(); g.fol = Math.max(0, Math.round(g.fol + n)) };

  /* ---------- akhir tahun ---------- */
  M.tahun = t => {
    const st = S(), g = st.sosmed; if (!g || !g.akun || st.world === 'abadi' || st.jail) return M.fix(); const ini = g.posts.filter(p => p.a === st.age - 1).length, f0 = g.hist.length ? g.hist[g.hist.length - 1].f : 0;
    g.kon.forEach(k => { if (k.sisa > 0) { g.per = cl(g.per - 10); const d = Math.min(Math.round(k.bayar * .5), Math.max(0, st.money)); st.money -= d; INTI.catat(-d, 'Denda sponsor ' + k.m, 'sosmed'); t.push(`Aku tidak menyelesaikan kontrak ${k.m}. Denda ${rp(d)} dan kepercayaan pengikut turun.`) } }); g.kon = [];
    if (!ini) { tambah(-g.fol * .08) } if (g.panas >= 60) { tambah(-g.fol * .12); KS.fx({ hap: -4 }); t.push('Hujatan di media sosial tidak berhenti. Banyak yang berhenti mengikutiku.') }
    if (g.ver && g.view > 0) { const v = Math.round(Math.min(g.view * 12 * ep(), 5e8 * ep())); if (v >= 1e5) { INTI.terima(v, 'Iklan ' + D().app, 'sosmed'); g.uang += v; t.push(`Iklan di akunku menghasilkan ${rp(v)}.`) } }
    const tf = M.targetFame(); if (st.fame < tf) KS.fx({ fame: Math.min(4, tf - st.fame) });
    g.view = 0; g.panas = cl(g.panas - 15); g.hist.push({ a: st.age, f: g.fol }); if (g.hist.length > 30) g.hist.shift(); if (f0 && g.fol > f0 * 1.3) t.push(`Pengikutku di ${D().app} kini ${ang(g.fol)}.`);
    Object.values(g.org).forEach(p => { p.age++; p.fol = Math.round(p.fol * (1.02 + Math.random() * .08)); if (p.rel > 50) p.rel-- }); M.fix();
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  M.v = r => { M.fix(); const s = String(r), n = s.indexOf(':'), k = n < 0 ? s : s.slice(0, n); if (!G().akun) return V.daftar(); (V[k] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
  const back = r => () => KS.open(() => M.v(r));
  V.daftar = () => {
    const g = G(), def = (S().name || 'aku').toLowerCase().replace(/[^a-z0-9]/g, '') + '.' + S().age, nn = g.nicheD || 'harian';
    KS.sheet('Daftar ' + D().app, `<p class="sub">Buat akun untuk melihat kabar orang yang kukenal, membuat postingan, dan membangun pengikut.</p><label for="sosnm">Nama pengguna</label><input id="sosnm" maxlength="18" autocomplete="off" autocapitalize="none" value="${esc(g.nmD || def)}"><div class="sec">Ciri khas akun</div><p class="sub">Topik andalan. Postingan bertopik ini nilainya +8. Bisa diganti nanti.</p>` + D().topik.map(x => act('niche|' + x[0], x[2], nn === x[0] ? '#fde68a' : '#fff', x[1] + (nn === x[0] ? ' (dipilih)' : ''), 'Bahan: ' + x[3])).join('') + act('daftar', 'phone', '#bbf7d0', 'Buat akun', 'Orang yang kukenal otomatis kuikuti'), ov => { const el = ov.querySelector('#sosnm'); el.oninput = () => { g.nmD = el.value } }, () => KS.tab('aktivitas'));
  };
  V.hub = () => {
    const g = G(), w = warta(), sisa = INTI.sisa('pos', POS), tr = M.tren(), bk = g.kon.filter(k => k.sisa > 0).length, nd = g.dm.filter(x => !x.ok).length, nk = g.posts.reduce((a, p) => a + p.kom.filter(k => !k.ok).length, 0);
    let h = `<div class="pv"><div class="pva">${KS.av(S())}</div><div><b>@${esc(g.akun.nm)}${g.ver ? ' <span style="color:#3b82f6" aria-label="terverifikasi">✔</span>' : ''}</b><p class="sub">${M.gelar()} · khas ${Tp(g.akun.niche)[1].toLowerCase()}</p><b>${ang(g.fol)} pengikut</b></div></div>` + KS.wbar('Kepercayaan', Math.round(g.per), '#3b82f6') + KS.wbar(`Suasana <span style="color:${w[1]}">${w[0]}</span>`, Math.round(g.panas), w[1]) + `<p class="story">Sedang tren: <b>${tr.map(x => Tp(x)[1]).join('</b> dan <b>')}</b></p>`;
    h += `<div class="sec">Akun</div>` + nav('buat', 'star', '#fde68a', 'Buat postingan', `Sisa ${sisa}× tahun ini`, null, false, sisa > 0) + nav('feed', 'heart', '#fbcfe8', 'Beranda', `${g.feed.length} kabar dari orang yang kuikuti`) + nav('pos', 'scroll', '#bfdbfe', 'Postinganku', nk ? `${nk} komentar belum dibalas` : `${g.posts.length} postingan terakhir`) + nav('dm', 'phone', '#bbf7d0', 'Pesan pribadi', nd ? `${nd} pesan baru` : 'Tidak ada pesan baru') + nav('org', 'cat', '#fed7aa', 'Orang', 'Ikuti, berhenti ikuti, blokir, kolaborasi');
    h += `<div class="sec">Berkembang</div>` + nav('spon', 'money', '#bbf7d0', 'Sponsor', g.fol < 1000 ? 'Terbuka setelah 1.000 pengikut' : bk ? `${bk} kontrak belum selesai` : `${g.tw.length} tawaran tahun ini`) + nav('stat', 'chart', '#ddd6fe', 'Statistik & verifikasi', 'Pertumbuhan, keahlian, centang biru') + nav('jaga', 'cross', '#fff', 'Kelola akun', 'Klarifikasi, rehat, ganti ciri khas, promosi silang');
    KS.sheet(D().app, h, null, () => KS.tab('aktivitas'));
  };
  V.buat = () => {
    const g = G(), d = g.dr, n = M.nilai(d), sisa = INTI.sisa('pos', POS), kon = g.kon.find(k => k.sisa > 0 && k.top === d.top);
    let h = nav('pj', Jn(d.jen)[2], '#bfdbfe', 'Bentuk: ' + Jn(d.jen)[1], Jn(d.jen)[4]) + nav('pt', Tp(d.top)[2], '#fde68a', 'Topik: ' + Tp(d.top)[1], M.tren().includes(d.top) ? 'Sedang tren! Jangkauan ×1,5' : 'Bahan dari ' + Tp(d.top)[3]) + nav('pg', 'music', '#fbcfe8', 'Gaya: ' + D().gaya[Gy(d.gay)][1], D().gaya[Gy(d.gay)][2]);
    h += `<div class="wcard"><p class="story">"${esc(D().teks[d.top][Gy(d.gay)])}"</p>` + KS.wbar('Perkiraan mutu', n.n, n.n >= 60 ? '#22c55e' : n.n >= 40 ? '#d4a017' : '#ef4444') + n.r.filter(x => x[1]).map(x => INTI.baris(x[0], (x[1] > 0 ? '+' : '−') + Math.abs(x[1]))).join('') + INTI.baris('Perkiraan dilihat', ang(M.jangkau(d)) + '×') + `</div>`;
    if (kon) h += `<p class="story">Postingan ini sekaligus memenuhi kontrak ${esc(kon.m)}.</p>`;
    h += act('unggah', 'star', '#bbf7d0', 'Unggah', `Sisa ${sisa}× tahun ini · keahlian ${Jn(d.jen)[1].toLowerCase()} naik`, null, !sisa || !!S().jail || (d.top === 'usaha' && !S().biz));
    KS.sheet('Buat postingan', h, null, back('hub'));
  };
  V.pj = () => KS.sheet('Bentuk postingan', D().jenis.map(x => act('set|jen|' + x[0], x[2], G().dr.jen === x[0] ? '#fde68a' : '#fff', x[1], `${x[4]} · keahlian ${Math.round(G().sk[x[0]])}`)).join(''), null, back('buat'));
  V.pt = () => KS.sheet('Topik', D().topik.map(x => { const no = x[0] === 'usaha' && !S().biz; return act('set|top|' + x[0], x[2], G().dr.top === x[0] ? '#fde68a' : '#fff', x[1] + (M.tren().includes(x[0]) ? ' · tren' : ''), no ? 'Belum punya usaha' : `Bahan ${M.bahan(x[0])}/100 dari ${x[3]}`, null, no) }).join(''), null, back('buat'));
  V.pg = () => KS.sheet('Gaya', D().gaya.map((x, i) => act('set|gay|' + x[0], ['heart', 'dice', 'star', 'bolt'][i], G().dr.gay === x[0] ? '#fde68a' : '#fff', x[1], x[2])).join(''), null, back('buat'));
  V.feed = () => {
    const L = G().feed.map(f => [f, M.org(f.id)]).filter(x => x[1] && !G().blok[x[1].id]);
    KS.sheet('Beranda', L.length ? `<p class="sub">Kabar terbaru dari orang yang kuikuti. Komentar yang pas dengan sifatnya membuat kalian makin dekat.</p>` + L.map(([f, p]) => nav('fd:' + f.u, KS.av(p), '', p.name, `"${esc(f.t)}"${f.sk ? ' · kusukai' : ''}${f.km ? ' · kukomentari' : ''}`, ang(f.l) + ' ♥')).join('') : '<p class="story">Beranda sepi. Ikuti lebih banyak orang.</p>', null, back('hub'));
  };
  V.fd = u => {
    const f = G().feed.find(x => x.u === u), p = f && M.org(f.id); if (!p) return V.feed(); const L = ['Komentar hangat', 'Komentar bercanda', 'Komentar pedas'];
    KS.sheet(p.name, `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.type)} · ${p.tr} · hubungan ${p.rel}%</p></div></div><div class="wcard"><p class="story">"${esc(f.t)}"</p><p class="sub">${ang(f.l)} suka</p></div>` + (f.bl ? `<p class="story">${esc(f.bl)}</p>` : '') + act('suka|' + u, 'heart', '#fbcfe8', f.sk ? 'Sudah kusukai' : 'Suka', 'Hubungan +1', null, !!f.sk) + L.map((x, i) => act(`kom|${u}|${i}`, ['herb', 'dice', 'bolt'][i], ['#bbf7d0', '#fde68a', '#fecaca'][i], x, ['Memuji dan menyemangati', 'Meledek dengan akrab', 'Menyindir. Suasana akunku ikut memanas'][i], null, !!f.km)).join('') + act('bagi|' + u, 'star', '#bfdbfe', f.bg ? 'Sudah kubagikan' : 'Bagikan ke pengikutku', G().fol >= 1000 ? 'Hubungan +4, pengikutku banyak' : 'Hubungan +2', null, !!f.bg) + nav('prof:' + p.id, 'cat', '#fed7aa', 'Lihat profilnya', ''), null, back('feed'));
  };
  V.pos = () => { const L = G().posts; KS.sheet('Postinganku', L.length ? L.map(p => nav('ps:' + p.u, Tp(p.top)[2], p.n >= 60 ? '#bbf7d0' : p.n >= 40 ? '#fff' : '#e5e7eb', `${Jn(p.jen)[1]} · ${Tp(p.top)[1]}`, `Umur ${p.a} · ${ang(p.v)} dilihat · ${ang(p.s)} suka${p.kom.some(k => !k.ok) ? ' · ada komentar' : ''}`, (p.f >= 0 ? '+' : '−') + ang(Math.abs(p.f)))).join('') : '<p class="story">Belum ada postingan.</p>', null, back('hub')) };
  V.ps = u => {
    const p = G().posts.find(x => x.u === u); if (!p) return V.pos();
    let h = `<div class="wcard"><p class="story">"${esc(D().teks[p.top][Gy(p.gay)])}"</p>` + INTI.baris('Mutu', p.n + '/100') + INTI.baris('Dilihat', ang(p.v)) + INTI.baris('Suka', ang(p.s)) + INTI.baris('Dibagikan', ang(p.b)) + INTI.baris('Pengikut baru', (p.f >= 0 ? '+' : '−') + ang(Math.abs(p.f))) + (p.sp ? INTI.baris('Sponsor', esc(p.sp)) : '') + `</div><div class="sec">Komentar</div>`;
    h += p.kom.map((k, i) => { const o = k.id && M.org(k.id), nm = o ? o.name : '@' + (k.nm || 'pengguna'); return nav(`ko:${u}:${i}`, o ? KS.av(o) : 'cat', '#fff', nm, `"${esc(k.t)}"`, k.ok || 'Balas', !!k.ok) }).join('') + act('hapus|' + u, 'skull', '#e5e7eb', 'Hapus postingan', p.gay === 'panas' ? 'Suasana mendingin 6' : 'Tidak bisa dikembalikan');
    KS.sheet(Tp(p.top)[1], h, null, back('pos'));
  };
  V.ko = x => {
    const [u, i] = x.split(':'), p = G().posts.find(z => z.u === u), k = p && p.kom[+i]; if (!k) return V.pos(); const o = k.id && M.org(k.id);
    KS.sheet('Balas komentar', `<div class="wcard"><b>${esc(o ? o.name : '@' + (k.nm || 'pengguna'))}</b><p class="story">"${esc(k.t)}"</p></div>` + [['ramah', 'herb', '#bbf7d0', 'Balas ramah', k.j === 'hujat' ? 'Kepercayaan +2, suasana mendingin' : 'Kepercayaan +1'], ['lucu', 'dice', '#fde68a', 'Balas bercanda', S().hap >= 50 ? 'Mood bagus, jawabanku pasti lucu' : 'Mood jelek, bisa terdengar sinis'], ['serang', 'bolt', '#fecaca', 'Balas menyerang', 'Dilihat banyak orang, suasana memanas'], ['hapus', 'skull', '#e5e7eb', 'Hapus komentar', k.j === 'hujat' ? 'Bersih, tapi sebagian orang sadar' : 'Dia pasti kecewa']].map(z => act(`balas|${u}|${i}|${z[0]}`, z[1], z[2], z[3], z[4], null, !!k.ok)).join(''), null, back('ps:' + u));
  };
  const dariDm = x => { const o = x.id && M.org(x.id); return o ? o.name : '@' + (x.nm || 'pengguna') };
  V.dm = () => { const L = G().dm; KS.sheet('Pesan pribadi', (L.length ? L.map(x => { const o = x.id && M.org(x.id); return nav('dp:' + x.u, o ? KS.av(o) : 'mask', '#fff', dariDm(x), x.ok ? esc(x.ok) : `"${esc(D().dm[x.i][1])}"`, x.ok ? 'Selesai' : 'Baru', false, !x.ok) }).join('') : '<p class="story">Kotak masuk kosong.</p>') + `<div class="sec">Kirim pesan</div>` + nav('org', 'phone', '#bbf7d0', 'Pilih orang', 'Sapa atau ajak kolaborasi dari profilnya'), null, back('hub')) };
  V.dp = u => { const x = G().dm.find(z => z.u === u); if (!x) return V.dm(); const d = D().dm[x.i]; KS.sheet(dariDm(x), `<div class="wcard"><p class="story">"${esc(d[1])}"</p></div>` + (x.ok ? `<p class="story">${esc(x.ok)}</p>` : d[2].map((o, i) => { const b = o[1].uang < 0 ? -o[1].uang * ep() : 0; return act(`jdm|${u}|${i}`, 'phone', '#fff', o[0], '', b ? rp(bulat(b)) : null, b > S().money && b > 0) }).join('')), null, back('dm')) };
  V.org = () => {
    const g = G(), baris = p => nav('prof:' + p.id, KS.av(p), g.blok[p.id] ? '#e5e7eb' : '', p.name, `${p.kerja || p.type}${p.fol ? ' · ' + ang(p.fol) + ' pengikut' : ''}${g.blok[p.id] ? ' · diblokir' : g.unf[p.id] ? ' · tidak kuikuti' : ''}`, p.rel + '%');
    KS.sheet('Orang', `<div class="sec">Kreator</div>` + Object.values(g.org).map(baris).join('') + `<div class="sec">Yang kukenal</div>` + (M.kenalan().map(baris).join('') || '<p class="story">Belum ada kenalan.</p>'), null, back('hub'));
  };
  V.prof = id => {
    const p = M.org(id); if (!p) return V.org(); const g = G(), kr = !!p.fol, f = g.feed.filter(x => x.id === id), blok = !!g.blok[id], cocok = kr ? p.fol : 0;
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.kerja || p.type)} · ${p.tr}</p>${KS.wbar(KS.relMood(p.rel)[0], p.rel, KS.relMood(p.rel)[1])}</div></div>` + (kr ? INTI.baris('Pengikut', ang(p.fol)) + INTI.baris('Topik andalan', Tp(p.top)[1]) : INTI.baris('Mengikutiku', p.rel >= 40 && !blok ? 'Ya' : 'Tidak')) + f.map(x => `<p class="story">"${esc(x.t)}"</p>`).join('');
    if (kr && p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    h += `<div class="sec">Aksi</div>` + act('ikuti|' + id, 'heart', '#fbcfe8', g.unf[id] ? 'Ikuti' : 'Berhenti mengikuti', g.unf[id] ? 'Kabarnya muncul lagi di beranda tahun depan' : p.rel >= 60 ? 'Dia bisa tersinggung' : 'Kabarnya hilang dari beranda', null, blok) + act('sapa|' + id, 'phone', '#bfdbfe', 'Kirim pesan', 'Hubungan +3', null, blok || sudah('sp' + id)) +
      act('kolab|' + id, 'star', '#fde68a', 'Ajak kolaborasi', sudah('kolab') ? 'Sudah kolaborasi tahun ini' : kr ? 'Butuh hubungan 50 dan pengikutku minimal 5% miliknya' : 'Butuh hubungan 50 · pengikut naik sedikit, makin akrab', null, blok || sudah('kolab') || p.rel < 50 || (kr && g.fol < cocok * .05)) + (kr ? act('sindir|' + id, 'bolt', '#fecaca', 'Sindir di postingan', 'Perhatian besar, hubungan −15, suasana memanas', null, blok || sudah('sindir')) + KS.item('hdhPilih', id, 'herb', '#bbf7d0', 'Beri hadiah', 'Pilih sesuai seleranya') : '') + act('blokir|' + id, 'skull', '#e5e7eb', blok ? 'Buka blokir' : 'Blokir', blok ? '' : 'Tidak bisa berkomentar atau mengirim pesan · hubungan −12');
    KS.sheet('Profil', h, null, back('org'));
  };
  const SP = m => D().sponsor.find(x => x[0] === m);
  V.spon = () => {
    const g = G(); let h = `<p class="sub">Tawaran datang tiap tahun mengikuti jumlah pengikut dan kepercayaan. Bayaran diterima setelah semua postingannya tayang, sudah dipotong pajak 10%.</p>` + INTI.baris('Total dari media sosial', rp(g.uang));
    if (g.kon.length) h += `<div class="sec">Kontrak berjalan</div>` + g.kon.map(k => INTI.baris(`${esc(k.m)} · topik ${Tp(k.top)[1].toLowerCase()}`, k.sisa > 0 ? `kurang ${k.sisa} postingan` : 'selesai')).join('') + nav('buat', 'star', '#fde68a', 'Buat postingan', 'Pakai topik yang diminta sponsor');
    h += `<div class="sec">Tawaran</div>` + (g.fol < 1000 ? '<p class="story">Belum ada yang melirik. Kumpulkan 1.000 pengikut dulu.</p>' : g.tw.length ? g.tw.map(w => { const s = SP(w.m); return nav('tw:' + w.u, s[2] ? 'gate' : 'mask', s[2] ? '#fff' : '#fecaca', w.m, `${s[4]} · ${w.n} postingan ${Tp(s[1])[1].toLowerCase()}`, rp(w.bayar)) }).join('') : '<p class="story">Semua tawaran tahun ini sudah dijawab.</p>');
    KS.sheet('Sponsor', h, null, back('hub'));
  };
  V.tw = u => {
    const w = G().tw.find(x => x.u === u); if (!w) return V.spon(); const s = SP(w.m);
    KS.sheet(w.m, `<div class="wcard"><b>${esc(w.m)}</b><p class="sub">Menawarkan kerja sama untuk ${s[4]}.</p>` + INTI.baris('Bayaran', rp(w.bayar)) + INTI.baris('Syarat', `${w.n} postingan ${Tp(s[1])[1].toLowerCase()} tahun ini`) + INTI.baris('Kalau gagal', 'Denda 50% dan kepercayaan −10') + `</div>` + (s[2] ? '' : '<p class="story">Ada yang janggal. Produk ini banyak dikeluhkan orang. Kalau kuterima, kepercayaan −18 dan karma −6.</p>') + act('terima|' + u, 'money', '#bbf7d0', 'Terima', G().kon.length >= 2 ? 'Maksimal 2 kontrak per tahun' : INTI.sisa('pos', POS) < w.n ? 'Sisa jatah postingan tidak cukup' : '', null, G().kon.length >= 2 || INTI.sisa('pos', POS) < w.n) + act('tawar|' + u, 'dice', '#fde68a', 'Negosiasi bayaran', w.neg ? 'Sudah dinegosiasi' : 'Jawaban tepat menaikkan bayaran sampai 30%', null, !!w.neg) + act('tolak|' + u, 'skull', '#e5e7eb', 'Tolak', s[2] ? '' : 'Kepercayaan +2'), null, back('spon'));
  };
  const syaratVer = () => { const g = G(); return [['10.000 pengikut', g.fol >= 1e4], ['Kepercayaan 60', g.per >= 60], ['Umur akun 2 tahun', S().age - g.akun.a >= 2], ['10 postingan', (g.jml || 0) >= 10], ['Suasana tidak panas', g.panas < 60]] };
  V.stat = () => {
    const g = G(), sv = syaratVer(), top = g.top, mx = Math.max(1, ...g.hist.map(x => x.f)), kl = bulat(1e6 * ep());
    let h = `<div class="wcard">` + INTI.baris('Pengikut', ang(g.fol)) + INTI.baris('Dilihat tahun ini', ang(g.view)) + INTI.baris('Jumlah postingan', g.jml || 0) + (top ? INTI.baris('Terbaik', `${Tp(top.top)[1]} (${ang(top.v)} dilihat)`) : '') + INTI.baris('Ketenaran yang bisa dicapai', M.targetFame()) + `</div>`;
    if (g.hist.length) h += `<div class="sec">Pengikut per tahun</div>` + g.hist.slice(-8).map(x => `<div class="kz-row"><span>Umur ${x.a}</span><i style="flex:1;margin:0 8px;height:8px;align-self:center"><i style="display:block;height:8px;border-radius:4px;background:var(--jade);width:${Math.max(2, Math.round(x.f / mx * 100))}%"></i></i><b>${ang(x.f)}</b></div>`).join('');
    h += `<div class="sec">Keahlian</div>` + D().jenis.map(j => KS.wbar(j[1], Math.round(g.sk[j[0]]), '#3b82f6')).join('') + act('kelas', 'book', '#ddd6fe', 'Ikut kelas kreator', sudah('kelas') ? 'Sudah tahun ini' : '3 soal · semua keahlian naik sesuai jawaban', rp(kl), sudah('kelas') || S().money < kl);
    h += `<div class="sec">Centang biru</div>` + (g.ver ? '<p class="story">Akunku terverifikasi. Jangkauan +15%, bayaran sponsor +25%, dan iklan menghasilkan uang.</p>' : sv.map(x => INTI.baris(x[0], x[1] ? '✔' : 'belum')).join('') + act('ver', 'crown', '#bfdbfe', 'Ajukan verifikasi', 'Semua syarat harus terpenuhi', null, sv.some(x => !x[1])));
    KS.sheet('Statistik', h, null, back('hub'));
  };
  V.jaga = () => {
    const g = G(), kn = S().kanal && S().kanal.vid > 0, bz = S().biz;
    KS.sheet('Kelola akun', `<div class="sec">Suasana (${Math.round(g.panas)})</div>` + act('klar', 'scroll', '#bfdbfe', 'Klarifikasi & minta maaf', g.panas < 20 ? 'Tidak ada masalah yang perlu dijelaskan' : `Hasil tergantung kepercayaan (${Math.round(g.per)}) dan karma`, null, g.panas < 20 || sudah('klar')) + act('rehat', 'lotus', '#bbf7d0', 'Rehat dari media sosial', 'Bahagia +6, sehat +2, suasana −25 · pengikut −3%, jatah postingan tahun ini habis', null, sudah('rehat') || !INTI.sisa('pos', POS)) +
      `<div class="sec">Promosi silang</div>` + act('kanal', 'phone', '#fde68a', 'Promosikan kanal videoku', kn ? `Penonton kanal bertambah ${ang(g.fol * .02)}` : 'Belum punya kanal video dari pekerjaan Influencer', null, !kn || sudah('kanal') || g.fol < 100) + act('biz', 'money', '#fde68a', 'Promosikan usahaku', bz ? `Pengenalan usaha +${M.naikBiz()}` : 'Belum punya usaha', null, !bz || sudah('biz') || g.fol < 100) +
      `<div class="sec">Ciri khas (${Tp(g.akun.niche)[1]})</div>` + D().topik.map(x => act('niche|' + x[0], x[2], g.akun.niche === x[0] ? '#fde68a' : '#fff', x[1], '', null, g.akun.niche === x[0] || sudah('niche'))).join(''), null, back('hub'));
  };
  M.naikBiz = () => Math.max(1, Math.min(15, Math.round(Math.log10(Math.max(10, G().fol)) * 2.4 * (.5 + G().per / 100))));

  /* ============================================================
     AKSI
     ============================================================ */
  const komen = (p, g) => {
    const L = M.semua().filter(x => !g.blok[x.id]).sort(() => Math.random() - .5), out = [], jh = (p.n < 35 ? 1 : 0) + (p.gay === 'panas' ? 1 : 0) + (g.panas >= 40 ? 1 : 0);
    for (let i = 0; i < 3; i++) { const j = i < jh ? 'hujat' : i === 2 ? 'tanya' : 'puji', o = j === 'hujat' ? L.find(x => x.rel < 35) : L.filter(x => x.rel >= 45 && !out.some(k => k.id === x.id))[0]; out.push(o && (j === 'hujat' || i < 2) ? { id: o.id, j, t: ch(D().komentar[j]) } : { nm: ch(D().warganet), j, t: ch(D().komentar[j]) }) } return out;
  };
  M.a = {
    niche(k) { const g = G(); if (!g.akun) { g.nicheD = k; return KS.save() } if (sudah('niche')) return; tandai('niche'); g.akun.niche = k; res(Tp(k)[2], '#fde68a', `Mulai sekarang akunku dikenal dengan topik ${Tp(k)[1].toLowerCase()}.`) },
    daftar() { const g = G(), v = String(g.nmD || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 18) || (S().name || 'aku').toLowerCase().replace(/[^a-z0-9]/g, '') + '.' + S().age; g.akun = { nm: v, niche: g.nicheD || 'harian', a: S().age }; g.fol = M.kenalan().filter(p => p.rel >= 40).length + Math.round(Math.pow(S().fame, 2) * 4); g.th = null; delete g.nmD; delete g.nicheD; M.fix(); res('phone', '#bfdbfe', `Akun @${v} sudah jadi. ${g.fol} orang langsung mengikutiku.`) },
    set(k, v) { const d = G().dr; if (!(k in d)) return; d[k] = v; KS.setLast(() => M.v('buat')); KS.save() },
    unggah() {
      const g = G(), d = g.dr; if (d.top === 'usaha' && !S().biz) return; if (!INTI.kuota('pos', POS, 'Jatah postingan tahun ini habis')) return;
      const m = M.nilai(d), v = Math.max(5, Math.round(M.jangkau(d) * R(90, 110) / 100)), s = Math.round(v * (.05 + m.n / 700)), b = Math.round(v * m.n / 4000 * (M.tren().includes(d.top) ? 1.4 : 1)), f = Math.round(v * .045 * (m.n / 55) / (1 + g.fol / 8e6) - (m.n < 30 ? g.fol * .01 : 0)), kon = g.kon.find(k => k.sisa > 0 && k.top === d.top);
      const p = { u: uid(), jen: d.jen, top: d.top, gay: d.gay, a: S().age, n: m.n, v, s, b, f, kom: [] }; let x = '';
      p.kom = komen(p, g); tambah(f); g.view += v; g.jml = (g.jml || 0) + 1; g.sk[d.jen] = cl(g.sk[d.jen] + (m.n >= 60 ? 2 : 3)); if (d.gay === 'jujur') g.per = cl(g.per + 2); if (d.gay === 'panas') { g.per = cl(g.per - 4); g.panas = cl(g.panas + 14) } if (d.gay === 'lucu') KS.fx({ hap: 1 });
      if (d.top === 'usaha' && S().biz.aw != null) S().biz.aw = cl(S().biz.aw + 2); if (d.top === 'amal') KS.fx({ karma: d.gay === 'panas' ? -1 : 1 });
      if (kon) { kon.sisa--; p.sp = kon.m; if (kon.sisa <= 0) { const n = Math.round(kon.bayar * .9); INTI.terima(n, 'Sponsor ' + kon.m, 'sosmed'); g.uang += n; x = ` Kontrak ${kon.m} selesai dan ${rp(n)} masuk rekening.` } else x = ` Kontrak ${kon.m} tinggal ${kon.sisa} postingan lagi.` }
      if (!g.top || v > g.top.v) g.top = { v, top: d.top, a: S().age }; g.posts.unshift(p); g.posts.length = Math.min(12, g.posts.length); KS.setLast(() => M.v('ps:' + p.u));
      res(Tp(d.top)[2], m.n >= 60 ? '#bbf7d0' : m.n >= 40 ? '#fde68a' : '#e5e7eb', `${m.n >= 75 ? 'Meledak!' : m.n >= 55 ? 'Sambutannya bagus.' : m.n >= 40 ? 'Lumayan ramai.' : 'Sepi. Hanya beberapa yang peduli.'} Dilihat ${ang(v)} kali, ${ang(s)} suka, ${f >= 0 ? '+' : '−'}${ang(Math.abs(f))} pengikut.${x}`);
    },
    suka(u) { const f = G().feed.find(x => x.u === u), p = f && M.org(f.id); if (!p || f.sk) return; f.sk = 1; f.l++; p.rel = cl(p.rel + 1); KS.save(); KS.toast('Disukai') },
    kom(u, i) { const g = G(), f = g.feed.find(x => x.u === u), p = f && M.org(f.id); if (!p || f.km) return; const d = (D().reaksi[p.tr] || [3, 2, -8])[+i]; f.km = 1; p.rel = cl(p.rel + d); if (+i === 2) { g.panas = cl(g.panas + 5); KS.mem(p, 'Kukomentari pedas di ' + D().app) } f.bl = d >= 4 ? `${p.name} membalas: "Hahaha, kamu memang paling mengerti aku!"` : d > 0 ? `${p.name} menyukai komentarku.` : d === 0 ? `${p.name} hanya membacanya.` : `${p.name} membalas: "Maksudmu apa?"`; res(KS.av(p), d > 0 ? '#bbf7d0' : '#fecaca', f.bl + ` Hubungan ${d >= 0 ? '+' : '−'}${Math.abs(d)}.`) },
    bagi(u) { const f = G().feed.find(x => x.u === u), p = f && M.org(f.id); if (!p || f.bg) return; f.bg = 1; const n = G().fol >= 1000 ? 4 : 2; p.rel = cl(p.rel + n); f.l += Math.round(G().fol * .02) + 3; KS.save(); KS.toast('Dibagikan. Hubungan +' + n) },
    balas(u, i, c) {
      const g = G(), p = g.posts.find(x => x.u === u), k = p && p.kom[+i]; if (!k || k.ok) return; const o = k.id && M.org(k.id), h = k.j === 'hujat'; let r = 0, t;
      if (c === 'ramah') { r = 2; g.per = cl(g.per + (h ? 2 : 1)); if (h) g.panas = cl(g.panas - 4); t = h ? 'Balasanku yang tenang membuat dia salah tingkah. Pengikut lain memujiku.' : 'Dia senang komentarnya dibalas.' }
      else if (c === 'lucu') { if (S().hap >= 50) { r = 3; tambah(g.fol * .002 + 2); g.per = cl(g.per + 1); t = 'Balasanku malah dapat banyak suka. Suasana jadi cair.' } else { r = -2; g.panas = cl(g.panas + 3); t = 'Niatnya bercanda, tapi terdengar sinis.' } }
      else if (c === 'serang') { r = -10; g.panas = cl(g.panas + 10); g.per = cl(g.per - 3); tambah(g.fol * .004 + 3); t = 'Perdebatan kami jadi tontonan. Pengikut naik sedikit, tapi suasana memanas.' }
      else { r = -4; g.per = cl(g.per - (h ? 1 : 3)); t = 'Komentar itu kuhapus. Ada yang sempat menyimpan tangkapan layarnya.' }
      if (o) { o.rel = cl(o.rel + r); if (r <= -10) KS.mem(o, 'Kuserang di kolom komentar') } k.ok = c === 'hapus' ? 'Dihapus' : 'Dibalas'; KS.setLast(() => M.v('ps:' + u)); res('phone', r >= 0 ? '#bbf7d0' : '#fecaca', t);
    },
    hapus(u) { const g = G(), p = g.posts.find(x => x.u === u); if (!p) return; g.posts = g.posts.filter(x => x !== p); if (p.gay === 'panas') g.panas = cl(g.panas - 6); KS.setLast(() => M.v('pos')); KS.save(); KS.toast('Postingan dihapus') },
    jdm(u, i) {
      const g = G(), x = g.dm.find(z => z.u === u); if (!x || x.ok) return; const o = D().dm[x.i][2][+i], e = o[1], p = x.id && M.org(x.id);
      if (e.uang < 0) { if (!INTI.bayar(bulat(-e.uang * ep()), 'Dari pesan ' + D().app, 'sosmed')) return } else if (e.uang) INTI.terima(bulat(e.uang * ep()), 'Dari pesan ' + D().app, 'sosmed');
      if (p && e.rel) { p.rel = cl(p.rel + e.rel); if (Math.abs(e.rel) >= 5) KS.mem(p, e.rel > 0 ? 'Kutemani lewat pesan' : 'Kecewa dengan balasanku') } KS.fx({ hap: e.hap || 0, karma: e.karma || 0 }); g.per = cl(g.per + (e.per || 0)); g.panas = cl(g.panas + (e.panas || 0)); if (e.fol) tambah(e.fol); x.ok = o[2]; KS.setLast(() => M.v('dm')); res(p ? KS.av(p) : 'phone', '#bfdbfe', o[2]);
    },
    ikuti(id) { const g = G(), p = M.org(id); if (!p) return; if (g.unf[id]) delete g.unf[id]; else { g.unf[id] = 1; g.feed = g.feed.filter(f => f.id !== id); if (p.rel >= 60) { p.rel = cl(p.rel - 5); KS.mem(p, 'Aku berhenti mengikutinya') } } KS.save(); KS.toast(g.unf[id] ? 'Berhenti mengikuti' : 'Mengikuti') },
    blokir(id) { const g = G(), p = M.org(id); if (!p) return; if (g.blok[id]) { delete g.blok[id]; KS.save(); return KS.toast('Blokir dibuka') } g.blok[id] = 1; p.rel = cl(p.rel - 12); KS.mem(p, 'Kublokir di ' + D().app); g.dm = g.dm.filter(x => x.id !== id || x.ok); res(KS.av(p), '#e5e7eb', `${p.name} kublokir. Dia tidak bisa lagi mengomentari atau mengirim pesan.`) },
    sapa(id) { const p = M.org(id); if (!p || sudah('sp' + id)) return; tandai('sp' + id); p.rel = cl(p.rel + 3); res(KS.av(p), '#bfdbfe', `Aku mengirim pesan ke ${p.name} dan kami mengobrol sebentar.` + INTI.pelajari(p)) },
    kolab(id) {
      const g = G(), p = M.org(id); if (!p || sudah('kolab') || p.rel < 50 || (p.fol && g.fol < p.fol * .05)) return; tandai('kolab'); const f = p.fol ? Math.round(Math.min(p.fol * .03, g.fol * .25 + 50) * (.6 + p.rel / 160)) : Math.round(10 + g.fol * .02); tambah(f); if (p.fol) p.fol = Math.round(p.fol + g.fol * .02); p.rel = cl(p.rel + 5); KS.fx({ hap: 3 }); KS.mem(p, 'Kolaborasi di ' + D().app);
      res(KS.av(p), '#fde68a', `Kolaborasi dengan ${p.name} seru sekali. Pengikutku bertambah ${ang(f)}.`);
    },
    sindir(id) { const g = G(), p = M.org(id); if (!p || !p.fol || sudah('sindir')) return; tandai('sindir'); const f = Math.round(Math.min(p.fol * .01, g.fol * .1 + 30)); tambah(f); p.rel = cl(p.rel - 15); g.panas = cl(g.panas + 25); g.per = cl(g.per - 5); KS.mem(p, 'Kusindir di depan umum'); res(KS.av(p), '#fecaca', `Sindiranku ke ${p.name} jadi bahan pembicaraan. +${ang(f)} pengikut, tapi penggemarnya menyerbu akunku.`) },
    terima(u) { const g = G(), w = g.tw.find(x => x.u === u); if (!w || g.kon.length >= 2 || INTI.sisa('pos', POS) < w.n) return; const s = SP(w.m); g.tw = g.tw.filter(x => x !== w); g.kon.push({ m: w.m, top: s[1], sisa: w.n, bayar: w.bayar }); if (!s[2]) { g.per = cl(g.per - 18); g.panas = cl(g.panas + 15); KS.fx({ karma: -6 }) } g.dr.top = s[1]; KS.setLast(() => M.v('spon')); res('money', s[2] ? '#bbf7d0' : '#fecaca', s[2] ? `Kontrak dengan ${w.m} ditandatangani. Aku harus membuat ${w.n} postingan ${Tp(s[1])[1].toLowerCase()} tahun ini.` : `Aku menerima ${w.m}. Bayarannya besar, tapi pengikut mulai mempertanyakan integritasku.`) },
    tolak(u) { const g = G(), w = g.tw.find(x => x.u === u); if (!w) return; if (!SP(w.m)[2]) g.per = cl(g.per + 2); g.tw = g.tw.filter(x => x !== w); KS.setLast(() => M.v('spon')); KS.save(); KS.toast('Tawaran ditolak') },
    tawar(u) { const w = G().tw.find(x => x.u === u); if (!w || w.neg) return; w.neg = 1; KRJ.E.skenario(D().nego, 2, f => { const d = f >= .5 ? .3 * f : f < .25 ? -1 : 0; if (d < 0) { G().tw = G().tw.filter(x => x !== w); KS.setLast(() => M.v('spon')); return res('gate', '#fecaca', `${w.m} tersinggung dan menarik tawarannya.`) } w.bayar = bulat(w.bayar * (1 + d)); res('gate', '#bbf7d0', d ? `${w.m} setuju menaikkan bayaran menjadi ${rp(w.bayar)}.` : `${w.m} tetap di angka semula.`) }) },
    kelas() { if (sudah('kelas') || !INTI.bayar(bulat(1e6 * ep()), 'Kelas kreator', 'sosmed')) return; tandai('kelas'); KRJ.E.skenario(D().kelas, 3, f => { const n = Math.round(2 + f * 8), g = G(); Object.keys(g.sk).forEach(k => { g.sk[k] = cl(g.sk[k] + n) }); res('book', '#ddd6fe', `Kelas selesai. Semua keahlian kontenku naik ${n}.`) }) },
    ver() { const g = G(); if (g.ver || syaratVer().some(x => !x[1])) return; g.ver = 1; KS.fx({ hap: 8, fame: 2 }); res('crown', '#bfdbfe', `Centang biru muncul di sebelah @${g.akun.nm}! Aku menatap layar cukup lama.`) },
    klar() { const g = G(); if (g.panas < 20 || sudah('klar')) return; tandai('klar'); const n = g.per * .6 + S().karma * .4; if (n >= 50) { g.panas = cl(g.panas - 35); g.per = cl(g.per + 4); res('scroll', '#bbf7d0', 'Permintaan maafku terasa tulus. Kebanyakan orang memilih melupakan.') } else { g.panas = cl(g.panas - 8); g.per = cl(g.per - 3); res('scroll', '#fecaca', 'Orang menilai permintaan maafku cuma basa-basi. Aku perlu membangun kepercayaan dulu.') } },
    rehat() { const g = G(); if (sudah('rehat') || !INTI.sisa('pos', POS)) return; tandai('rehat'); S().done['q:pos'] = POS; g.panas = cl(g.panas - 25); tambah(-g.fol * .03); KS.fx({ hap: 6, hea: 2 }); res('lotus', '#bbf7d0', 'Aplikasinya kuhapus dari HP. Ternyata dunia tetap berjalan, dan tidurku lebih nyenyak.') },
    kanal() { const g = G(), k = S().kanal; if (!k || !k.vid || sudah('kanal')) return; tandai('kanal'); const n = Math.round(g.fol * .02); k.subs += n; res('phone', '#fde68a', `${ang(n)} pengikut pindah menonton kanal videoku juga.`) },
    biz() { const b = S().biz; if (!b || sudah('biz')) return; tandai('biz'); const n = M.naikBiz(); b.aw = cl((b.aw || 0) + n); res('money', '#fde68a', `Pengikutku mulai mengenal ${b.nama || b.n}. Pengenalan usaha +${n}.`) }
  };
  return M;
})();

INTI.daftar({
  id: 'sosmed', dunia: 'fana',
  norm() { SOS.fix() },
  tahun(t) { SOS.tahun(t) },
  aktivitas(a) {
    if (a < 12 || KS.S.jail) return ''; SOS.fix(); const g = KS.S.sosmed;
    return `<div class="sec">Media sosial</div>` + KS.item('sos', 'hub', 'phone', '#bfdbfe', DATA.sosmed.app, g.akun ? `@${KS.esc(g.akun.nm)} · ${SOS.gelar()} · ${g.fol.toLocaleString('id-ID')} pengikut` : 'Buat akun dan lihat kabar teman', null, false, true);
  },
  cari(id) { return SOS.cari(id) },
  bukaOrang(id) { if (!SOS.cari(id)) return false; KS.open(() => SOS.v('prof:' + id)); return true },
  act: {
    sos: r => KS.open(() => SOS.v(r)),
    sm: v => { const [a, ...x] = v.split('|'); SOS.a[a] && SOS.a[a](...x) }
  }
});
