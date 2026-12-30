/* ============================================================
   KELAHIRAN KEMBALI
   Menu: Menu > Kelahiran Kembali > Pohon Takdir, Tantangan Hidup, Lahir kembali
   Data lintas kehidupan disimpan di kunci terpisah KUNCI, bukan di S:
     {v, benih, total, hidup, pohon:{id:tingkat}, tan:{id:[nama, umur]}, hid:{id kehidupan: benih yang sudah dihitung}}
   Data per kehidupan di S.tkd {id, lahir, tan:[id], st:{id:'ok'|'gagal'}, cit, lf (batas umur terakhir), dpt (hasil akhir), lk}.
   ============================================================ */
window.TKD = (function () {
  const M = {}, KUNCI = M.KUNCI = 'kehidupan-kultivasi-takdir', D = () => DATA.takdir, k = INTI.kit('tkd', 'tk', 'tk:'), { nav, act } = k;
  const S = () => KS.S, C = () => KS.S.cv, esc = t => KS.esc(t), rb = n => Math.round(n).toLocaleString('id-ID'), utuh = n => Number.isFinite(+n) ? Math.max(0, Math.floor(+n)) : 0;

  /* ---------- data lintas kehidupan ---------- */
  let T = null;
  M.bersih = o => {
    const r = { v: 1, benih: 0, total: 0, hidup: 0, pohon: {}, tan: {}, hid: {} }; if (!o || typeof o !== 'object') return r; r.benih = utuh(o.benih); r.total = Math.max(r.benih, utuh(o.total)); r.hidup = utuh(o.hidup);
    Object.keys(D().pohon).forEach(i => { const n = Math.min(3, utuh((o.pohon || {})[i])); if (n) r.pohon[i] = n }); Object.keys(D().tantangan).forEach(i => { const x = (o.tan || {})[i]; if (Array.isArray(x)) r.tan[i] = [String(x[0]).replace(/[<>"&]/g, '').slice(0, 60), utuh(x[1])] });
    Object.entries(o.hid && typeof o.hid === 'object' ? o.hid : {}).slice(-600).forEach(([i, n]) => { if (/^[\w-]{1,24}$/.test(i)) r.hid[i] = utuh(n) }); return r;
  };
  M.data = () => { if (!T) { let o = null; try { o = JSON.parse(localStorage.getItem(KUNCI)) } catch (e) { } T = M.bersih(o) } return T };
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(T)) } catch (e) { } };
  window.addEventListener('storage', e => { if (e.key === KUNCI) T = null });
  // impor: yang total perolehannya lebih besar dipakai; catatan kehidupan digabung supaya tidak dihitung dua kali
  M.gabung = o => { const a = M.data(), b = M.bersih(o), h = Object.assign({}, a.hid); Object.entries(b.hid).forEach(([i, n]) => h[i] = Math.max(h[i] || 0, n)); T = b.total > a.total ? b : a; T.hid = h; simpan(); return T === b };
  M.ganti = o => { T = M.bersih(o); simpan() };

  /* ---------- bonus ---------- */
  M.tk = i => M.data().pohon[i] || 0; const nilai = i => { const t = M.tk(i); return t ? D().pohon[i][3][t - 1] : 0 };
  M.qiK = () => 1 + Math.min(D().maksQi, nilai('qi')); M.lambat = r => D().lambat[r] || 1; M.hpK = () => 1 + nilai('hp'); M.tempa = n => Math.round(n * (1 + nilai('tempa'))); M.petirK = () => 1 - nilai('petir'); M.alk = () => nilai('alkimia'); M.dao = n => Math.round(n * (1 + nilai('dao')));
  M.akar = t => S().tkd && S().tkd.lahir && Math.random() < nilai('akar') ? Math.min(6, t + 1) : t;

  /* ---------- kehidupan yang sedang berjalan ---------- */
  M.cheat = () => !!(S().cheat.used || S().tkd && S().tkd.cit);
  M.aktif = i => { const s = S(), g = s && s.tkd; return !!(g && g.tan && g.tan.includes(i) && !g.st[i] && !s.cheat.used) };
  M.tp = () => M.aktif('tanpapil'); M.pil = p => M.tp() ? 0 : C().pills[p] || 0;
  M.sekte = () => { if (!M.aktif('mandiri')) return false; KS.toast('Tantangan Tanpa sekte sedang berjalan'); return true };
  M.musuh = e => M.aktif('kuat') ? Math.round(e * D().musuh) : e;
  // qi dari pil di Alam Abadi: bagian dari latihan setahun, dibatasi per tahun; 0 = sudah penuh
  M.qiPil = p => { const s = S(), u = s.done.pq || 0, f = Math.min(D().pil[p], D().pilMaks - u); if (f < .001) return 0; s.done.pq = u + f; return Math.max(1, Math.round(KS.qiGain(1) * D().latihan * f)) };
  M.umur = () => { const s = S(), g = s.tkd; if (!g || !M.aktif('separuh')) return; if (s.life > g.lf) s.life = g.lf + Math.round((s.life - g.lf) / 2); g.lf = s.life };
  M.fix = () => {
    const s = S(); if (!s) return; let g = s.tkd; if (!g || typeof g !== 'object') g = s.tkd = {}; // simpanan lama mendapat nomor tetap dari orang pertamanya
    if (typeof g.id !== 'string' || !g.id) g.id = s.people.length ? 'l' + INTI.hash([s.name, s.sur, s.gen, s.people[0].id].join('|')).toString(36) : 'n' + Math.random().toString(36).slice(2, 12); if (!Array.isArray(g.tan)) g.tan = []; g.tan = g.tan.filter((x, i, a) => D().tantangan[x] && a.indexOf(x) === i).slice(0, D().maksTan); if (!g.st || typeof g.st !== 'object') g.st = {}; if (!(g.lf > 0)) g.lf = s.life; if (g.dpt && typeof g.dpt !== 'object') delete g.dpt;
  };
  M.lahir = o => {
    const s = S(), c = s.cv, tan = o.anak ? [] : (o.tan || []).filter(x => D().tantangan[x]).slice(0, D().maksTan), g = s.tkd = { id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), lahir: o.anak ? 0 : 1, tan, st: {}, cit: o.cit ? 1 : 0, lf: 0 }, t = [];
    if (!o.anak) {
      const u = M.tk('sehat'); if (u) { s.hea = Math.max(s.hea, nilai('sehat')); s.life += D().umurSehat[u - 1] } if (M.tk('cerdas')) s.sma = Math.max(s.sma, nilai('cerdas')); if (M.tk('hubungan')) s.people.forEach(p => p.rel = Math.min(100, p.rel + nilai('hubungan')));
      if (M.tk('batu') && !tan.includes('miskin')) { c.stones += nilai('batu'); t.push(`Di bawah bantalku ada kantong kecil berisi ${rb(nilai('batu'))} batu roh. Tidak ada yang tahu dari mana.`) }
      if (M.tk('kitab')) { const L = M.kitab(), x = L.includes(o.kitab) && M.tk('kitab') > 1 ? o.kitab : L[Math.floor(Math.random() * L.length)]; c.techs.push(x); t.push(`Aku mengenal isi ${KS.TECH[x].n} bahkan sebelum bisa membaca.`) }
      if (tan.length) t.push(`Tantangan hidupku: ${tan.map(x => D().tantangan[x][0]).join(', ')}.`); if (tan.includes('separuh')) s.life = Math.round(s.life / 2);
    }
    g.lf = s.life; if (t.length) s.log[s.log.length - 1].t.push(...t);
  };
  M.kitab = () => Object.keys(KS.TECH).filter(x => KS.TECH[x].g === (M.tk('kitab') > 2 ? 'Langit' : 'Bumi') && !KS.TECH[x].demon).sort((a, b) => KS.TECH[b].q - KS.TECH[a].q);

  /* ---------- tantangan: diperiksa tiap ganti tahun dan di akhir hidup ---------- */
  const selesai = i => { const s = S(), r = C().r >= D().tantangan[i][5]; return r && (i === 'miskin' ? s.money >= D().uangMiskin : i === 'kuat' ? s.st.win >= D().menang : true) };
  const langgar = i => { const s = S(), K = D().karma; return i === 'iblis' ? s.age >= K.umur && s.karma > K.iblis : i === 'lurus' ? s.age >= K.umur && s.karma < K.lurus : i === 'mandiri' ? C().sect != null || !!s.ms : false };
  M.cek = t => {
    const s = S(), g = s.tkd; if (KS.diCoba || !g || M.cheat()) return; g.tan.forEach(i => {
      if (g.st[i]) return; const x = D().tantangan[i]; if (langgar(i)) { g.st[i] = 'gagal'; t && t.push(`Tantangan ${x[0]} gagal. Hidupku tetap berjalan.`); return } if (!selesai(i)) return;
      g.st[i] = 'ok'; const d = M.data(), baru = !d.tan[i]; if (baru) { d.tan[i] = [`${s.name} ${s.sur}`.replace(/[<>"&]/g, ''), s.age]; d.benih += x[4]; d.total += x[4]; simpan() } const h = `Tantangan ${x[0]} selesai!${baru ? ` Benih Dao +${x[4]}.` : ' Hadiahnya sudah pernah kuterima.'}`; t ? t.push(h) : KS.addLog(h);
    });
  };

  /* ---------- Benih Dao ---------- */
  M.rincian = () => {
    const s = S(), c = C(), b = D().benih, r = c.r, j = s.jalan ? ['k', 'd', 's'].filter(i => s.jalan[i] === 6).length : 0, l = c.legends.length, m = s.menara && s.menara.top || 0, i = Object.keys(s.goals || {}).length;
    return [['Ranah', r ? KS.REALM[r].n : 'Belum berkultivasi', Math.min(r, 7) * b.fana + Math.max(0, r - 7) * b.abadi], ['Jalan Agung', `${j} tamat`, j * b.jalan], ['Legenda', `${l} tumbang`, l * b.legenda], ['Menara', `Lantai ${m}`, Math.floor(m / b.menara)], ['Impian', `${i} tercapai`, Math.min(b.impianMaks, Math.floor(i / b.impian))]];
  };
  const jumlah = () => M.rincian().reduce((a, x) => a + x[2], 0);
  // dipanggil sekali di akhir hidup; kehidupan yang sama (dari slot lama) hanya memberi selisihnya
  M.akhir = () => {
    const s = S(); M.fix(); const g = s.tkd; if (g.dpt || KS.diCoba) return g.dpt; if (M.cheat()) return g.dpt = { cit: 1, n: 0, dapat: 0 };
    M.cek(null); const d = M.data(), n = jumlah(), p = d.hid[g.id]; if (p == null) d.hidup++; const dapat = Math.max(0, n - (p || 0)); delete d.hid[g.id]; d.hid[g.id] = Math.max(n, p || 0); d.benih += dapat; d.total += dapat; simpan(); return g.dpt = { n, dapat, r: M.rincian() };
  };
  const tabel = L => `<div class="lmr">${L.map(([a, b, n]) => `<div><span>${esc(a)} · ${esc(b)}</span><b>${n}</b></div>`).join('')}</div>`, CIT = 'Kehidupan yang memakai cheat tidak menghasilkan Benih Dao dan tidak bisa menyelesaikan tantangan.';
  M.htmlAkhir = () => { const x = M.akhir(); if (!x) return ''; return `<div class="sec">Benih Dao</div>` + (x.cit ? `<div class="lmw"><b>+0 Benih Dao</b><p>${S().cheat.used ? CIT : 'Hidup ini mewarisi harta dari kehidupan yang memakai cheat, jadi tidak menghasilkan Benih Dao.'}</p></div>` : tabel(x.r || []) + `<p class="tkj">+${x.dapat} Benih Dao</p>` + (x.dapat < x.n ? `<p class="sub">Kehidupan ini pernah dihitung (${x.n - x.dapat} benih), jadi hanya selisihnya yang ditambahkan.</p>` : '')) + `<p class="sub">Benihku sekarang ${rb(M.data().benih)}.</p>` };
  M.htmlCheat = () => `<div class="lmw"><b>${S() && M.cheat() ? 'Hidup ini tidak menghasilkan Benih Dao' : 'Perhatian'}</b><p>${CIT}${S() && M.cheat() ? '' : ' Sekali cheat dipakai, ini tidak bisa dibatalkan.'}</p></div>`;
  M.htmlAula = () => { const d = M.data(); return `<div class="grid2"><div>Benih Dao<b>${rb(d.benih)}</b></div><div>Total diperoleh<b>${rb(d.total)}</b></div></div><div class="sec">Tanda tantangan · ${Object.keys(d.tan).length}/${Object.keys(D().tantangan).length}</div><div class="tka">${Object.entries(D().tantangan).map(([i, x]) => `<div class="${d.tan[i] ? 'ok' : ''}"><span class="ic">${KS.ico(x[1], d.tan[i] ? '#fde68a' : '#e5e7eb')}</span><b>${x[0]}</b><small>${d.tan[i] ? `${esc(d.tan[i][0])}, umur ${rb(d.tan[i][1])}` : 'Belum'}</small></div>`).join('')}</div>` };

  /* ---------- membuat karakter ---------- */
  const teks = (i, t) => { const p = D().pohon[i], v = p[3][t - 1]; return p[4].replace('#', typeof v === 'number' ? v < 1 ? Math.round(v * 100) + '%' : rb(v) : v) + (i === 'sehat' ? `, umur +${D().umurSehat[t - 1]}` : '') };
  M.htmlLahir = () => {
    const d = M.data(), n = Object.keys(d.pohon).length, K = M.tk('kitab') > 1 ? M.kitab() : []; return (n ? `<label>Bonus Pohon Takdir</label><p class="sub">${Object.keys(d.pohon).map(i => teks(i, d.pohon[i])).join(' · ')}</p>` : '') + (K.length ? `<label>Kitab warisan</label><div class="seg">${K.map((x, i) => `<button data-kw="${x}" class="${i ? '' : 'on'}">${esc(KS.TECH[x].n)}</button>`).join('')}</div>` : '') +
      `<details class="tkc"><summary>Tantangan hidup <span data-jt>(tidak ada)</span></summary><p class="sub">Pilih sampai ${D().maksTan}. Hadiah diberikan sekali untuk tiap tantangan. Kalau gagal, hidup tetap berjalan.</p><div class="lmg">${Object.entries(D().tantangan).map(([i, x]) => `<button data-tn="${i}" aria-pressed="false"><span class="ic">${KS.ico(x[1], '#fde68a')}</span><span><b>${x[0]} · ${d.tan[i] ? 'sudah selesai' : `+${x[4]} benih`}</b><small>${x[2]}. Selesai: ${x[3].charAt(0).toLowerCase() + x[3].slice(1)}.</small></span></button>`).join('')}</div></details>`;
  };
  M.ikat = ov => {
    const P = ov.tkd = { tan: [], kitab: null }; ov.querySelectorAll('[data-kw]').forEach(b => { if (b.classList.contains('on')) P.kitab = b.dataset.kw; b.onclick = () => { P.kitab = b.dataset.kw; ov.querySelectorAll('[data-kw]').forEach(x => x.classList.toggle('on', x === b)) } });
    ov.querySelectorAll('[data-tn]').forEach(b => b.onclick = () => { const i = b.dataset.tn, lawan = { iblis: 'lurus', lurus: 'iblis' }[i]; if (P.tan.includes(i)) P.tan = P.tan.filter(x => x !== i); else { const L = P.tan.filter(x => x !== lawan); if (L.length >= D().maksTan) return KS.toast(`Paling banyak ${D().maksTan} tantangan`); P.tan = L.concat(i) } ov.querySelectorAll('[data-tn]').forEach(x => x.setAttribute('aria-pressed', P.tan.includes(x.dataset.tn))); ov.querySelector('[data-jt]').textContent = P.tan.length ? `(${P.tan.length} dipilih)` : '(tidak ada)' });
  };
  M.ambil = (ov, o) => { const P = ov.tkd || { tan: [] }; Object.assign(o, { tan: P.tan, kitab: P.kitab }); if (P.tan.includes('campuran')) o.root = 1; if (P.tan.includes('miskin')) o.fam = 0; return o };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r)), grid = () => { const d = M.data(); return `<div class="grid2"><div>Benih Dao<b>${rb(d.benih)}</b></div><div>Total diperoleh<b>${rb(d.total)}</b></div></div>` };
  const bisa = () => S().alive && C().r >= D().buka;
  V.hub = () => {
    const s = S(), d = M.data(), n = Object.values(d.pohon).reduce((a, b) => a + b, 0); KS.sheet('Kelahiran Kembali', `<p class="story">Tiap kehidupan meninggalkan benih. Benih itu tumbuh di kehidupan berikutnya.</p>` + grid() +
      nav('pohon', 'herb', '#bbf7d0', 'Pohon Takdir', `${n}/36 tingkat terbuka`) + nav('tan', 'medali', '#fde68a', 'Tantangan Hidup', `${Object.keys(d.tan).length}/8 selesai · dipilih saat membuat karakter`) + (s.alive ? nav('lahir', 'yin', '#ddd6fe', 'Lahir kembali', bisa() ? 'Akhiri hidup ini dan mulai lagi dengan benihnya' : `Terbuka setelah ${KS.REALM[D().buka].n}`, null, !bisa(), bisa()) : '') +
      (s.alive ? `<div class="sec">Kalau hidup ini berakhir sekarang</div>` + (M.cheat() ? M.htmlCheat() : tabel(M.rincian()) + `<p class="tkj">+${Math.max(0, jumlah() - (d.hid[s.tkd.id] || 0))} Benih Dao</p>`) : ''), null, s.alive ? () => KS.open(KS.menu) : null);
  };
  V.pohon = () => { KS.sheet('Pohon Takdir', grid() + `<p class="sub">Bonus berlaku selamanya. Bonus bertanda "lahir" mulai terasa di kehidupan berikutnya.</p>` + Object.entries(D().cabang).map(([c, x]) => `<div class="sec">${x[0]}</div>` + Object.entries(D().pohon).filter(([, p]) => p[0] === c).map(([i, p]) => { const t = M.tk(i); return nav('n:' + i, p[2], t ? '#bbf7d0' : x[2], p[1], (t ? teks(i, t) : 'Berikutnya: ' + teks(i, 1)) + (p[5] ? ' · lahir' : ''), '●'.repeat(t) + '○'.repeat(3 - t)) }).join('')).join(''), null, back('hub')) };
  V.n = i => { const p = D().pohon[i]; if (!p) return V.pohon(); const t = M.tk(i), h = D().harga[t], b = M.data().benih; KS.sheet(p[1], [1, 2, 3].map(x => `<div class="wcard ${x <= t ? 'tkok' : ''}"><b>Tingkat ${x}${x <= t ? ' · terbuka' : ''}</b><p>${teks(i, x)}</p><p class="sub">${D().harga[x - 1]} benih</p></div>`).join('') + (p[5] ? '<p class="sub">Hanya untuk hidup yang dimulai dari lahir, bukan saat melanjutkan sebagai anak.</p>' : '<p class="sub">Berlaku juga saat melanjutkan sebagai anak.</p>') + (i === 'kitab' ? '<p class="sub">Kitab ini memberi qi dan tempur seperti kitab biasa.</p>' : '') + (t < 3 ? act('beli|' + i, 'herb', '#bbf7d0', `Tumbuhkan tingkat ${t + 1}`, b < h ? `Kurang ${h - b} benih` : 'Permanen, tidak bisa ditarik kembali', `${h} benih`, b < h) : '<p class="story">Cabang ini sudah tumbuh penuh.</p>'), null, back('pohon')) };
  V.tan = () => { const d = M.data(), g = S().tkd, L = { ok: 'Selesai di hidup ini', gagal: 'Gagal di hidup ini' }; KS.sheet('Tantangan Hidup', `<p class="sub">Dipilih saat membuat karakter baru, paling banyak ${D().maksTan} sekaligus.</p>` + Object.entries(D().tantangan).map(([i, x]) => `<div class="wcard ${d.tan[i] ? 'tkok' : ''}"><b>${x[0]} · ${x[4]} benih</b><p>${x[2]}.</p><p class="sub">Selesai: ${x[3]}.</p>${g.tan.includes(i) ? `<p><b>${M.cheat() ? 'Tidak dihitung karena cheat' : L[g.st[i]] || 'Sedang berjalan'}</b></p>` : ''}${d.tan[i] ? `<p class="sub">Tanda milik ${esc(d.tan[i][0])}, umur ${rb(d.tan[i][1])}</p>` : ''}</div>`).join(''), null, back('hub')) };
  V.lahir = () => {
    if (!bisa()) return V.hub(); const c = M.cheat(); KS.sheet('Lahir kembali', `<p class="story">Aku sudah berdiri di puncak semua langit. Aku bisa melepaskan semuanya dan memulai lagi sebagai bayi.</p><div class="lmw"><b>Yang hilang selamanya</b>${D().hilang.map(x => `<p>✗ ${x}</p>`).join('')}</div><div class="wcard tkok"><b>Yang kubawa</b>${D().bawa.map(x => `<p>✔ ${x}</p>`).join('')}</div><div class="sec">Benih Dao dari hidup ini</div>` + (c ? M.htmlCheat() : tabel(M.rincian()) + `<p class="tkj">+${Math.max(0, jumlah() - (M.data().hid[S().tkd.id] || 0))} Benih Dao</p>`) +
      KS.item('slots', '', 'scroll', '#bfdbfe', 'Simpan dulu', 'Taruh di slot atau ekspor ke file') + act('lahir', 'yin', '#fecaca', 'Lahir kembali', 'Akan ditanya sekali lagi'), null, back('hub'));
  };
  M.a = {
    beli(i) { const p = D().pohon[i], d = M.data(), t = M.tk(i), h = D().harga[t]; if (!p || t > 2 || d.benih < h) return; d.benih -= h; d.pohon[i] = t + 1; simpan(); KS.sfx('win'); KS.toast(`${p[1]} tingkat ${t + 1}`); KS.open(() => M.v('n:' + i)) },
    lahir() {
      if (!bisa()) return; KS.setLast(() => M.v('lahir')); KS.card(`<div class="pic">${KS.ico('yin', '#ddd6fe')}</div><h2>Lahir kembali sekarang?</h2><p>Hidup ${esc(S().name)} ${esc(S().sur)} berakhir di umur ${rb(S().age)}. Ini tidak bisa dibatalkan.</p><p><b>${M.cheat() ? 'Hidup ini tidak menghasilkan Benih Dao karena cheat.' : `Benih Dao +${Math.max(0, jumlah() - (M.data().hid[S().tkd.id] || 0))}`}</b></p><button class="btn r" data-ya>Ya, lahir kembali</button><button class="btn" data-tdk>Batal</button>`, ov => {
        ov.querySelector('[data-tdk]').onclick = () => { KS.close(ov); KS.lanjutLembar() }; ov.querySelector('[data-ya]').onclick = () => { KS.close(ov); const s = S(); s.tkd.lk = 1; KS.akhiri('memilih lahir kembali', `Aku melepaskan keabadianku di usia ${rb(s.age)} dan memilih lahir kembali.`) };
      }, true);
    }
  };
  return M;
})();
INTI.daftar({ id: 'takdir', dunia: 'keduanya', norm() { TKD.fix() }, tahun(t) { TKD.cek(t) }, act: { tkd: r => KS.open(() => TKD.v(r)), tk: v => { const [a, ...x] = v.split('|'); TKD.a[a] && TKD.a[a](...x) } } });
