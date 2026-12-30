/* ============================================================
   FAKSI (Alam Abadi): reputasi, misi, hadiah
   Menu: Karier (Alam Abadi) > Faksi > tiap faksi
   Data di S.faksi {rep:{id:-100..100}, org:{id:npc}, hd:{id:jumlah hadiah diambil}}.
   Fitur lain memanggil FKS.ubah(id, n); aman dipanggil di dunia fana (tidak berpengaruh).
   ============================================================ */
window.FKS = (function () {
  const M = {}, D = () => DATA.faksi, k = INTI.kit('fks', 'fk', 'fk:'), { nav, act, res } = k;
  const S = () => KS.S, G = () => KS.S.faksi, C = () => KS.S.cv, R = (a, b) => KS.R(a, b), cl = (v, a, b) => Math.max(a, Math.min(b, v)), esc = t => KS.esc(t), big = n => KS.big(n), ID = () => Object.keys(D().f), BH = b => DATA.wilayah.bahan[b];
  const aktif = () => S() && S().world === 'abadi';
  M.fix = () => {
    const s = S(); if (!s) return; if (!s.faksi || typeof s.faksi !== 'object') s.faksi = {}; const g = s.faksi;['rep', 'org', 'hd'].forEach(x => { if (!g[x] || typeof g[x] !== 'object') g[x] = {} }); if (!aktif()) return;
    if (!g.mulai) { g.mulai = 1; const o = (s.wilayah || {}).org || {}, r = x => o[x] ? Math.max(0, o[x].rel - 50) / 2 : 0; g.rep = { ist: cl(Math.round((s.istana ? s.istana.restu - 20 : 0) / 3 + (s.post != null ? 5 + s.post * 5 : 0)), 0, 60), pdg: Math.round(r('pedang0') + Math.min(15, (s.st.win || 0) / 10)), dgg: Math.round(r('kota1')), bnt: Math.round(r('hutan0') + Math.min(15, (s.binatang ? s.binatang.list.length : 0) * 3)), pgm: Math.round(r('laut0') + (s.menara ? s.menara.top / 5 : 0)), hmp: Math.round(r('jurang0')) } }
    ID().forEach(i => { g.rep[i] = cl(Math.round(+g.rep[i]) || 0, -100, 100); g.hd[i] = cl(Math.floor(+g.hd[i]) || 0, 0, 3); if (!g.org[i]) g.org[i] = k.npc('Tokoh faksi', D().f[i].ketua, R(38, 48), R(900, 9000), { cul: 1, imm: 1, robe: D().f[i].bg }) });
  };
  M.rep = i => aktif() && G() && G().rep ? G().rep[i] || 0 : 0; M.tk = i => { const r = M.rep(i); return r >= 80 ? 3 : r >= 50 ? 2 : r >= 25 ? 1 : 0 }; M.sekutu = () => ID().filter(i => M.rep(i) >= 50);
  M.sebut = r => D().sebut.filter(x => r >= x[0]).pop()[1];
  M.ubah = (i, n) => { if (!aktif() || !G() || !G().mulai || !n) return ''; const g = G(), l = D().lawan[i]; g.rep[i] = cl(g.rep[i] + n, -100, 100); if (l && n >= 3) g.rep[l] = cl(g.rep[l] - Math.max(1, Math.round(n * .3)), -100, 100); return ` Reputasi ${D().f[i].n} ${n > 0 ? '+' : '−'}${Math.abs(n)}.` };
  M.cpK = () => 1 + [0, .03, .06, .1][M.tk('pdg')]; M.qiK = () => 1 + [0, .03, .06, .1][M.tk('hmp')]; M.jelajah = () => [0, 1, 2, 2][M.tk('pgm')]; M.jual = () => M.tk('dgg') ? 1.1 : 1;
  M.tahun = t => { M.fix(); const g = G(); if (INTI.sunyi <= 1) { ID().forEach(i => { if (g.rep[i] > 60) g.rep[i]--; else if (g.rep[i] < -20) g.rep[i]++ }); if (window.TRG && TRG.susunan().includes('iblisDarah')) { M.ubah('hmp', -3); t.push('Penjaga Kehampaan tidak suka aku memakai seni iblis.') } } Object.values(g.org).forEach(p => { if (!S().people.some(z => z.id === p.id)) p.age++; if (INTI.sunyi <= 1 && p.rel > 50) p.rel-- }); if (M.tk('bnt') >= 2 && S().age % 3 === 0 && window.BNT) { const e = BNT.telurBaru(); if (e) t.push(`Suku Binatang Suci menitipkan telur berelemen ${e} padaku.`) } };
  M.cari = id => { const g = S() && S().faksi; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };

  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r)), warna = r => r < -10 ? '#dc2626' : r < 25 ? '#94a3b8' : '#0f8a6b';
  const meter = r => `<div class="wb"><span>Reputasi</span><i><b style="width:${(r + 100) / 2}%;background:${warna(r)}"></b></i><em>${r}</em></div>`;
  V.hub = () => { if (!aktif()) return; KS.sheet('Faksi', `<p class="sub">Sisa ${INTI.sisa('misifk', D().jatah)} misi tahun ini. Naik di satu faksi bisa menurunkan saingannya.</p>` + ID().map(i => { const f = D().f[i], r = G().rep[i]; return nav('f:' + i, f.ic, f.bg, f.n, M.sebut(r) + (D().lawan[i] ? ` · saingan ${D().f[D().lawan[i]].n}` : ''), r, false, M.tk(i) > G().hd[i]) }).join(''), null, () => KS.tab('karier')) };
  const CARA = { tarung: 'pertarungan', kata: 'pilihan kata', tepat: 'ketepatan', ingat: 'ingatan', kuis: 'kuis', setor: 'setor bahan' };
  V.f = i => {
    const f = D().f[i]; if (!f || !aktif()) return V.hub(); const g = G(), r = g.rep[i], s = INTI.sisa('misifk', D().jatah), p = g.org[i], tk = M.tk(i);
    KS.sheet(f.n, `<p class="story">${esc(f.d)}</p>` + meter(r) + `<div class="wcard"><b>${M.sebut(r)}</b><p class="sub"><b>Suka</b>: ${esc(f.suka)}</p><p class="sub"><b>Tidak suka</b>: ${esc(f.benci)}</p></div><div class="sec">Misi (sisa ${s})</div>` + f.misi.map(m => act(`misi|${i}|${m[0]}`, m[2], f.bg, m[1], `${m[5]} · ${CARA[m[3]]}${m[3] === 'tarung' ? ` lawan ${big(TRG.imbang(m[4]))}` : ''}`, `+${m[6]}`, !s || (m[3] === 'setor' && !Object.values(S().wilayah.bahan).some(n => n >= m[4])))).join('') +
      `<div class="sec">Keuntungan</div>` + f.bonus.map((b, x) => `<div class="kz-row"><span>${D().tingkat[x]}: ${b}</span><b>${tk > x ? '✔' : ''}</b></div>`).join('') + act('hadiah|' + i, 'stone', '#fde68a', 'Ambil hadiah kepercayaan', g.hd[i] >= 3 ? 'Semua sudah diambil' : tk > g.hd[i] ? `Hadiah tingkat ${D().tingkat[g.hd[i]]}` : `Berikutnya di reputasi ${D().tingkat[g.hd[i]]}`, null, tk <= g.hd[i]) + `<div class="sec">Tokoh</div>` + nav('org:' + i, KS.av(p), '', p.name, p.kerja, p.rel + '%'), null, back('hub'));
  };
  V.org = i => { const p = aktif() && G().org[i]; if (!p) return V.hub(); KS.sheet(p.name, k.kepala(p, `${esc(p.kerja)} · ${p.age.toLocaleString('id-ID')} tahun · ${p.tr}`) + k.kenangan(p) + '<p class="story">Hubungan 60: misi faksi ini memberi reputasi +2.</p><div class="sec">Aksi</div>' + k.dekat(i, p, 0), null, back('f:' + i)) };
  M.a = {
    misi(i, id) {
      const f = D().f[i], m = f && f.misi.find(x => x[0] === id); if (!m || !aktif()) return; let bh; if (m[3] === 'setor') { bh = Object.entries(S().wilayah.bahan).filter(x => x[1] >= m[4]).sort((a, b) => BH(a[0])[2] - BH(b[0])[2])[0]; if (!bh) return KS.toast(`Butuh ${m[4]} bahan sejenis`) } if (!INTI.kuota('misifk', D().jatah, 'Jatah misi tahun ini habis')) return; KS.save(); KS.setLast(() => M.v('f:' + i));
      const sel = q => { if (q < .34) { return res(m[2], '#fecaca', `Misi gagal. ${f.n} mencatatnya.` + M.ubah(i, -2)) } const n = Math.round(m[6] * (.4 + q * .6)) + (G().org[i].rel >= 60 ? 2 : 0), v = Math.round(KS.hasil(KS.L()) * (.6 + q)); C().stones += v; res(m[2], q > .7 ? '#bbf7d0' : '#fde68a', `${m[1]} selesai${q > .9 ? ' dengan sempurna' : ''}. +${big(v)} batu roh.` + M.ubah(i, n) + (id === 'buron' ? M.ubah('ist', -4) : '')) };
      const u = (s, n) => sel(s / n); if (m[3] === 'kata') KRJ.E.skenario(f.kata, m[4], sel); else if (m[3] === 'tepat') INTI.tepat({ judul: m[1], n: m[4], lebar: 17, akhir: u }); else if (m[3] === 'ingat') INTI.ingat({ judul: m[1], n: 3, mulai: m[4], tampil: 500, akhir: u }); else if (m[3] === 'kuis') INTI.kuis({ judul: m[1], topik: [m[4]], lv: 3, n: 3, akhir: u }); else if (m[3] === 'setor') { S().wilayah.bahan[bh[0]] -= m[4]; const v = BH(bh[0])[2] * m[4]; C().stones += v; res(m[2], '#bbf7d0', `${m[4]} ${BH(bh[0])[0].toLowerCase()} diterima. +${big(v)} batu roh.` + M.ubah(i, m[6])) }
      else KS.fight({ patroli: 'Perusuh jembatan', duel: 'Pendekar aliansi', kawal: 'Perompak awan', pemburu: 'Pemburu liar', serbu: 'Iblis sarang' }[id] || m[1], TRG.imbang(m[4]), null, null, m[2], f.bg, { selesai: B => { if (B.akhir === 'win') return sel(1); if (B.akhir === 'lose') { KS.fx({ hea: -R(6, 14) }); if (KS.checkDeath()) return } sel(0) } });
    },
    hadiah(i) { const g = G(), f = D().f[i]; if (!f || M.tk(i) <= g.hd[i]) return; const h = g.hd[i]++, b = f.bahan; KS.setLast(() => M.v('f:' + i)); if (h < 2) { const n = h ? 8 : 4; S().wilayah.bahan[b] += n; return res('stone', f.bg, `${f.n} menghadiahkan ${n} ${BH(b)[0].toLowerCase()}.`) } const v = Math.round(KS.hasil(KS.L()) * 20); C().stones += v; KS.fx({ fame: 5 }); res('stone', f.bg, `${f.n} menyebutku saudara. +${big(v)} batu roh.`) },
    sapa(i) { k.sapa(i, G().org[i]) }
  };
  return M;
})();
INTI.daftar({
  id: 'faksi', dunia: 'abadi', norm() { FKS.fix() }, tahun(t) { FKS.tahun(t) },
  istana() { FKS.fix(); return KS.item('fks', 'hub', 'panji', '#bfdbfe', 'Faksi', `${FKS.sekutu().length} sekutu · ${INTI.sisa('misifk', DATA.faksi.jatah)} misi tersisa`) },
  cari(id) { return FKS.cari(id) }, bukaOrang(id) { const o = KS.S.faksi && KS.S.faksi.org, x = o && Object.keys(o).find(z => o[z].id === id); if (!x || KS.S.people.some(p => p.id === id)) return false; KS.open(() => FKS.v('org:' + x)); return true },
  act: { fks: r => KS.open(() => FKS.v(r)), fk: v => { const [a, ...x] = v.split('|'); FKS.a[a] && FKS.a[a](...x) } }
});
