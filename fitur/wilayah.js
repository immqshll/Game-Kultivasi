/* ============================================================
   PETA ALAM ABADI
   Menu: Aktivitas (Alam Abadi) > Peta > wilayah > aksi / jelajah / penghuni / lokasi rahasia; Tas bahan; Pasar; Papan tugas
   Data di S.wilayah {jl:{id:persen}, bahan, org:{'kota0':npc}, rh:{id:1}, bebas}. Data tetap: data/wilayah.js
   ============================================================ */
window.WLY = (function () {
  const M = {}, D = () => DATA.wilayah, k = INTI.kit('wly', 'wl', 'w:'), { nav, act, res, sudah, tandai } = k;
  const S = () => KS.S, G = () => KS.S.wilayah, C = () => KS.S.cv, cl = (v, a, b) => KS.cl(v, a, b), esc = t => KS.esc(t), R = (a, b) => KS.R(a, b), big = n => KS.big(n);
  const W = id => D().w.find(x => x.id === id), BH = id => D().bahan[id], JL = () => D().jelajah;

  M.fix = () => {
    const st = S(); if (!st) return; if (!st.wilayah) st.wilayah = {}; const g = st.wilayah; if (!g.jl) g.jl = {}; if (!g.bahan) g.bahan = {}; if (!g.rh) g.rh = {}; if (!g.org) g.org = {};
    D().w.forEach(w => { if (g.jl[w.id] == null) g.jl[w.id] = 0 }); Object.keys(D().bahan).forEach(b => { if (!(g.bahan[b] >= 0)) g.bahan[b] = 0 });
    if (st.world !== 'abadi') return;
    D().w.forEach(w => w.npc.forEach((n, i) => { const x = w.id + i; if (!g.org[x]) g.org[x] = k.npc('Penghuni ' + w.n, n[0], R(36, 48), R(600, 9000), { cul: 1, imm: 1, robe: ['#fde68a', '#cbd5e1', '#bbf7d0', '#bfdbfe', '#fed7aa', '#ddd6fe'][D().w.indexOf(w)] }) }));
    // penghuni yang sudah jadi teman adalah orang yang sama dengan di daftar Relasi
    Object.keys(g.org).forEach(x => { const p = g.org[x], q = st.people.find(z => z.id === p.id); if (q && q !== p) { if (q.kerja === undefined) q.kerja = p.kerja; g.org[x] = q } });
  };
  M.cari = id => { const g = S() && S().wilayah; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };
  M.buka = w => !!G().bebas || C().r >= w.r;
  const npc = (w, i) => G().org[w.id + i], akrab = (w, i) => npc(w, i) && npc(w, i).rel >= 60;
  const lvW = w => (w.r - 1) * 9 + 4;
  M.kuat = (w, x) => Math.round(KS.base(Math.max(lvW(w), KS.L() - 4)) * x);
  M.tahun = () => { M.fix(); const st = S(), g = G(); Object.values(g.org).forEach(p => { if (!st.people.some(z => z.id === p.id)) p.age++; if (INTI.sunyi <= 1 && p.rel > 50) p.rel-- }) };

  /* ---------- hadiah ---------- */
  // f = mutu hasil 0..1; mengembalikan kalimat ringkas
  M.beri = (w, h, f) => {
    const g = G(), o = [], m = (.35 + .65 * f) * (akrab(w, 0) ? 1.25 : 1), st = {};
    if (h.batu) { const n = Math.round(KS.hasil(KS.L()) * h.batu * m); C().stones += n; o.push(`+${big(n)} batu roh`) } if (h.bahan) { const n = Math.max(1, Math.round(h.bahan * m)); g.bahan[w.bahan] += n; o.push(`+${n} ${BH(w.bahan)[0].toLowerCase()}`) }
    if (h.herba) { const n = Math.round(h.herba * m); C().herbs += n; o.push(`+${n} herba`) } if (h.jasa && S().istana) { const n = Math.max(1, Math.round(h.jasa * m)); S().istana.jasa += n; o.push(`jasa +${n}`) }
    if (h.iman && S().iw) { S().iw.faith = cl(S().iw.faith + Math.round(h.iman * m)); o.push('makhluk Dunia Kecil makin percaya') }
    if (h.rel) w.npc.forEach((_, i) => { const p = npc(w, i); if (p) p.rel = cl(p.rel + Math.round(h.rel * m)) }); ['hap', 'hea', 'sma', 'karma', 'fame'].forEach(x => { if (h[x]) st[x] = h[x] < 0 ? h[x] : Math.max(1, Math.round(h[x] * m)) }); KS.fx(st);
    let x = o.length ? ' ' + o.join(', ') + '.' : ''; if (h.kabar) { const L = D().w.filter(z => z !== w && M.buka(z) && g.jl[z.id] < 100), z = L[Math.floor(INTI.acak('kabar' + S().age)() * L.length)]; if (z) { tambahJl(z, 3); x += ` Aku mendengar kabar tentang ${z.n} (penjelajahan +3%).` } }
    if (h.dao) x += KS.daoTambah(Math.round(h.dao * m)); if (h.qi) { const n = KS.qiGain(h.qi * m); x += ` Qi +${big(n)}.` + KS.addQi(n) } return x;
  };
  const tambahJl = (w, n) => { const g = G(); g.jl[w.id] = Math.min(100, Math.round(g.jl[w.id] + n)) };
  const ceritaJl = w => w.cerita[Math.min(w.cerita.length - 1, Math.floor(G().jl[w.id] / 100 * (w.cerita.length - 1)))];

  /* ============================================================
     GAMBAR
     ============================================================ */
  const O = 'stroke="#111" stroke-width="2" stroke-linejoin="round"';
  const pagoda = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})" ${O}><path d="M-15 0h30v-16h-30z" fill="${a}"/><path d="M-26-14Q-18-16-15-26H15Q18-16 26-14z" fill="${b}"/><path d="M-10-26h20v-12h-20z" fill="${a}"/><path d="M-19-36Q-12-38-9-47H9Q12-38 19-36z" fill="${b}"/><path d="M0-47v-9" fill="none"/><path d="M-4 0v-9h8v9z" fill="#7c2d12"/></g>`;
  const awan = (x, y, s, o) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-34 8q-14-2-8-12q4-8 14-5q4-14 18-10q12-10 22 2q14-4 16 8q12 2 6 12q-4 6-14 5z" fill="#fff" opacity="${o || .9}"/>`;
  const bintang = (n, c, my) => Array.from({ length: n }, (_, i) => `<circle class="tw" style="animation-delay:-${i % 5 * .5}s" cx="${(i * 83 + 17) % 400}" cy="${(i * 47 + 9) % (my || 90)}" r="${.8 + i % 3 * .5}" fill="${c}"/>`).join('');
  const LUKIS = {
    kota: () => `<rect width="400" height="200" fill="url(#G)"/><circle cx="330" cy="38" r="20" fill="#fde68a" ${O}/>${awan(60, 60, 1.1, .7)}${awan(250, 40, .8, .6)}${pagoda(80, 146, 1.1, '#fff7ed', '#c0392b')}${pagoda(310, 140, 1, '#fff7ed', '#0f8a6b')}<path d="M112 142Q200 104 280 138" fill="none" stroke="#111" stroke-width="7"/><path d="M112 142Q200 104 280 138" fill="none" stroke="#d97706" stroke-width="4"/>${pagoda(196, 150, 1.6, '#fef3c7', '#d4a017')}${[130, 160, 232, 262].map((x, i) => `<g ${O}><path d="M${x} ${118 + i % 2 * 5}v8" fill="none"/><ellipse class="tw" cx="${x}" cy="${132 + i % 2 * 5}" rx="5" ry="7" fill="#ef4444"/></g>`).join('')}${awan(60, 170, 2.2)}${awan(200, 182, 2.6)}${awan(340, 172, 2.2)}${awan(130, 188, 1.8)}${awan(275, 190, 1.8)}`,
    pedang: () => `<rect width="400" height="200" fill="url(#G)"/>${awan(80, 50, .9, .5)}${awan(310, 34, .8, .5)}${[[50, 60, 26], [120, 26, 34], [200, 8, 40], [285, 34, 32], [352, 66, 24]].map(([x, y, w], i) => `<g ${O}><path d="M${x} ${y}L${x + w / 2} ${y + 30}V176H${x - w / 2}V${y + 30}z" fill="${i % 2 ? '#94a3b8' : '#cbd5e1'}"/><path d="M${x} ${y}V176H${x - w / 2}V${y + 30}z" fill="#fff" opacity=".35" stroke="none"/><path d="M${x} ${y + 34}V170" stroke-width="1.2" fill="none"/></g>`).join('')}<path d="M0 176Q60 150 120 168T240 164T400 170V200H0z" fill="#475569" ${O}/><g ${O}><path d="M145 178l10-62 10 62z" fill="#e2e8f0"/><path d="M138 179h34M155 179v14" stroke-width="5"/><path d="M246 182l8-50 8 50z" fill="#e2e8f0"/><path d="M240 183h28M254 183v12" stroke-width="4"/></g><path class="wf" d="M328 96v74" stroke="#bae6fd" stroke-width="6" fill="none"/>`,
    hutan: () => `<rect width="400" height="200" fill="url(#G)"/>${[30, 110, 300, 375].map((x, i) => `<path d="M${x - 12} 180Q${x - 6} 90 ${x - 20} 20H${x + 22}Q${x + 6} 90 ${x + 14} 180z" fill="#14532d" opacity=".5"/>`).join('')}${[[66, 40, 46], [340, 34, 52], [190, 20, 40]].map(([x, y, r]) => `<g ${O}><path d="M${x - 13} 178Q${x - 4} 120 ${x - 9} ${y + 20}H${x + 9}Q${x + 4} 120 ${x + 15} 178z" fill="#78350f"/><path d="M${x - r} ${y + 26}Q${x - r - 6} ${y} ${x - r * .5} ${y - 4}Q${x} ${y - 34} ${x + r * .5} ${y - 4}Q${x + r + 6} ${y} ${x + r} ${y + 26}Q${x} ${y + 44} ${x - r} ${y + 26}z" fill="#16a34a"/></g>`).join('')}<path d="M0 172Q100 158 200 170T400 166V200H0z" fill="#166534" ${O}/><g transform="translate(246 172)" ${O}><path d="M-20-4L-18-26Q-6-34 14-28L18-44Q28-50 32-40L26-34L20-22L18-4H13L11-18H-8L-14-4z" fill="#fef9c3"/><path d="M22-46Q16-60 24-66M22-46Q30-58 38-60M20-54l-7-3M29-55l3-8" fill="none" stroke-width="2.4"/><circle cx="26" cy="-41" r="1.6" fill="#111"/></g>${[60, 130, 170, 290, 350].map((x, i) => `<circle class="ff" style="animation-delay:-${i * .6}s" cx="${x}" cy="${120 + i * 9 % 40}" r="3" fill="#fef08a"/>`).join('')}`,
    laut: () => `<rect width="400" height="200" fill="url(#G)"/>${bintang(34, '#fff', 110)}<circle cx="96" cy="40" r="17" fill="#fef9c3" ${O}/><circle cx="130" cy="56" r="10" fill="#fde68a" ${O}/><path d="M0 122Q50 108 100 122T200 122T300 122T400 122V200H0z" fill="#1d4ed8" ${O}/><g class="me" ${O}><path d="M182 124H270Q262 148 244 150H206Q190 146 182 124z" fill="#92400e"/><path d="M226 124V54" stroke-width="4"/><path d="M230 58Q272 78 232 112z" fill="#fef3c7"/><path d="M222 66Q190 84 220 110z" fill="#fde68a"/></g><path d="M0 152Q40 138 80 152T160 152T240 152T320 152T400 152V200H0z" fill="#1e3a8a" ${O}/>${[30, 90, 150, 300, 360].map((x, i) => `<path class="tw" style="animation-delay:-${i * .4}s" transform="translate(${x} ${172 + i % 2 * 10})" d="M0-6L2-2L6 0L2 2L0 6L-2 2L-6 0L-2-2z" fill="#fef08a"/>`).join('')}`,
    reruntuhan: () => `<rect width="400" height="200" fill="url(#G)"/><circle cx="200" cy="66" r="42" fill="#fdba74" opacity=".6"/><path d="M0 150L70 120L150 146L240 112L330 142L400 124V200H0z" fill="#9a3412" opacity=".45"/><g ${O}><path d="M150 176V74Q200 34 250 74V176H226V92Q200 72 174 92V176z" fill="#d6d3d1"/><path d="M146 78Q200 32 254 78L250 88Q200 48 150 88z" fill="#a8a29e"/></g>${[[50, 86, 90], [96, 120, 56], [306, 104, 72], [354, 70, 106]].map(([x, y, h]) => `<g ${O}><path d="M${x - 11} ${y}l7-7 6 6 9-5V176h-22z" fill="#e7e5e4"/><path d="M${x - 4} ${y + 10}V170M${x + 4} ${y + 10}V170" stroke-width="1.2"/><path d="M${x - 16} 176h33v-8h-33z" fill="#a8a29e"/></g>`).join('')}<path class="tw" d="M182 176V104Q200 90 218 104V176z" fill="#fef08a" opacity=".8"/><path d="M0 174Q100 164 200 174T400 172V200H0z" fill="#78716c" ${O}/><path d="M120 184l12-10 16 4 6 10zM262 186l10-12 18 2 8 12z" fill="#d6d3d1" ${O}/>`,
    jurang: () => `<rect width="400" height="200" fill="url(#G)"/>${bintang(20, '#c4b5fd', 70)}<path d="M196 0L210 34L190 62L214 100L198 200H236L228 104L240 66L218 38L222 0z" fill="#a855f7"/><path class="tw" d="M204 0L214 36L200 64L220 102L208 200H224L222 104L230 66L212 38L216 0z" fill="#f5d0fe"/><path d="M0 96L70 88L128 104L164 96L176 128L160 200H0z" fill="#1e1b2e" ${O}/><path d="M400 84L330 92L286 80L262 100L272 136L256 200H400z" fill="#1e1b2e" ${O}/>${[[178, 60, 1], [252, 54, .8], [184, 148, .7], [250, 162, .9]].map(([x, y, s], i) => `<path class="me" style="animation-delay:-${i * .7}s" transform="translate(${x} ${y}) scale(${s})" d="M-12 0L-4-8L10-6L14 4L2 12L-10 8z" fill="#4c1d95" ${O}/>`).join('')}${[[60, 150], [104, 174], [330, 146], [296, 176]].map(([x, y], i) => `<g class="tw" style="animation-delay:-${i * .8}s"><ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#facc15"/><ellipse cx="${x}" cy="${y}" rx="2" ry="4" fill="#111"/></g>`).join('')}`
  };
  const LANGIT = { kota: ['#7dd3fc', '#fef3c7'], pedang: ['#64748b', '#e2e8f0'], hutan: ['#4ade80', '#fef9c3'], laut: ['#0f172a', '#4338ca'], reruntuhan: ['#fb923c', '#fef3c7'], jurang: ['#0b0614', '#3b0764'] };
  let nomor = 0;
  M.gambar = id => { const u = 'wl' + nomor++, w = W(id), [a, b] = LANGIT[id]; return `<div class="iw scene"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(w.n)}"><defs><linearGradient id="${u}" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${LUKIS[id]().replace('url(#G)', `url(#${u})`)}</svg><span class="cap">${esc(w.n)}</span></div>` };
  M.peta = () => {
    const g = G(), P = D().w.map(w => [w.x * 4, w.y * 2.8 + 12]), J = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]];
    return `<div class="wpeta"><svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="300" fill="#312e81"/><rect y="150" width="400" height="150" fill="#4c5fb0"/><path d="M0 150Q100 128 200 150T400 146V170H0z" fill="#4c5fb0"/>${bintang(26, '#fff', 130)}${[[60, 270, 2], [210, 286, 2.4], [350, 276, 2], [200, 120, 1.2], [20, 150, 1.2], [385, 170, 1.4]].map(c => awan(c[0], c[1], c[2], .35)).join('')}${J.map(([a, b]) => `<path d="M${P[a]}Q${(P[a][0] + P[b][0]) / 2} ${(P[a][1] + P[b][1]) / 2 - 14} ${P[b]}" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`).join('')}</svg>` +
      D().w.map(w => { const b = M.buka(w); return `<button class="wtitik${b ? '' : ' kunci'}" data-a="wly" data-i="w:${w.id}" style="left:${w.x}%;top:${(w.y * 2.8 + 12) / 3}%" aria-label="${esc(w.n)}, ${b ? g.jl[w.id] + ' persen dijelajahi' : 'terkunci'}"><span>${KS.ico(w.ic, b ? w.bg : '#9ca3af')}</span><b>${esc(w.n)}</b><small>${b ? g.jl[w.id] + '%' : KS.REALM[w.r].n}</small></button>` }).join('') + `</div>`;
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r));
  const LAMA = { dharma: ['scroll', 'Dengar ceramah Dao Agung', 'Cerdas & qi naik'], peach: ['heart', 'Perjamuan Persik Abadi', 'Bahagia & ketenaran naik'], garden: ['herb', 'Berkebun herba abadi', 'Dapat banyak herba'], stars: ['star', 'Membaca nasib di bintang', 'Peruntungan acak'], wf: ['lotus', 'Bertapa di air terjun bintang', 'Bahagia, sehat & qi'], arena: ['sword', 'Duel di Arena Langit', '20 energi · batu roh & ketenaran'], wander: ['plane', 'Berkelana ke alam lain', 'Kitab, pusaka, cinta, atau bahaya'], descend: ['house', 'Turun ke dunia fana', 'Kunjungi keluarga di bumi'] };
  const TEKSM = { tepat: 'ketepatan', ingat: 'ingatan', kuis: 'kuis', cerita: 'pilihan kata', tarung: 'pertarungan' }, NH = { batu: 'batu roh', qi: 'qi', bahan: 'bahan', dao: 'Dao', jasa: 'jasa', herba: 'herba', hap: 'bahagia', hea: 'sehat', sma: 'cerdas', karma: 'karma', fame: 'ketenaran', rel: 'hubungan', iman: 'kepercayaan makhluk', kabar: 'kabar' };
  const isiH = h => Object.keys(h).filter(x => !(h[x] < 0)).map(x => NH[x]).join(', ');
  V.peta = V.hub = () => {
    const g = G(), n = Object.values(g.bahan).reduce((a, b) => a + b, 0), sj = INTI.sisa('jelajah', JL());
    KS.sheet('Peta Alam Abadi', M.peta() + `<p class="sub">Ketuk wilayah untuk mengunjunginya. Sisa ${sj} penjelajahan tahun ini.</p>` + nav('tas', 'gate', '#fed7aa', 'Tas bahan', n ? `${n} bahan · jual, tukar, atau persembahkan` : 'Masih kosong') + D().w.map(w => { const b = M.buka(w), s = b && w.aksi.filter(a => a.m !== 'menu' && !sudah(w.id + a.id)).length; return nav('w:' + w.id, w.ic, b ? w.bg : '#e5e7eb', w.n, b ? `Dijelajahi ${g.jl[w.id]}% · ${s} kegiatan tersisa` : `Terbuka di ranah ${KS.REALM[w.r].n}`) }).join(''));
  };
  V.w = id => {
    const w = W(id); if (!w) return V.peta(); const g = G(), b = M.buka(w), j = g.jl[id], sj = INTI.sisa('jelajah', JL());
    let h = M.gambar(id) + `<p class="story">${esc(w.d)}</p>`; const lama = w.lama.length ? `<div class="sec">${b ? 'Kegiatan umum' : 'Dari gerbang wilayah'}</div>` + w.lama.map(a => KS.item(a, '', LAMA[a][0], w.bg, LAMA[a][1], LAMA[a][2])).join('') : '';
    if (!b) return KS.sheet(w.n, h + `<div class="wcard"><b>Wilayah masih tertutup</b><p class="sub">Butuh ranah ${KS.REALM[w.r].n}. Sekarang aku ${KS.lname(KS.L())}.</p></div>` + lama, null, back('peta'));
    h += KS.wbar('Penjelajahan', j, '#0f8a6b') + `<p class="story">${esc(ceritaJl(w))}</p>` + nav('j:' + id, 'plane', '#fde68a', 'Menjelajah', j >= 100 ? 'Seluruh wilayah sudah dijelajahi' : `Sisa ${sj}× tahun ini untuk semua wilayah`, null, j >= 100 || !sj, j < 100 && sj > 0);
    h += `<div class="sec">Kegiatan khas</div>` + w.aksi.map(a => a.m === 'menu' ? nav(a.id, a.ic, w.bg, a.n, a.d) : act(`aksi|${id}|${a.id}`, a.ic, w.bg, a.n, sudah(id + a.id) ? 'Sudah tahun ini' : `${a.d} · ${TEKSM[a.m]}${a.m === 'tarung' ? ` lawan ${big(M.kuat(w, a.kuat))} (tempurku ${big(KS.cp())})` : ''} · ${isiH(a.h)}`, null, sudah(id + a.id))).join('');
    h += BNT.diWilayah(id) + `<div class="sec">Lokasi rahasia</div>` + w.rahasia.map((r, i) => { const at = i ? 100 : 50, ok = j >= at, x = id + i; if (!ok) return nav('w:' + id, 'gate', '#e5e7eb', '???', `Terbuka saat penjelajahan ${at}%`, null, true); return i ? act('rahasia|' + id + '|1', 'gate', '#ddd6fe', r[0], sudah('rh' + x) ? 'Sudah dikunjungi tahun ini' : `${r[1]} · ${isiH(r[2])}`, null, sudah('rh' + x)) : act('rahasia|' + id + '|0', 'gate', '#ddd6fe', r[0], g.rh[x] ? 'Hartanya sudah kuambil' : `${r[1]} · ${isiH(r[2])}`, null, !!g.rh[x]) }).join('');
    h += `<div class="sec">Penghuni</div>` + w.npc.map((n, i) => { const p = npc(w, i); return nav('org:' + id + i, KS.av(p), '', p.name, p.kerja, p.rel + '%') }).join('') + lama; KS.sheet(w.n, h, null, back('peta'));
  };
  M.jalur = w => { const b = akrab(w, 1) ? 2 : 0, q = M.kuat(w, 1.6), ok = KS.cp() >= q; return [['aman', 'Jalan yang aman', 'herb', '#bbf7d0', 'Pelan tapi pasti', 4 + b, 4 + b], ['curam', 'Jalan yang curam', 'mount', '#fde68a', 'Hasil mengikuti ketepatanku', 3 + b, 9 + b], ['bahaya', 'Jalan yang berbahaya', 'skull', '#fecaca', ok ? 'Tempurku cukup untuk melewatinya' : `Butuh tempur ${big(q)}, aku ${big(KS.cp())}. Sehat −10`, ok ? 11 + b : 2 + b, ok ? 11 + b : 2 + b]] };
  V.j = id => { const w = W(id); if (!w || !M.buka(w) || G().jl[id] >= 100) return V.w(id); const sj = INTI.sisa('jelajah', JL()); KS.sheet('Jelajahi ' + w.n, KS.wbar('Penjelajahan', G().jl[id], '#0f8a6b') + `<p class="sub">Sisa ${sj} penjelajahan tahun ini. Tiap perjalanan juga membawa pulang 1 ${BH(w.bahan)[0].toLowerCase()}.${akrab(w, 1) ? ` ${esc(npc(w, 1).name)} menemaniku (+2%).` : ''}</p>` + M.jalur(w).map(x => act(`jelajah|${id}|${x[0]}`, x[2], x[3], x[1], x[4], x[5] === x[6] ? `+${x[5]}%` : `+${x[5]}–${x[6]}%`, !sj)).join(''), null, back('w:' + id)) };
  V.tas = () => {
    const g = G(), L = Object.keys(D().bahan).filter(b => g.bahan[b] > 0), s = INTI.sisa('sembah', 3);
    KS.sheet('Tas bahan', `<p class="sub">Bahan bisa dijual di Pasar Kota Awan, dihadiahkan ke penghuni wilayah asalnya, atau dipersembahkan ke Istana Langit.</p>` + (L.length ? L.map(b => INTI.baris(BH(b)[0], `${g.bahan[b]} · ${big(BH(b)[2])} ◆ per buah`)).join('') : '<p class="story">Tas masih kosong. Jelajahi wilayah untuk mengisinya.</p>') + nav('dagang', 'money', '#bbf7d0', 'Pasar bahan', 'Jual bahan') + `<div class="sec">Persembahkan ke Istana (sisa ${s}×)</div>` + (L.map(b => act('sembah|' + b, BH(b)[1], '#fde68a', `5 ${BH(b)[0].toLowerCase()}`, `Jasa +${BH(b)[3]} · restu +1`, null, !s || g.bahan[b] < 5)).join('') || '<p class="story">Butuh minimal 5 bahan sejenis.</p>'), null, back('peta'));
  };
  M.hargaB = b => Math.round(BH(b)[2] * (akrab(W('kota'), 1) ? 1.2 : 1));
  V.dagang = () => { const g = G(), L = Object.keys(D().bahan).filter(b => g.bahan[b] > 0); KS.sheet('Pasar bahan', `<p class="sub">${akrab(W('kota'), 1) ? `${esc(npc(W('kota'), 1).name)} memberiku harga 20% lebih tinggi.` : 'Hubungan 60 dengan pedagang keliling menaikkan harga 20%.'} Batu roh: ${big(C().stones)}</p>` + (L.map(b => act(`jual|${b}|1`, BH(b)[1], '#fff', `Jual 1 ${BH(b)[0].toLowerCase()}`, `Punya ${g.bahan[b]}`, big(M.hargaB(b)) + ' ◆') + (g.bahan[b] > 1 ? act(`jual|${b}|semua`, BH(b)[1], '#bbf7d0', `Jual semua ${BH(b)[0].toLowerCase()}`, `${g.bahan[b]} buah`, big(M.hargaB(b) * g.bahan[b]) + ' ◆') : '')).join('') || '<p class="story">Tidak ada bahan yang bisa dijual.</p>'), null, back('w:kota')) };
  M.pesanan = () => { const r = INTI.acak('papan' + S().age + S().name), L = D().w.filter(M.buka), w = L[Math.floor(r() * L.length)] || W('kota'), n = 3 + Math.floor(r() * 3); return { b: w.bahan, w, n, bayar: Math.round(BH(w.bahan)[2] * n * 2.2), jasa: 3 } };
  V.papan = () => { const o = M.pesanan(), g = G(), ok = g.bahan[o.b] >= o.n; KS.sheet('Papan tugas', `<div class="wcard"><b>Dicari: ${o.n} ${BH(o.b)[0].toLowerCase()}</b><p class="sub">Bahan ini berasal dari ${o.w.n}. Aku punya ${g.bahan[o.b]}.</p>` + INTI.baris('Bayaran', big(o.bayar) + ' ◆') + INTI.baris('Jasa Istana', '+' + o.jasa) + `</div>` + act('antar', 'scroll', '#fde68a', 'Antar pesanan', sudah('papan') ? 'Sudah selesai tahun ini' : ok ? 'Pesanan baru datang tahun depan' : `Kurang ${o.n - g.bahan[o.b]}`, null, !ok || sudah('papan')), null, back('w:kota')) };
  V.org = x => {
    const p = G().org[x], w = W(x.slice(0, -1)), i = +x.slice(-1); if (!p || !w) return V.peta(); if (!M.buka(w)) return V.w(w.id); const n = G().bahan[w.bahan], tm = S().people.some(z => z.id === p.id), bn = BH(w.bahan)[0].toLowerCase();
    KS.sheet(p.name, k.kepala(p, `${esc(p.kerja)} · ${p.age.toLocaleString('id-ID')} tahun · ${p.tr}`) + `<p class="story">${esc(w.npc[i][1])}.</p>` + INTI.html('profil', p) + k.kenangan(p) + `<p class="story">${i ? (w.id === 'kota' ? 'Hubungan 60: harga jual bahan +20% dan penjelajahan di sini +2%.' : 'Hubungan 60: tiap penjelajahan di sini +2%.') : 'Hubungan 60: semua hadiah kegiatan di wilayah ini +25%.'}</p><div class="sec">Aksi</div>` + act('bahan|' + x, BH(w.bahan)[1], w.bg, `Beri 2 ${bn}`, `Punya ${n} · hubungan +10`, null, n < 2 || sudah('bh' + x)) + act('teman|' + x, 'star', '#fde68a', 'Ajak bersahabat', tm ? 'Sudah jadi teman' : 'Butuh hubungan 80 · masuk daftar Relasi', null, tm || p.rel < 80) + k.dekat(x, p, 0), null, back('w:' + w.id));
  };

  /* ============================================================
     AKSI
     ============================================================ */
  const mutu = f => f >= .85 ? '#bbf7d0' : f >= .4 ? '#fde68a' : '#fecaca';
  M.a = {
    aksi(id, a) {
      const w = W(id), x = w && w.aksi.find(z => z.id === a); if (!x || x.m === 'menu' || !M.buka(w) || sudah(id + a)) return; tandai(id + a); KS.setLast(() => M.v('w:' + id));
      const sel = f => { if (f < .2) { KS.fx({ hap: -2 }); return res(x.ic, '#fecaca', 'Kali ini tidak berhasil. Tapi aku jadi tahu letak kesalahanku.' + KS.daoTambah(3)) } res(x.ic, mutu(f), x.t + (f < .6 ? ' Hasilnya belum sempurna.' : '') + M.beri(w, x.h, f)) };
      if (x.m === 'tepat') INTI.tepat({ judul: x.n, n: x.k, lebar: x.lebar || 18, kec: x.kec || 1, akhir: (s, n) => sel(s / n) }); else if (x.m === 'ingat') INTI.ingat({ judul: x.n, n: x.k, mulai: x.mulai || 3, tampil: 520, akhir: (s, n) => sel(s / n) }); else if (x.m === 'kuis') INTI.kuis({ judul: x.n, topik: x.topik, lv: 3, n: x.k, akhir: (s, n) => sel(s / n) }); else if (x.m === 'cerita') KRJ.E.skenario(D().cerita[x.set], x.k, sel);
      else KS.fight(x.musuh, M.kuat(w, x.kuat), () => sel(1), () => { KS.fx({ hea: -R(8, 18) }); if (!KS.checkDeath()) KS.done('skull', '#fecaca', `${x.musuh} terlalu kuat. Aku mundur dengan luka.`) }, x.ic, w.bg);
    },
    jelajah(id, j) {
      const w = W(id), g = G(), x = w && M.jalur(w).find(z => z[0] === j); if (!x || !M.buka(w) || g.jl[id] >= 100 || !INTI.kuota('jelajah', JL(), 'Jatah penjelajahan tahun ini habis')) return; KS.setLast(() => M.v(G().jl[id] >= 100 || !INTI.sisa('jelajah', JL()) ? 'w:' + id : 'j:' + id));
      const sel = n => { const a = g.jl[id]; tambahJl(w, n); g.bahan[w.bahan]++; const b = g.jl[id], bk = [50, 100].findIndex(v => a < v && b >= v); let t = `${ceritaJl(w)} Penjelajahan ${a}% → ${b}%.`; if (bk >= 0) { KS.fx({ hap: 5 }); t += ` Aku menemukan ${w.rahasia[bk][0]}!` } if (b >= 100) KS.fx({ fame: 2 }); res(bk >= 0 ? 'gate' : 'plane', bk >= 0 ? '#ddd6fe' : w.bg, t) };
      if (j === 'curam') INTI.tepat({ judul: 'Mendaki ' + w.n, n: 2, lebar: 20, akhir: s => sel(x[5] + s * 3) }); else { if (j === 'bahaya' && KS.cp() < M.kuat(w, 1.6)) { KS.fx({ hea: -10 }); if (KS.checkDeath()) return } sel(x[5]) }
    },
    rahasia(id, i) { const w = W(id), g = G(), x = id + i; if (!w || !M.buka(w) || g.jl[id] < (+i ? 100 : 50)) return; const r = w.rahasia[+i]; if (+i) { if (sudah('rh' + x)) return; tandai('rh' + x) } else { if (g.rh[x]) return; g.rh[x] = 1 } res('gate', '#ddd6fe', `${r[0]}. ${r[1]}` + M.beri(w, r[2], 1)) },
    jual(b, n) { const g = G(); if (!BH(b)) return; n = n === 'semua' ? g.bahan[b] : 1; if (n < 1 || g.bahan[b] < n) return; const v = M.hargaB(b) * n; g.bahan[b] -= n; C().stones += v; KS.save(); KS.toast(`+${big(v)} batu roh`) },
    antar() { const g = G(), o = M.pesanan(); if (sudah('papan') || g.bahan[o.b] < o.n) return; tandai('papan'); g.bahan[o.b] -= o.n; C().stones += o.bayar; if (S().istana) S().istana.jasa += o.jasa; KS.fx({ fame: 1 }); res('scroll', '#fde68a', `Pesanan diterima dengan senyum lega. +${big(o.bayar)} batu roh, jasa +${o.jasa}.`) },
    sembah(b) { const g = G(); if (!BH(b) || g.bahan[b] < 5 || !S().istana || !INTI.kuota('sembah', 3)) return; g.bahan[b] -= 5; S().istana.jasa += BH(b)[3]; S().istana.restu = cl(S().istana.restu + 1); res('crown', '#fde68a', `Lima ${BH(b)[0].toLowerCase()} kupersembahkan di gerbang istana. Jasa +${BH(b)[3]}, restu +1.`) },
    bahan(x) { const g = G(), p = g.org[x], w = W(x.slice(0, -1)); if (!p || !w || g.bahan[w.bahan] < 2 || sudah('bh' + x)) return; tandai('bh' + x); g.bahan[w.bahan] -= 2; p.rel = cl(p.rel + 10); KS.mem(p, `Kuberi ${BH(w.bahan)[0].toLowerCase()}`); res(KS.av(p), w.bg, `${p.name} memeriksanya dengan teliti. "Kamu mencarinya sendiri? Aku tidak akan lupa."`) },
    teman(x) { const p = G().org[x]; if (!p || p.rel < 80 || S().people.some(z => z.id === p.id)) return; p.type = 'Teman'; p.job = p.kerja; S().people.push(p); KS.mem(p, 'Bersahabat denganku'); if (window.HUB) HUB.fix(); res(KS.av(p), '#fde68a', `${p.name} menuangkan dua cawan. "Seribu tahun lagi, kita minum di sini lagi."`) },
    sapa(x) { k.sapa(x, G().org[x]) }
  };
  return M;
})();
INTI.daftar({
  id: 'wilayah', dunia: 'abadi', norm() { WLY.fix() }, tahun(t) { WLY.tahun(t) },
  cari(id) { return WLY.cari(id) },
  bukaOrang(id) { const o = KS.S.wilayah && KS.S.wilayah.org, x = o && Object.keys(o).find(z => o[z].id === id); if (!x || KS.S.people.some(p => p.id === id)) return false; KS.open(() => WLY.v('org:' + x)); return true },
  act: { wly: r => KS.open(() => WLY.v(r)), wl: v => { const [a, ...x] = v.split('|'); WLY.a[a] && WLY.a[a](...x) } }
});
