/* ============================================================
   TEROBOSAN RANAH
   Menu: Kultivasi > Terobosan. breakSheet() di index.html memanggil TRB.mulai().
   Urutan: persiapan -> tahap 1 (membuka meridian) -> petir kesengsaraan per gelombang mulai Inti Emas -> hasil.
   Keadaan petir (B) berupa data polos, jadi mesin yang sama dipakai tombol, mode otomatis, dan perhitungan peluang.
   Data di S.cv: fs = ranah yang ditembus dengan Fondasi Sempurna, ptr = ranah yang petirnya sedang berjalan (0 = tidak ada).
   ============================================================ */
window.TRB = (function () {
  const M = {}, D = () => DATA.terobosan, S = () => KS.S, C = () => KS.S.cv, cl = (v, a, b) => Math.max(a, Math.min(b, v)), esc = t => KS.esc(t), bl = Math.round, pc = x => bl(x * 100) + '%';
  M.jalan = null; // petir yang sedang dimainkan

  /* ============================================================
     MESIN
     ============================================================ */
  // semua yang memengaruhi terobosan; o menimpa sebagian untuk menghitung "bagaimana kalau"
  M.baca = o => { const c = C(), s = S(); const x = Object.assign({ nx: c.r + 1, p: KS.REALM[c.r].p, root: c.root || 0, sma: s.sma, hea: s.hea, form: c.form || 0, daoK: c.dao.k, daoLv: c.dao.k == null ? 0 : c.dao.lv || 0, body: c.body || 0, arts: c.arts.map(i => [i, c.alv[i] || 0]), jimat: c.tal.perisai || 0, pil: 0 }, o || {}); if (x.cp == null) x.cp = KS.cp() * (1 + x.form * .05) / (1 + (c.form || 0) * .05) * (1 + x.body * .03) / (1 + (c.body || 0) * .03) * (.5 + x.hea / 200) / (.5 + s.hea / 200); return x };
  M.tahap1 = x => { const d = D(), mk = x.nx >= d.mulai ? d.maksPetir : d.maks; return Math.min(mk, cl(x.p + x.root * .03 + x.sma / 1000 + (x.hea - 60) / 500 + x.form * d.form + x.daoLv * d.dao, .05, mk) + (x.pil ? d.pil : 0)) };
  const petirDao = x => x.daoK === 2 ? x.daoLv : 0;
  M.tahan = x => { const t = D().tahan; return Math.min(t.maks, x.body * t.body + x.form * t.form + petirDao(x) * t.dao) };
  M.redam = x => { const p = D().petir, k = x.cp / (KS.base((x.nx - 1) * 9 + 1) * 1.1); return cl(Math.pow(Math.max(k, .01), -p.pangkat), ...p.batas) };
  const potongan = (x, [i, lv]) => { const p = D().pusaka; return cl(p.dasar + (i + 2 - x.nx) * p.ranah + lv * p.alv, ...p.batas) };
  const bobot = (n, i) => { const t = D().petir.tanjak; return (1 - t / 2 + (n > 1 ? t * i / (n - 1) : t / 2)) / n };
  const baruG = B => { const p = D().petir, u = B.r() < p.ungu, m = p.acak[0] + B.r() * (p.acak[1] - p.acak[0]); B.g = { n: u ? D().ungu : D().nama.find(z => m < z[0])[1], u, l: p.total(B.nx) * bobot(B.n, B.i) * (u ? p.unguX : m) * B.f }; B.jm = 0 };
  M.baru = (x, r) => { const s = D().serap, n = D().gelombang(x.nx), B = { nx: x.nx, n, i: 0, hp: x.hea, awal: x.hea, f: M.redam(x) * (1 - M.tahan(x)) * TKD.petirK(), ps: cl(s.dasar + x.body * s.body + petirDao(x) * s.dao + x.hea * s.hea, .1, s.maks), pus: x.arts.map(a => [a[0], potongan(x, a)]).sort((a, b) => b[1] - a[1]), jimat: Math.min(D().jimat.maks, x.jimat), pakaiJ: 0, jm: 0, xp: 0, xpN: 0, akhir: '', lg: [], r: r || (() => Math.random()) }; baruG(B); return B };
  // perkiraan luka [paling kecil, paling besar] untuk sebuah pilihan
  M.kisar = (B, k) => { const z = D().petir.kisar, l = B.g.l * k * (B.jm ? D().jimat.potong : 1); return [Math.max(1, bl(l * (1 - z))), Math.max(1, bl(l * (1 + z)))] };
  const kali = (B, a) => a === 't' ? 1 : a[0] === 'p' ? 1 - (B.pus.find(p => p[0] === +a.slice(1)) || [0, 0])[1] : D().serap.gagal;
  M.terburuk = (B, a) => M.kisar(B, kali(B, a))[1];
  // a: 't' bertahan, 's' serap, 'p3' pusaka nomor 3, 'm' mundur
  M.langkah = (B, a) => {
    if (B.akhir) return B; if (a === 'm') { B.akhir = 'mundur'; return B } const s = D().serap; let k = kali(B, a), ok = 0;
    if (a === 's') { ok = B.r() < B.ps; k = ok ? s.berhasil : s.gagal; if (ok) { B.xp += s.xp[0] + Math.floor(B.r() * (s.xp[1] - s.xp[0] + 1)); B.xpN++ } } if (a[0] === 'p') B.pus = B.pus.filter(p => p[0] !== +a.slice(1)); if (B.jm) { B.jimat--; B.pakaiJ++ }
    const [x, y] = M.kisar(B, k), l = x + Math.floor(B.r() * (y - x + 1)); B.hp = Math.max(0, B.hp - l); B.luka = l; B.serapOk = a === 's' ? ok : null; B.lg.push([B.i, B.g.n, a, l, ok]); if (B.hp <= 0) { B.akhir = 'tumbang'; return B } B.i++; if (B.i >= B.n) B.akhir = 'lolos'; else baruG(B); return B;
  };
  // mode otomatis: hati-hati, menyimpan pusaka dan jimat untuk gelombang kuat, dan mundur sebelum bisa mati
  M.otomatis = B => {
    const sisa = B.n - B.i, d = B.g.l, rata = D().petir.total(B.nx) * B.f * bobot(B.n, B.i + (sisa - 1) / 2), aman = a => M.terburuk(B, a) < B.hp, kuat = d >= rata * 1.12; B.jm = 0;
    const pp = B.pus.length ? 'p' + B.pus[0][0] : null; if (B.jimat > 0 && (B.jimat >= sisa || kuat || d * 1.1 >= B.hp * .45)) B.jm = 1;
    let a = pp && (B.pus.length >= sisa || kuat || d * 1.1 >= B.hp * .45) ? pp : B.ps >= .74 && M.terburuk(B, 's') < B.hp - 12 ? 's' : 't';
    if (!aman(a)) { if (pp && aman(pp)) a = pp; else { if (B.jimat > 0) B.jm = 1; a = pp && aman(pp) ? pp : aman('t') ? 't' : 'm' } } if (a === 'm') B.jm = 0; return M.langkah(B, a);
  };
  M.tamat = B => { while (!B.akhir) M.otomatis(B); return B };
  // peluang menahan petir dan kisaran luka dari n permainan otomatis; benihnya tetap supaya angkanya tidak meloncat-loncat
  M.petir = (x, n) => { if (x.nx < D().mulai) return { p: 1, l: [0, 0], n: 0 }; const L = []; let w = 0, f = 0; for (let i = 0; i < n; i++) { const B = M.tamat(M.baru(x, INTI.acak('petir' + x.nx + '/' + i))), l = B.awal - B.hp; if (B.akhir === 'lolos') { w++; if (l <= D().sempurna.luka) f++ } if (i % 2) { const Z = M.baru(x, INTI.acak('luka' + x.nx + '/' + i)); Z.hp = Z.awal = 999; M.tamat(Z); L.push(999 - Z.hp) } } // L: luka kalau semua gelombang ditahan sampai habis
    L.sort((a, b) => a - b); return { p: w / n, f: f / n, l: [L[Math.floor(L.length * .1)], L[Math.floor(L.length * .9)]], n: D().gelombang(x.nx) } };
  M.hitung = (x, n) => { const a = M.tahap1(x), b = M.petir(x, n || 400); return { a, b: b.p, t: a * b.p, luka: b.l, f: b.f, n: b.n } };
  /* ============================================================
     PENJELASAN: apa yang paling menaikkan peluang
     ============================================================ */
  M.saran = x0 => {
    const x = Object.assign({}, x0), d = M.hitung(x, 300).t, L = [], coba = (t, o) => { const y = Object.assign({}, x, o); if (o.form || o.body || o.hea) y.cp = x.cp * (1 + y.form * .05) / (1 + x.form * .05) * (1 + y.body * .03) / (1 + x.body * .03) * (.5 + y.hea / 200) / (.5 + x.hea / 200); const g = M.hitung(y, 300).t - d; if (g >= .01) L.push([t, g]) };
    if (x.hea < 95) coba(`Pulihkan Sehat ke 100 dulu (tadi ${x.hea})`, { hea: 100 }); if (!x.pil && !TKD.tp()) coba('Telan Pil Terobosan', { pil: 1 }); if (x.form < 10) coba(`Naikkan formasi ke tingkat ${Math.min(10, x.form + 3)}`, { form: Math.min(10, x.form + 3) });
    if (x.daoK == null) coba('Pilih Dao Petir dan dalami sampai tingkat 3', { daoK: 2, daoLv: 3 }); else if (x.daoLv < 9) coba(`Dalami Dao sampai tingkat ${Math.min(9, x.daoLv + 3)}`, { daoLv: Math.min(9, x.daoLv + 3) }); if (x.sma < 85) coba(`Naikkan Cerdas ke ${Math.min(100, x.sma + 20)}`, { sma: Math.min(100, x.sma + 20) }); if (x.root < 6) coba('Murnikan akar roh satu tingkat', { root: x.root + 1 });
    if (x.nx >= D().mulai) { if (x.body < 9) coba(`Tempa tubuh ke tahap ${Math.min(9, x.body + 3)}`, { body: Math.min(9, x.body + 3) }); if (x.jimat < D().jimat.maks) coba(`Siapkan ${D().jimat.maks} Jimat Perisai`, { jimat: D().jimat.maks }); const i = cl(x.nx - 2, 0, KS.ARTS.length - 1); if (!x.arts.some(a => a[0] === i)) coba(`Miliki ${KS.ARTS[i][0]}`, { arts: x.arts.concat([[i, 0]]) }) }
    return L.sort((a, b) => b[1] - a[1]).slice(0, 3);
  };

  /* ============================================================
     HASIL
     ============================================================ */
  const efek = (ok, nx, n) => { MSK.akhir(ok); if (window.GYA && GYA.on()) GYA.terobos(ok, nx, n) };
  const tempa = xp => { const c = C(); let t = ''; if (!xp || c.body >= 9) return t; xp = TKD.tempa(xp); c.bxp += xp; t = ` Petir yang kuserap menempa tubuhku (+${xp}).`; while (c.body < 9 && c.bxp >= (c.body + 1) * 30) { c.bxp -= (c.body + 1) * 30; c.body++; S().life += 10; t += ` Tubuhku naik ke tahap ${KS.SUB_BODY[c.body]}! Batas umur +10.` } return t };
  const berhasil = (nx, B, kilat) => {
    const c = C(), pt = nx >= D().mulai, n = pt ? D().gelombang(nx) : 0, l = B ? B.awal - B.hp : 0; let t = pt ? `Aku menahan ${n} gelombang petir kesengsaraan dengan luka ${l}!` : ''; if (pt && l <= D().sempurna.luka && !c.fs.includes(nx)) { c.fs.push(nx); t += ` Fondasi Sempurna: tempur +${bl(D().sempurna.cp * 100)}% selamanya.` } if (B) t += tempa(B.xp); c.ptr = 0; M.jalan = null; efek(1, nx, kilat ? n : 0); KS.naikRanah(nx, t ? t + ' ' : '');
  };
  const gagal = (x, t, n, ic) => {
    const c = C(); c.ptr = 0; M.jalan = null; const L = M.saran(x); efek(0, x.nx, n); KS.addLog(t); KS.save(); KS.render(); KS.sfx('lose');
    KS.say(ic, '#fecaca', 'Terobosan gagal', t, `<div class="tbs"><b>${L.length ? 'Yang paling menaikkan peluangku' : 'Persiapanku sudah matang'}</b>${L.length ? L.map(([a, g]) => `<p><span>${esc(a)}</span><em>+${bl(g * 100)}%</em></p>`).join('') : '<p><span>Kali ini murni nasib. Kumpulkan qi dan coba lagi.</span></p>'}</div>`);
  };
  const selesai = (x, B, kilat) => {
    const c = C(), n = kilat ? B.i : 0; if (B.akhir === 'lolos') return berhasil(x.nx, B, kilat);
    if (B.akhir === 'mundur') { c.qi = Math.floor(c.qi * (1 - D().qiMundur)); return gagal(x, `Terobosan gagal: aku mundur di gelombang ${B.i + 1} dari ${B.n}. ${B.g.n} berikutnya terlalu kuat untuk Sehat ${B.hp}. Aku selamat, tapi ${bl(D().qiMundur * 100)}% qi hilang.` + tempa(Math.floor(B.xp / 2)), n, 'bolt') }
    c.ptr = 0; M.jalan = null; if (KS.checkDeath('petir kesengsaraan surgawi')) { MSK.akhir(0); return KS.save() } c.qi = Math.floor(c.qi * (1 - D().qiTumbang)); gagal(x, `Terobosan gagal: gelombang ${B.i + 1} dari ${B.n} merobohkanku. Aku bertahan hidup, tapi separuh qi hilang.`, n, 'bolt');
  };

  /* ============================================================
     PETIR KESENGSARAAN
     ============================================================ */
  const NAMA = { t: 'Bertahan', s: 'Serap' }, catat = B => B.lg.slice(-3).map(([i, g, a, l, ok]) => `<p>${g}: ${a[0] === 'p' ? esc(KS.ARTS[+a.slice(1)][0]) + ' menahan' : a === 's' ? ok ? 'terserap' : 'gagal diserap' : 'kutahan'}, luka ${l}.</p>`).join('');
  M.petirMain = (x, otomatis) => {
    const c = C(), B = M.baru(x), baru = window.GYA && GYA.on() && GYA.panggung; M.jalan = c; c.ptr = x.nx; KS.save();
    const terap = j0 => { S().hea = Math.max(S().cheat.imm ? 1 : 0, B.hp); c.tal.perisai = Math.max(0, c.tal.perisai - (B.pakaiJ - j0)); KS.save() };
    if (otomatis) { M.tamat(B); terap(0); return selesai(x, B, 1) }
    let pi = 0, siaga = ''; const latar = baru ? GYA.panggung('-20 60 384 240') : '', ov = KS.card('', null, true), cd = ov.querySelector('.card'); cd.classList.add('tbr', 'tbp'); cd.dataset.musik = 'terobosan';
    const gambar = () => {
      MSK.naik(B.i + 1); const g = B.g, pp = B.pus.length ? B.pus[pi % B.pus.length] : null, ks = k => [...new Set(M.kisar(B, k))].join('–'), s = D().serap, bahaya = a => M.terburuk(B, a) >= B.hp, mati = S().cheat.imm ? 'tumbang' : 'mati';
      const tb = (a, j, ket) => { const h = bahaya(a), y = siaga === a; return `<button class="btn ${h ? 'r' : a === 't' ? '' : 'g'} tbo" data-g="${a}"><b>${y ? `Yakin? Ketuk lagi untuk ${j.toLowerCase()}` : j}</b><small>${ket}${h ? ` · bisa ${mati}!` : ''}</small></button>` };
      cd.innerHTML = (baru ? `<div class="ar">${latar}<h2>Petir kesengsaraan</h2><div class="pt">${GYA.aku(B.hp < 30 ? 'sedih' : 'marah')}</div></div>` : `<h2>Petir kesengsaraan</h2>`) + `<div class="tbt" role="img" aria-label="Gelombang ${B.i + 1} dari ${B.n}">${Array.from({ length: B.n }, (_, i) => `<i class="${i < B.i ? 'ok' : i === B.i ? 'kini' : ''}"></i>`).join('')}</div>` +
        `<div class="tbh"><span>Sehat</span><div class="hp${B.hp < 30 ? ' kritis' : ''}"><i style="width:${B.hp}%;background:${B.hp < 30 ? '#e8a030' : '#2fa866'}"></i></div><strong>${B.hp}</strong></div>` +
        `<div class="niat${g.u ? ' besar' : ''}" role="status"><small>Gelombang ${B.i + 1} dari ${B.n}</small><b>${g.n}, luka ${ks(1)}</b>${g.u ? '<span>jauh lebih kuat dari biasanya</span>' : ''}</div>` + (B.lg.length ? `<div class="blog" aria-live="polite">${catat(B)}</div>` : '') +
        tb('t', 'Bertahan', `Luka ${ks(1)}`) + tb('s', 'Serap', `${pc(B.ps)} berhasil: luka ${ks(s.berhasil)}, tubuh ditempa · gagal: luka ${ks(s.gagal)}`) + (pp ? tb('p' + pp[0], 'Pakai Pusaka', `${esc(KS.ARTS[pp[0]][0])} menahan ${pc(pp[1])}: luka ${ks(1 - pp[1])}`) : '<p class="sub">Tidak ada pusaka yang tersisa.</p>') +
        `<div class="tbc">${B.pus.length > 1 ? `<button data-ganti>Ganti pusaka (${B.pus.length})</button>` : ''}${B.jimat > 0 ? `<button data-jimat aria-pressed="${!!B.jm}">Jimat Perisai (${B.jimat}): luka separuh</button>` : ''}</div>` +
        `<div class="bmv"><button class="btn g" data-g="m">Mundur<small>qi −${bl(D().qiMundur * 100)}%</small></button><button class="btn g" data-oto>Otomatis<small>sisa ${B.n - B.i} gelombang</small></button></div>`;
      const lanjut = f => { const j0 = B.pakaiJ; f(); siaga = ''; terap(j0); if (B.akhir) { KS.close(ov); return selesai(x, B, 0) } KS.sfx('hit'); gambar(); if (baru) GYA.gelombang(cd, B) };
      cd.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const a = b.dataset.g; if (a !== 'm' && bahaya(a) && siaga !== a) { siaga = a; return gambar() } lanjut(() => M.langkah(B, a)) });
      cd.querySelector('[data-oto]').onclick = () => lanjut(() => M.tamat(B)); const gt = cd.querySelector('[data-ganti]'), jm = cd.querySelector('[data-jimat]'); if (gt) gt.onclick = () => { pi = (pi + 1) % B.pus.length; siaga = ''; gambar() }; if (jm) jm.onclick = () => { B.jm = B.jm ? 0 : 1; siaga = ''; gambar() };
    }; gambar();
  };

  /* ============================================================
     PERSIAPAN
     ============================================================ */
  M.mulai = () => {
    const c = C(), nx = c.r + 1, pt = nx >= D().mulai, n = pt ? D().gelombang(nx) : 0; let pil = TKD.pil('tembus') > 0 && M.tahap1(M.baca({ pil: 1 })) - M.tahap1(M.baca()) >= .03 ? 1 : 0, yakin = 0; const ov = KS.card('', null, true), cd = ov.querySelector('.card'); cd.classList.add('tbr'); cd.dataset.musik = 'terobosan';
    const coba = oto => {
      if (!KS.S.alive) return; const x = M.baca({ pil }); KS.close(ov); if (S().cheat.sure) return berhasil(nx, null, 1); if (pil) c.pills.tembus--; const a = M.tahap1(x);
      if (Math.random() >= a) { const [u, v] = D().lukaGagal, l = KS.R(u, v); c.qi = Math.floor(c.qi * (1 - D().qiGagal)); KS.fx({ hea: -l }); let t = `Terobosan GAGAL! Meridianku belum sanggup menampung qi ${KS.REALM[nx].n}. Peluangnya ${pc(a)} dan kali ini meleset. Luka ${l}, qi hilang ${bl(D().qiGagal * 100)}%.`; if (Math.random() < .15 && c.s > 1) { c.s--; c.qi = 0; t += ' Tahapku turun satu.' } if (KS.checkDeath()) return KS.save(); return gagal(x, t, 0, 'skull') }
      if (!pt) return berhasil(nx, null, 0); M.petirMain(x, oto || KS.autoB());
    };
    const gambar = () => {
      const s = S(), sr = s.cheat.sure, x = M.baca({ pil }), h = sr ? { a: 1, b: 1, t: 1, luka: [0, 0], f: 1 } : M.hitung(x), [g0, g1] = D().lukaGagal, mati = !sr && !s.cheat.imm && s.hea <= g1, pM = mati ? (1 - h.a) * (g1 - Math.max(g0, s.hea) + 1) / (g1 - g0 + 1) : 0, tn = v => (v >= 0 ? '+' : '−') + (Math.abs(v) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%', br = (a, b, w) => `<div><span>${a}</span><b class="${w > 0 ? 'baik' : w < 0 ? 'buruk' : ''}">${b}</b></div>`, kt = (a, b, k) => `<div class="${k || ''}"><small>${a}</small><b>${b}</b></div>`, ps = v => sr ? '100%' : v > .99 ? '99%+' : pc(v), t = D().tahan, rd = M.redam(x), mk = pt ? D().maksPetir : D().maks;
      cd.innerHTML = `<h2>Terobosan ke ${esc(KS.REALM[nx].n)}</h2><div class="tb4">${kt('Peluang total', ps(h.t), 'utama ' + (h.t >= .7 ? 'baik' : h.t >= .4 ? 'sedang' : 'buruk'))}${kt('Terobosan', pc(h.a))}${pt ? kt('Menahan petir', ps(h.b)) : ''}${kt(pt ? 'Luka petir' : 'Luka kalau gagal', pt ? h.luka.join('–') : g0 + '–' + g1)}</div>` +
        `<p class="sub">${sr ? 'TEROBOSANPASTI menyala: pasti berhasil tanpa luka.' : pt ? `Sehat sekarang <b>${s.hea}</b>. Gagal terobosan melukai ${g0}–${g1}. Kalau berhasil, ${n} gelombang petir turun. Peluang petir dihitung dengan permainan otomatis.` : `Sehat sekarang <b>${s.hea}</b>. Gagal berarti luka dan kehilangan ${bl(D().qiGagal * 100)}% qi.`}</p>` +
        (mati ? `<div class="bhy" role="alert"><b>Aku bisa mati!</b> Sehatku tinggal ${s.hea}, sedangkan gagal terobosan melukai ${g0}–${g1}. Peluang mati di tahap ini sekitar ${Math.max(1, bl(pM * 100))}%.</div>` : pt && !sr && h.b < .5 ? `<div class="bhy" role="alert"><b>Petirnya terlalu kuat.</b> Kemungkinan besar aku harus mundur di tengah jalan.</div>` : '') +
        `<div class="tbc"><button data-heal ${TKD.pil('heal') > 0 && (s.hea < 100 || s.ill) ? '' : 'disabled'}>Minum Pil Penyembuh (${TKD.pil('heal')})</button><button data-pil aria-pressed="${!!pil}" ${TKD.pil('tembus') > 0 ? '' : 'disabled'}>Pil Terobosan (${TKD.pil('tembus')})${pil ? ' dipakai' : ''}</button></div>` +
        `<h3>Peluang terobosan</h3><div class="tbf">${br('Dasar ranah', pc(x.p))}${br('Akar roh', tn(x.root * .03), x.root)}${br('Cerdas ' + x.sma, tn(x.sma / 1000), x.sma)}${br('Sehat ' + x.hea, tn((x.hea - 60) / 500), x.hea - 60)}${br('Formasi tk ' + x.form, tn(x.form * D().form), x.form)}${br('Dao tk ' + x.daoLv, tn(x.daoLv * D().dao), x.daoLv)}${br('Pil Terobosan', tn(pil ? D().pil : 0), pil)}${br('Batas tertinggi', pc(mk))}</div>` +
        (pt ? `<h3>Luka petir</h3><div class="tbf">${br('Tempur ' + KS.big(KS.cp()), tn(rd - 1), 1 - rd)}${br('Tempa tubuh tk ' + x.body, tn(-x.body * t.body), x.body)}${br('Formasi tk ' + x.form, tn(-x.form * t.form), x.form)}${br('Dao Petir tk ' + petirDao(x), tn(-petirDao(x) * t.dao), petirDao(x))}${TKD.petirK() < 1 ? br('Bekas petir (Pohon Takdir)', tn(TKD.petirK() - 1), 1) : ''}${br('Pusaka', x.arts.length + ' buah', x.arts.length)}${br('Jimat Perisai', Math.min(D().jimat.maks, x.jimat) + ' lembar', x.jimat)}</div><p class="sub">Tempa tubuh, formasi, dan Dao Petir memotong luka paling banyak ${bl(t.maks * 100)}%. Total luka paling banyak ${D().sempurna.luka} memberi Fondasi Sempurna: tempur +${bl(D().sempurna.cp * 100)}% selamanya${sr ? '' : ` (sekitar ${pc(h.f)})`}.</p>` : '') +
        `<div class="tba"><button class="btn ${mati ? 'r' : ''}" data-p="${pil}">${mati ? yakin ? 'Ketuk lagi: aku siap menanggung risiko mati' : 'Tetap terobos walau bisa mati' : 'Mulai terobosan'}</button>` + (pt && !sr && !KS.autoB() && !yakin ? '<button class="btn g" data-oto>Mulai, petir otomatis</button>' : '') + '<button class="btn g" data-x>Nanti saja</button></div>';
      const jaga = oto => () => { if (mati && !yakin) { yakin = 1; return gambar() } coba(oto) }; cd.querySelector('[data-p]').onclick = jaga(0); const ot = cd.querySelector('[data-oto]'); if (ot) ot.onclick = jaga(1); cd.querySelector('[data-x]').onclick = () => { KS.close(ov); KS.lanjutLembar() };
      cd.querySelector('[data-heal]').onclick = () => { if (!(TKD.pil('heal') > 0)) return; c.pills.heal--; KS.fx({ hea: 40 }); s.ill = null; yakin = 0; KS.save(); KS.render(); KS.sfx('tap'); gambar() }; cd.querySelector('[data-pil]').onclick = () => { if (!(TKD.pil('tembus') > 0)) return; pil = pil ? 0 : 1; yakin = 0; gambar() };
    }; gambar();
  };
  // data dari simpanan lama atau petir yang terputus karena game ditutup: dihitung mundur
  M.fix = () => { const c = C(); c.fs = [...new Set((Array.isArray(c.fs) ? c.fs : []).filter(i => Number.isInteger(i) && i >= D().mulai && i <= c.r))]; if (c.ptr && M.jalan !== c) { if (c.ptr === c.r + 1 && S().alive) { c.qi = Math.floor(c.qi * (1 - D().qiMundur)); KS.addLog(`Petir kesengsaraan terputus sebelum selesai. Aku mundur, dan ${bl(D().qiMundur * 100)}% qi hilang.`) } c.ptr = 0 } };
  return M;
})();
INTI.daftar({ id: 'terobosan', dunia: 'keduanya', norm() { TRB.fix() } });
