/* ============================================================
   LAYAR KHUSUS (gaya baru): arena pertarungan, tas, profil, layar pembuka, dan kelahiran
   Hanya menyusun ulang tampilan. Semua tombol memakai aksi lama (data-m, data-a) dan data dibaca saja.
   ============================================================ */
(function () {
  const M = GYA, S = () => KS.S, esc = t => KS.esc(t), Q = M.kuas; let no = 0;
  // potret tanpa latar supaya tokohnya berdiri di atas pemandangan
  M.potong = h => h.replace(/<rect width="100" height="100" fill="url\(#[^)]*\)"\/>/, '').replace('class="org"', 'class="bust"');

  /* ---------- pemandangan untuk layar khusus ---------- */
  const lukis = (t, L, mlm, tod, vb, n0) => {
    const n = mlm ? Q.mix(n0, '#0d1430', .5) : tod === 2 ? Q.mix(n0, '#4a2350', .28) : n0, m = Q.mix(n, L[2], .48), d = Q.mix(n, L[2], .72), u = 'ly' + no++, [, vy] = vb.split(' ').map(Number);
    return `<svg class="ps" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}" x2="0" y2="1"><stop offset="0" stop-color="${L[0]}"/><stop offset=".55" stop-color="${L[1]}"/><stop offset="1" stop-color="${L[2]}"/></linearGradient></defs><rect x="-200" y="${vy - 60}" width="900" height="${340 - vy}" fill="url(#${u})"/>${mlm ? Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 83 + 17) % 400}" cy="${vy + (i * 37 + 9) % 90}" r="${.9 + i % 3 * .6}" fill="#fff8e2" opacity=".8"/>`).join('') : ''}${M.langitSendiri(t) ? '' : `<circle cx="318" cy="${vy + 44}" r="19" fill="${tod === 2 ? '#ffe0a0' : '#fff8e2'}"/>`}${t === 'jail' ? '' : `<path d="${Q.baris(228, 70, 29)}" fill="${d}" opacity=".85"/>${Q.kabut(196, .4, L[3], 'aw2')}`}${Q.isi(t, { n, m, d, L, mlm })}</svg>`;
  };
  M.panggung = vb => { const t = M.tempat()[0], tod = M.waktu(), L = Q.LG[KS.abd() ? 'abadi' : 'fana'][tod]; return lukis(t, L, tod === 3, tod, vb || '-20 96 384 210', M.tanah(t)) };
  M.panorama = (t, c, s, tod) => M.pura({ c, s }, () => lukis(t, Q.LG.fana[tod], tod === 3, tod, '-20 70 384 240', M.tanah(t)));

  /* ============================================================
     PERTARUNGAN
     ============================================================ */
  M.arena = (B, o) => {
    const hp = (x, l) => { const p = Math.max(0, x.hp / x.mx * 100), d = l == null ? 0 : Math.round(x.hp - l); return `<div class="hp${p < 30 ? ' kritis' : ''}"><i style="width:${p}%;background:${x === B.a ? p < 30 ? '#e8a030' : '#2fa866' : '#d9483e'}"></i></div><small><strong>${Math.round(x.hp)}</strong>/${x.mx}</small>${d ? `<em class="luka ${d > 0 ? 'naik' : ''}" aria-hidden="true">${d > 0 ? '+' : '−'}${Math.abs(d)}</em>` : ''}` };
    return `<div class="ar">${o.latar}<h2>${esc(o.judul)}</h2><div class="pt ki${B.ak ? ' hit' : ''}${B.akhir === 'lose' ? ' kalah' : ''}">${o.aku(B.akhir === 'win' ? 'senang' : B.akhir === 'lose' ? 'nangis' : 'marah')}</div><div class="pt ka${B.mk ? ' hit' : ''}${B.akhir === 'win' ? ' kalah' : ''}">${o.dia}</div></div>${o.catatan ? `<p class="sub cat">${esc(o.catatan)}</p>` : ''}<div class="bt"><div class="fg"><b>${esc(S().name)}</b>${hp(B.a, o.la)}${o.efA}</div><div class="vs" aria-hidden="true">VS</div><div class="fg"><b>${esc(o.n)}</b>${hp(B.m, o.lm)}${o.el}${o.efM}</div></div>`;
  };
  M.aku = r => { M.raut = r; try { return M.potong(KS.meAv()) } finally { M.raut = null } };
  M.ikJurus = (id, el) => { const x = M.barang('jurus', id); return `<span class="ij">${el ? M.gambarIkon('e' + el) : x ? x[0] : M.gambarIkon('fist')}</span>` };

  /* ============================================================
     TAS: kisi barang, rincian menempel di bawah
     ============================================================ */
  let pilih = null;
  M.isiTas = () => {
    const c = S().cv, s = S(), P = [], big = KS.big, B = KS.bs, bh = DATA.wilayah.bahan, wb = s.wilayah && s.wilayah.bahan || {};
    const g = (id, nama, L, kosong) => P.push({ id, nama, kosong, L: L.filter(x => x.g).sort((a, b) => b.g[1] - a.g[1]) }), tb = (a, i, t, off) => `<button class="btn" data-a="${a}" data-i="${esc(String(i))}"${off ? ' disabled' : ''}>${t}</button>`;
    g('pil', 'Pil', Object.entries(c.pills).filter(x => x[1] > 0).map(([k, n]) => ({ k: 'pil:' + k, n: KS.PILL[k].n, j: '×' + n, d: KS.PILL[k].d, g: M.barang('pil', k), a: tb('pillUse', k, k === 'tembus' ? 'Dipakai saat terobosan' : 'Pakai') })), 'Belum punya pil.');
    g('pusaka', 'Pusaka', c.arts.map(i => { const a = KS.ARTS[i], lv = c.alv[i] || 0; return { k: 'pusaka:' + i, n: a[0], j: lv ? '+' + lv : '', d: `Tempur +${Math.round(a[1] * (1 + .25 * lv) * 100)}%` + (lv < 9 ? ` · tempa: ${B(Math.round(a[2] * .3 * (lv + 1)))}, 10 energi` : ' · tempaan sempurna'), g: M.barang('pusaka', i), a: tb('forge', i, lv >= 9 ? 'Sempurna' : 'Tempa', lv >= 9) } }).concat((s.kediaman && s.kediaman.roh || []).map((r, i) => ({ k: 'roh:' + i, n: r.n, j: 'Roh', d: `Pusaka roh ${r.el} buatanku`, g: M.barang('roh', r), a: tb('kdm', 'r:ben', 'Buka bengkel') }))), 'Belum punya pusaka.');
    g('kitab', 'Kitab', c.techs.map(k => { const t = KS.TECH[k], m = t.el && c.els.includes(t.el); return { k: 'kitab:' + k, n: t.n, j: '', d: `${t.g} · kecepatan +${Math.round(t.q * (m ? 150 : 100))}% · tempur +${Math.round(t.cp * 100)}%${m ? ' · cocok dengan akarku' : ''}`, g: M.barang('kitab', k), a: tb('trg', 'hub', 'Atur susunan jurus') } }), 'Belum punya kitab.');
    const NT = { petir: 'Jimat Petir Ungu', perisai: 'Jimat Perisai Emas', kabur: 'Jimat Teleportasi' }, DT = { petir: 'Serangan petir ×3 saat bertarung', perisai: 'Menahan satu serangan penuh', kabur: 'Kabur pasti dari pertarungan' };
    g('jimat', 'Jimat', Object.keys(NT).filter(k => c.tal[k] > 0).map(k => ({ k: 'jimat:' + k, n: NT[k], j: '×' + c.tal[k], d: DT[k], g: M.barang('jimat', k), a: tb('sub', 'tal', 'Buat jimat') })), '');
    g('bahan', 'Bahan', Object.keys(bh).filter(b => wb[b] > 0).map(b => ({ k: 'bahan:' + b, n: bh[b][0], j: '×' + wb[b], d: `Nilai ${big(bh[b][2])} batu roh per buah`, g: M.barang('bahan', b), a: tb('wly', 'tas', 'Buka tas bahan') })), '');
    g('telur', 'Telur', (s.binatang && s.binatang.telur || []).map((t, i) => ({ k: 'telur:' + i, n: 'Telur ' + DATA.binatang.jenis[t.j].el, j: '', d: t.th > 0 ? `Perlu dihangatkan ${t.th} kali lagi` : 'Cangkangnya sudah retak', g: M.barang('telur', t.j), a: tb('bnt', 'hub', 'Buka kandang') })), '');
    return P.filter(p => p.L.length || p.kosong);
  };
  M.tas = back => {
    const c = S().cv, P = M.isiTas(), A = P.flatMap(p => p.L); if (!A.some(x => x.k === pilih)) pilih = A.length ? A[0].k : null;
    const rinci = x => `<div class="rc" data-rinci="${esc(x.k)}"${x.k === pilih ? '' : ' hidden'}><span class="ic">${x.g[0]}</span><div class="tx"><b>${esc(x.n)}</b>${M.label(x.g[1])}<small>${esc(x.d)}</small></div>${x.a}</div>`;
    KS.sheet('Inventori', `<div class="saku"><span>${M.ikon('batu')}${KS.big(c.stones)}</span><span>${M.gambarIkon('herb')}${KS.big(c.herbs)} herba</span></div>` + P.map(p => `<div class="sec">${p.nama}${p.L.length ? ` <em class="jml">${p.L.length}</em>` : ''}</div>` + (p.L.length ? `<div class="kisi">${p.L.map(x => `<button class="sel l${x.g[1]}" data-s="${esc(x.k)}" aria-pressed="${x.k === pilih}"><span class="ic">${x.g[0]}</span><b>${esc(x.n)}</b>${M.label(x.g[1])}${x.j ? `<i>${esc(x.j)}</i>` : ''}</button>`).join('')}</div>` : `<p class="sub">${p.kosong}</p>`)).join('') + `<div class="sec">Binatang roh</div>` + KS.item('bnt', 'hub', 'beast', '#fed7aa', 'Binatang roh', c.beast ? `${c.beast.n} ikut bertarung` : 'Kandang & telur') + (A.length ? `<div class="rinci" aria-live="polite">${A.map(rinci).join('')}</div>` : ''), ov => {
      ov.pilihBarang = k => { pilih = k; ov.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === k)); ov.querySelectorAll('[data-rinci]').forEach(r => r.hidden = r.dataset.rinci !== k) };
      ov.querySelectorAll('[data-s]').forEach(b => b.onclick = () => ov.pilihBarang(b.dataset.s));
    }, back);
  };

  /* ============================================================
     PROFIL
     ============================================================ */
  M.profil = () => {
    const s = S(), c = s.cv, k = KS.sect(), kul = c.r >= 1, sel = (g, t, sub, a, i) => `<button class="sel l${g[1]}" data-a="${a}" data-i="${i}"><span class="ic">${g[0]}</span><b>${esc(t)}</b><small>${esc(sub)}</small></button>`, L = [];
    if (kul) {
      TRG.susunan().forEach((id, i) => { const g = M.barang('jurus', id); if (g) L.push(sel(g, DATA.tarung.jurus[id].n, 'Jurus ' + (i + 1), 'trg', 'hub')) });
      const p = c.arts.slice().sort((a, b) => KS.ARTS[b][1] * (1 + .25 * (c.alv[b] || 0)) - KS.ARTS[a][1] * (1 + .25 * (c.alv[a] || 0)))[0]; if (p != null) L.push(sel(M.barang('pusaka', p), KS.ARTS[p][0] + (c.alv[p] ? ' +' + c.alv[p] : ''), 'Pusaka terkuat', 'sub', 'inv'));
      const b = window.BNT && BNT.ikut(); if (b) L.push(sel([BNT.gambar(c.beast.j, c.beast.e), 2], c.beast.n, 'Binatang roh', 'bnt', 'hub'));
    }
    try { BLJ.aktif().slice(0, 6 - L.length % 3).forEach(i => { const l = BLJ.mutu(i), z = BLJ.brg(i.id); if (l >= 0) L.push(sel([M.bingkai(z.ic, l), l], z.n, 'Dipakai', 'blj', 'inv')) }) } catch (e) { }
    const gl = [k && kul ? k.n : '', s.ms ? 'Ketua ' + s.ms.n : '', window.MNR && MNR.gelar(), window.JLN && JLN.gelar(), s.job && KS.jTitle(s.job)].filter(Boolean);
    return `<div class="prf"><div class="ar">${M.panggung('-20 84 384 222')}<div class="pt">${M.potong(KS.meAv())}</div></div><div class="nm"><h3>${esc(s.name)} ${esc(s.sur)}</h3><p>Umur ${s.age.toLocaleString('id-ID')}${kul ? ` dari batas ${s.life.toLocaleString('id-ID')}` : ''} · generasi ${s.gen}</p>${gl.length ? `<div class="glr">${gl.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div><div class="rnk"><div><small>Ranah</small><b>${esc(kul ? KS.lname(KS.L()).replace(/ (\d+)$/, '\u00a0$1') : 'Belum berkultivasi')}</b></div><div><small>Kekuatan tempur</small><b>${KS.big(KS.cp())}</b></div></div></div><div class="stats">${M.enam()}</div>` + (L.length ? `<div class="sec">Perlengkapan</div><div class="kisi">${L.join('')}</div>` : '') + `<div class="sec">Data diri</div>`;
  };
  M.enam = () => { const s = S(); return [['Bahagia', 'hap', s.hap], ['Sehat', 'hea', s.hea], ['Cerdas', 'sma', s.sma], ['Rupawan', 'loo', s.loo], ['Karma', 'karma', s.karma], ['Ketenaran', 'fame', s.fame]].map(x => M.stat(x[0], x[1], Math.round(x[2]), 0)).join('') };

  /* ============================================================
     LAYAR PEMBUKA DAN KELAHIRAN
     ============================================================ */
  M.pembuka = () => {
    const s = S(); if (!s || KS.ovs.children.length) return; const kul = s.cv.r >= 1;
    const ov = KS.card(`<div class="ar">${M.panggung('-20 40 384 266')}<h1>Kehidupan<br>Kultivasi</h1><div class="pt">${M.potong(KS.meAv())}</div></div><div class="nm"><b>${esc(s.name)} ${esc(s.sur)}</b><p>Umur ${s.age.toLocaleString('id-ID')} · ${esc(kul ? KS.lname(KS.L()) : M.tempat()[1])}</p></div><button class="btn" data-lanjut>Lanjutkan hidup</button><div class="bmv"><button class="btn g" data-b="newGame">Hidup baru</button><button class="btn g" data-b="slots">Slot simpanan</button><button class="btn g" data-b="hist">Aula leluhur</button><button class="btn g" data-b="help">Cara bermain</button></div>`, null, true);
    ov.classList.add('pbk'); ov.querySelector('[data-lanjut]').onclick = () => { KS.close(ov); KS.render() }; ov.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { KS.close(ov); KS.ACT[b.dataset.b]('') });
  };
  M.lahir = ov => {
    const cd = ov.querySelector('.card'), pic = cd.querySelector('.pic'), h2 = cd.querySelector('h2'); ov.classList.add('lhr'); const ar = document.createElement('div'); ar.className = 'ar'; pic.replaceWith(ar); h2.remove();
    const nl = q => { const b = ov.querySelector(q + '.on'); return b ? b.dataset : {} }, ltr = ['Rumah panggung di tepi kebun', 'Desa di kaki gunung api', 'Gedung tinggi di pusat kota', 'Kediaman klan di puncak gunung'];
    const gambar = () => { const g = nl('[data-g]').g || 'm', f = +(nl('[data-f]').f || 1), P = (a, x) => `<span>${M.potong(KS.av(Object.assign({ id: 'calon29' + g, g, age: a, skin: 1, hair: 0, rel: 60 }, x)))}</span>`; ar.innerHTML = M.panorama(['village', 'village', 'city', 'sect'][f], [1, 0, 0, 0][f], 0, [0, 1, 2, 0][f]) + `<h2>Kehidupan baru</h2><div class="jj" role="img" aria-label="Bayi, remaja, lalu kultivator">${P(1, {})}${P(16, {})}${P(24, { cul: 1, robe: ['#4f8f6a', '#5a7fc0', '#8a5ac0', '#3b62b0'][f] })}</div><small class="cap">${ltr[f]}</small>` };
    gambar(); ov.addEventListener('click', e => { if (e.target.closest('[data-g],[data-f]')) gambar() });
  };
})();
