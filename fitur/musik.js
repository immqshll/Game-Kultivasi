/* ============================================================
   MUSIK DAN SUARA
   Menu: Menu > Suara
   Semua bunyi dibuat Web Audio. Satu "meja" (deck) memainkan satu suasana, birama demi birama; saat suasana berganti,
   meja lama mengecil lalu dibongkar. Paling banyak dua meja hidup bersamaan.
   Suasana dibaca dari layar: kartu dengan data-musik, kalau tidak ada maka dunia tempat tokoh hidup.
   Angka acaknya sendiri, jadi musik tidak memengaruhi keberuntungan di game.
   Pilihan tersimpan per perangkat di KUNCI {m,mv,e,ev}; sakelar lama 'kehidupan-kultivasi-snd' mematikan semuanya.
   ============================================================ */
window.MSK = (function () {
  const M = {}, D = () => DATA.musik, KUNCI = 'kehidupan-kultivasi-musik', INDUK = 'kehidupan-kultivasi-snd', cl = (v, a, b) => Math.max(a, Math.min(b, v)), hz = n => 440 * Math.pow(2, (n - 69) / 12);

  /* ---------- pilihan ---------- */
  let P = null;
  M.pilihan = () => { if (!P) { let o = null; try { o = JSON.parse(localStorage.getItem(KUNCI)) } catch (e) { } o = o && typeof o === 'object' ? o : {}; const a = D().awal, v = (x, z) => Number.isFinite(x) ? cl(Math.round(x), 0, 100) : z; P = { m: o.m === 0 ? 0 : 1, mv: v(o.mv, a.mv), e: o.e === 0 ? 0 : 1, ev: v(o.ev, a.ev) } } return P };
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(P)) } catch (e) { } };
  M.induk = () => { try { return localStorage.getItem(INDUK) !== '0' } catch (e) { return true } };
  M.nyalaM = () => M.induk() && !!M.pilihan().m && M.pilihan().mv > 0; M.nyalaE = () => M.induk() && !!M.pilihan().e && M.pilihan().ev > 0;

  /* ============================================================
     MESIN: dipakai pemutar langsung dan perekam (OfflineAudioContext)
     ============================================================ */
  M.mesin = (ac, keluar, r) => {
    const Z = { ac, r, hidup: 0, L: new Set() }, R = (a, b) => a + Math.floor(r() * (b - a + 1)), P = x => r() < x, ch = L => L[Math.floor(r() * L.length)];
    // gema bersama: satu jeda dengan umpan balik, jauh lebih ringan daripada reverb
    const gm = ac.createGain(), dl = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter(); dl.delayTime.value = .41; fb.gain.value = .38; lp.type = 'lowpass'; lp.frequency.value = 2200; gm.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(keluar);
    const bs = ac.createBuffer(1, Math.floor(ac.sampleRate * .4), ac.sampleRate), bd = bs.getChannelData(0); for (let i = 0; i < bd.length; i++) bd[i] = r() * 2 - 1;
    Z.meja = s => { const g = ac.createGain(), k = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = s === 'abadi' ? 900 : 1300; f.connect(g); g.connect(keluar); k.connect(gm); g.connect(k); k.gain.value = { fana: .22, abadi: .55, tarung: .1, terobosan: .3 }[s] || .3; return { s, g, k, f, bunyi: new Set(), i: 0, naik: 0, rk: -1, tr: 0 } };
    const ramai = t => { let n = 0; Z.L.forEach(s => { if (s.dari <= t && s.sampai > t) n++ }); return n >= D().maksBunyi }; // jumlah yang berbunyi bersamaan pada saat t
    const mulai = (d, src, t, akhir) => { src.dari = t; src.sampai = akhir; Z.L.add(src); d.bunyi.add(src); Z.hidup++; src.onended = () => { Z.L.delete(src); if (d.bunyi.delete(src)) Z.hidup--; try { src.disconnect() } catch (e) { } }; src.start(t); src.stop(akhir) };
    const osc = (d, tuju, tipe, f, t, a, v, pj, lepas) => { // a = waktu naik, pj = panjang, lepas = waktu turun
      if (ramai(t)) return null; const o = ac.createOscillator(), g = ac.createGain(); o.type = tipe; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); if (lepas) { g.gain.setValueAtTime(v, Math.max(t + a, t + pj)); g.gain.linearRampToValueAtTime(0, t + Math.max(a, pj) + lepas) } else g.gain.exponentialRampToValueAtTime(.0004, t + pj); o.connect(g); g.connect(tuju); mulai(d, o, t, t + Math.max(a, pj) + (lepas || 0) + .05); return o;
    };
    const gores = () => r() * .014, alat = {
      petik: (d, n, t, v, pj) => { t += gores(); osc(d, d.g, 'triangle', hz(n), t, .004, v, pj || 1.3); if (v > .05) osc(d, d.g, 'sine', hz(n + 12), t, .003, v * .35, .35) },
      bas: (d, n, t, v, pj) => osc(d, d.g, 'sine', hz(n), t, .02, v, pj),
      basGerak: (d, n, t, v, pj) => osc(d, d.f, 'sawtooth', hz(n), t, .008, v, pj),
      seruling: (d, n, t, v, pj) => { const o = osc(d, d.g, 'sine', hz(n), t, .09, v, pj, .28); if (!o) return; const l = ac.createOscillator(), g = ac.createGain(); l.frequency.value = 5.2; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(hz(n) * .006, t + Math.min(.7, pj)); l.connect(g); g.connect(o.frequency); mulai(d, l, t, t + pj + .4) },
      alas: (d, L, t, v, pj) => L.forEach((n, i) => osc(d, d.f, i % 2 ? 'sine' : 'triangle', hz(n) * (i % 2 ? 1.002 : 1), t, Math.min(1.4, pj * .35), v, pj * .75, pj * .45)),
      lonceng: (d, n, t, v) => { osc(d, d.g, 'sine', hz(n), t, .004, v, 2.8); osc(d, d.g, 'sine', hz(n) * 2.76, t, .003, v * .28, .9) },
      gendang: (d, t, v, f0) => { if (ramai(t)) return; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * .38, t + .16); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + .3); o.connect(g); g.connect(d.g); mulai(d, o, t, t + .33) },
      desis: (d, t, v, f, pj) => { if (ramai(t)) return; const b = ac.createBufferSource(), h = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = bs; h.type = 'bandpass'; h.frequency.value = f; h.Q.value = 1.1; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + pj); b.connect(h); h.connect(g); g.connect(d.g); mulai(d, b, t, t + pj + .02) }
    };

    /* ---------- melodi: pola pendek yang diulang, digeser, dan diakhiri berbeda ---------- */
    const nadaT = (X, k) => { const T = X.tangga, n = T.length, o = Math.floor(k / n); return T[k - o * n] + o * 12 }; // urutan ke-k di tangga nada
    const dekat = (X, k, L) => { for (let j = 0; j < 4; j++) for (const s of [j, -j]) { const p = ((nadaT(X, k + s) % 12) + 12) % 12; if (L.some(a => ((a % 12) + 12) % 12 === p)) return k + s } return k };
    const pola = X => { const I = ch(D().irama); let k = R(2, X.tangga.length + 1); return I.map(([a, p]) => { const n = [a, p, k]; k = cl(k + ch([-2, -1, -1, 1, 1, 2, 0]), 0, X.tangga.length * 2 - 1); return n }) };
    const kalimat = X => { const a = pola(X), b = pola(X), geser = (L, n) => L.map(([x, p, k]) => [x, p, cl(k + n, 0, X.tangga.length * 2)]); return P(.5) ? [a, geser(a, ch([-1, 1, 2])), b, a] : [a, b, geser(a, ch([-2, 1])), P(.5) ? null : b] };

    /* ---------- satu birama; mengembalikan panjangnya ---------- */
    Z.birama = (d, t) => {
      const X = D().suasana[d.s], kt = 60 / X.tempo, B = kt * 4, u = kt / 2, i = d.i++, bb = i % 4;
      if (bb === 0) { let z; do z = R(0, X.rangkai.length - 1); while (z === d.rk && X.rangkai.length > 1); d.rk = z; d.mel = kalimat(X); d.alat = { melodi: i < 4 ? P(.5) : P(.72), suling: P(.45), petik: i < 4 || P(.85), alas: P(.75), hias: P(.5) }; d.gd = ch(D().genderang); d.arp = ch([[0, 2, 1, 2, 3, 2, 1, 2], [0, 1, 2, 3, 2, 1, 2, 1], [0, 2, 3, 1, 2, 3, 1, 2], [0, 3, 2, 1, 3, 2, 1, 0]]) }
      const [ak, jn] = X.rangkai[d.rk][bb], L = D().akor[jn].map(x => x + ak), Q = X.dasar, A = d.alat, LL = L.concat(L.map(x => x + 12)), M0 = d.mel[bb];
      if (d.s === 'fana') {
        alat.bas(d, Q + ak - 24, t, .2, kt * 2.4); if (P(.6)) alat.bas(d, Q + ak - 24 + (P(.5) ? 7 : 0), t + kt * 2, .13, kt * 1.7); if (A.alas) alat.alas(d, L.slice(0, 3).map(x => x + Q - 12), t, .032, B);
        if (A.petik) d.arp.forEach((k, j) => { if (j === 0 || P(j % 2 ? .55 : .86)) alat.petik(d, Q - 12 + LL[k], t + j * u, .062 + (j ? r() * .022 : .03), 1.2) });
        if (A.melodi && M0) M0.forEach(([a, p, k], j) => { const n = Q + nadaT(X, j ? k : dekat(X, k, L)); A.suling ? alat.seruling(d, n, t + a * u, .06, p * u * .9) : alat.petik(d, n, t + a * u, .1, .9 + p * .25) });
        if (A.hias && bb === 3 && P(.5)) [0, 1, 2].forEach(j => alat.petik(d, Q + 12 + nadaT(X, 4 - j), t + B - (3 - j) * u * .5, .035, .8));
      } else if (d.s === 'abadi') {
        if (bb % 2 === 0) alat.bas(d, Q + ak - 24 + (ak > 3 ? -12 : 0), t, .17, B * 1.8); alat.alas(d, L.map(x => x + Q), t, .036, B * 1.15);
        for (let j = 0, n = R(1, 3); j < n; j++) alat.lonceng(d, Q + 12 + LL[R(0, LL.length - 1)], t + R(0, 7) * u, .034 + r() * .026);
        if (A.melodi && A.suling && M0 && bb < 3) M0.slice(0, 3).forEach(([a, p, k], j) => alat.seruling(d, Q + 12 + nadaT(X, j ? k : dekat(X, k, L)), t + a * u, .042, p * u * 1.05)); else if (A.petik && P(.6)) d.arp.slice(0, 4).forEach((k, j) => alat.petik(d, Q + LL[k], t + j * kt, .034, 2));
      } else if (d.s === 'tarung') {
        const s = kt / 4; [...d.gd[0]].forEach((c, j) => { if (c === 'x') alat.gendang(d, t + j * s, .34, 118) });[...d.gd[1]].forEach((c, j) => { if (c === 'x') { alat.gendang(d, t + j * s, .17, 210); alat.desis(d, t + j * s, .085, 1500, .11) } }); if (i >= 2)[...d.gd[2]].forEach((c, j) => { if (c === 'x') alat.desis(d, t + j * s, .036, 6200, .045) });
        for (let j = 0; j < 8; j++) alat.basGerak(d, Q - 12 + ak + (j % 4 === 3 && P(.6) ? 7 : j === 6 && P(.4) ? 12 : 0), t + j * u, j % 2 ? .075 : .1, u * .85);
        if (A.petik) d.arp.forEach((k, j) => { if (P(.8)) alat.petik(d, Q + 12 + LL[k], t + j * u, .058, .34) }); if (i >= 4 && A.melodi && M0) M0.forEach(([a, p, k], j) => alat.petik(d, Q + 24 + nadaT(X, j ? k : dekat(X, k, L)), t + a * u, .082, .5 + p * .12)); if (bb === 0 && A.alas) alat.alas(d, L.map(x => x + Q), t, .034, B);
        if (bb === 3 && P(.6)) for (let j = 0; j < 4; j++) alat.gendang(d, t + B - (4 - j) * s, .14 + j * .05, 165 + j * 14);
      } else {
        const g = d.naik, up = Q + g; alat.gendang(d, t, .26, 88); alat.gendang(d, t + kt * .5, .16, 80); if (g > 1) { alat.gendang(d, t + kt * 2, .24, 92); alat.gendang(d, t + kt * 2.5, .15, 84) }
        alat.alas(d, L.map(x => x + up), t, .034 + Math.min(.014, g * .002), B); alat.bas(d, up - 24, t, .19, B * .9);
        const n = g > 3 ? 16 : 8; for (let j = 0; j < n; j++) if (j === 0 || P(.86)) alat.petik(d, up + nadaT(X, bb + Math.floor(j * 8 / n)), t + j * B / n, .036 + j / n * .04, .5); if (bb === 3) alat.desis(d, t + kt * 2, .03 + g * .004, 2600, kt * 2 > .38 ? .38 : kt * 2);
      }
      return B;
    };
    // penutup terobosan: akor yang membuka ke atas, atau nada yang jatuh
    Z.akhir = (d, ok, t) => {
      if (ok) { const q = 57 + d.naik % 5;[[0, 4, 7, 12], [5, 9, 12, 17], [0, 7, 12, 16]].forEach((L, i) => { const x = t + i * .62; alat.alas(d, L.map(n => n + q), x, .05, i === 2 ? 2.4 : .9); alat.bas(d, q - 12 + (i === 1 ? 5 : 0), x, .2, i === 2 ? 2.4 : .7); L.forEach((n, j) => alat.petik(d, q + 12 + n, x + j * .07, .075, 1.5)) });[24, 28, 31, 36].forEach((n, j) => alat.lonceng(d, q + n, t + 1.35 + j * .13, .045)) }
      else { const q = 52;[12, 10, 8, 7, 3, 0].forEach((n, j) => alat.petik(d, q + n, t + j * .24, .1 - j * .008, 1.3)); alat.alas(d, [0, 3, 8], t, .001, .1); alat.alas(d, [q - 12, q - 9, q - 5], t + .2, .05, 2.2); alat.gendang(d, t, .3, 90); alat.gendang(d, t + 1.45, .34, 66); alat.bas(d, q - 24, t + 1.45, .2, 1.8) }
    };
    Z.bongkar = d => { d.bunyi.forEach(s => { s.onended = null; Z.L.delete(s); try { s.stop() } catch (e) { } try { s.disconnect() } catch (e) { } Z.hidup-- }); d.bunyi.clear();[d.g, d.k, d.f].forEach(x => x.disconnect()) };
    return Z;
  };

  /* ============================================================
     PEMUTAR LANGSUNG
     ============================================================ */
  let AC = null, Z = null, gM = null, gE = null, sentuh = false, kini = null, jeda = 0, tunda = 0; const lama = [];
  const volM = () => M.nyalaM() ? Math.pow(M.pilihan().mv / 100, 1.5) * D().keras : 0, volE = () => M.pilihan().ev / 100, tampak = () => document.visibilityState !== 'hidden';
  const siap = () => {
    if (!sentuh) return null; if (!AC) { const X = window.AudioContext || window.webkitAudioContext; if (!X) return null; AC = new X(); const kp = AC.createDynamicsCompressor(); kp.threshold.value = -12; kp.ratio.value = 5; kp.connect(AC.destination); gM = AC.createGain(); gM.gain.value = volM(); gM.connect(kp); gE = AC.createGain(); gE.gain.value = volE(); gE.connect(AC.destination); Z = M.mesin(AC, gM, INTI.acak('musik' + Date.now())) } return AC;
  };
  // dipanggil sfx(): [konteks, tujuan] atau null kalau efek mati atau belum ada sentuhan
  M.efek = () => { if (!M.nyalaE() || !tampak() || !siap()) return null; if (AC.state !== 'running') AC.resume(); return [AC, gE] };
  const halus = (p, v, dt) => { const t = AC.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + dt) };
  const buang = d => { const i = lama.indexOf(d); if (i < 0) return; lama.splice(i, 1); clearTimeout(d.tb); clearTimeout(d.tr); Z.bongkar(d) };
  const lepas = (d, dt) => { clearTimeout(d.tr); d.tr = 0; while (lama.length) buang(lama[0]); halus(d.g.gain, 0, dt); lama.push(d); d.tb = setTimeout(() => buang(d), dt * 1000 + 80) };
  // birama berikutnya dijadwalkan sebelum yang sekarang habis; kalau layar sempat tersendat, musik menyusul tanpa menumpuk
  const jalan = d => { if (kini !== d || !tampak()) return; const n = AC.currentTime; if (d.t < n + .04) d.t = n + .06; d.t += Z.birama(d, d.t); d.tr = setTimeout(() => jalan(d), Math.max(60, (d.t - n - .75) * 1000)) };
  const putar = (s, dt, nanti) => { if (kini) lepas(kini, dt); kini = null; if (!s) return; const d = kini = Z.meja(s); d.g.gain.value = 0; const t = AC.currentTime + (nanti || 0); d.g.gain.setValueAtTime(0, t); d.g.gain.linearRampToValueAtTime(1, t + dt); d.t = t + .06; jalan(d) };
  M.adegan = () => { const L = document.querySelectorAll('#ovs [data-musik]'); return L.length ? L[L.length - 1].dataset.musik : KS.S && KS.S.world === 'abadi' ? 'abadi' : 'fana' };
  M.nilai = () => {
    if (!sentuh || !window.KS) return; if (!tampak()) return; if (!M.nyalaM()) { if (AC && kini) putar(null, .3); return } if (!siap()) return; if (AC.state !== 'running') AC.resume(); const s = M.adegan(); if (kini && kini.s === s) return;
    const sisa = jeda - AC.currentTime, cepat = s === 'tarung' || s === 'terobosan'; if (sisa > 0 && !cepat) { clearTimeout(tunda); tunda = setTimeout(M.nilai, sisa * 1000 + 30); return } putar(s, cepat ? D().silangTarung : D().silang);
  };
  let ant = 0; const minta = () => { clearTimeout(ant); ant = setTimeout(M.nilai, 90) };
  // terobosan: naik satu tangga tiap gelombang, lalu penutup sesuai hasil
  M.naik = n => { if (kini && kini.s === 'terobosan') kini.naik = cl(Math.round(n), 0, 9) };
  M.akhir = ok => { if (!M.nyalaM() || !tampak() || !siap()) return; const n = kini && kini.s === 'terobosan' ? kini.naik : 0; if (kini) lepas(kini, .25); kini = null; const d = Z.meja('terobosan'); d.naik = n; Z.akhir(d, ok, AC.currentTime + .12); jeda = AC.currentTime + D().lega; while (lama.length > 1) buang(lama[0]); lama.push(d); d.tb = setTimeout(() => buang(d), 4600); minta() };
  M.hitung = () => ({ meja: (kini ? 1 : 0) + lama.length, kini: kini && kini.s, bunyi: Z ? Z.hidup : 0, ac: AC && AC.state, sentuh, birama: kini ? kini.i : 0, konteks: AC, vol: gM && gM.gain.value, volE: gE && gE.gain.value });

  const pertama = () => { sentuh = true; if (AC && AC.state !== 'running' && tampak() && (M.nyalaM() || M.nyalaE())) AC.resume(); if (!kini) minta() };
  M.pasang = () => {
    ['pointerup', 'touchend', 'keydown', 'click'].forEach(e => document.addEventListener(e, x => { if (x.isTrusted !== false && (!sentuh || !AC || AC.state !== 'running' || !kini)) pertama() }, { capture: true, passive: true }));
    const diam = () => { if (!AC) return; if (kini) { clearTimeout(kini.tr); kini.tr = 0 } clearTimeout(tunda); AC.suspend() }, bangun = () => { if (!AC || !sentuh || !tampak()) return; AC.resume().then(() => { if (kini && !kini.tr) jalan(kini); M.nilai() }).catch(() => { }) };
    document.addEventListener('visibilitychange', () => tampak() ? bangun() : diam()); window.addEventListener('pagehide', diam); window.addEventListener('pageshow', bangun); new MutationObserver(minta).observe(document.getElementById('ovs'), { childList: true });
  };
  M.terap = () => { simpan(); if (AC) { halus(gM.gain, volM(), .15); gE.gain.cancelScheduledValues(0); gE.gain.value = volE() } M.nilai() };

  /* ============================================================
     HALAMAN SUARA
     ============================================================ */
  M.ket = () => { const p = M.pilihan(); return !M.induk() ? 'Semua mati' : `Musik ${p.m ? p.mv + '%' : 'mati'} · Efek ${p.e ? p.ev + '%' : 'mati'}` };
  M.v = () => {
    const p = M.pilihan(), on = M.induk(), geser = (k, n, v) => `<label class="gsr ${on && p[k] ? '' : 'mati'}"><span>Volume ${n}</span><b>${v}%</b><input type="range" min="0" max="100" step="5" value="${v}" data-gs="${k}" style="--v:${v}%" aria-label="Volume ${n}" ${on && p[k] ? '' : 'disabled'}></label>`;
    const ov = KS.sheet('Suara', KS.item('sndT', '', 'suara', on ? '#bbf7d0' : '#e5e7eb', 'Semua suara: ' + (on ? 'Nyala' : 'Mati'), on ? 'Ketuk untuk mematikan musik dan efek' : 'Ketuk untuk menyalakan') + `<div class="sec">Musik latar</div>` + KS.item('msk', 'm', 'music', p.m ? '#ddd6fe' : '#e5e7eb', 'Musik: ' + (p.m ? 'Nyala' : 'Mati'), 'Berganti menurut dunia, pertarungan, dan terobosan', null, !on) + geser('m', 'musik', p.mv) + `<div class="sec">Efek</div>` + KS.item('msk', 'e', 'lonceng', p.e ? '#fde68a' : '#e5e7eb', 'Efek: ' + (p.e ? 'Nyala' : 'Mati'), 'Ketukan, pukulan, menang, dan kalah', null, !on) + geser('e', 'efek', p.ev) + '<p class="sub">Suara mulai setelah sentuhan pertama dan berhenti saat game tidak terlihat. Di iPhone, pastikan tombol senyap tidak aktif.</p>', null, () => KS.open(KS.menu));
    ov && ov.querySelectorAll('[data-gs]').forEach(i => { const k = i.dataset.gs; i.oninput = () => { p[k + 'v'] = +i.value; i.style.setProperty('--v', i.value + '%'); i.parentNode.querySelector('b').textContent = i.value + '%'; M.terap() }; i.onchange = () => { if (k === 'e') KS.sfx('win') } });
  };
  M.ganti = k => { const p = M.pilihan(); if (k !== 'm' && k !== 'e') return KS.open(M.v); p[k] = p[k] ? 0 : 1; if (p[k] && !p[k + 'v']) p[k + 'v'] = D().awal[k + 'v']; M.terap(); KS.open(M.v) };
  M.sakelar = () => { try { localStorage.setItem(INDUK, M.induk() ? '0' : '1') } catch (e) { } M.terap(); KS.open(M.v) };
  return M;
})();
INTI.daftar({ id: 'musik', dunia: 'keduanya', act: { msk: k => MSK.ganti(k) } });
