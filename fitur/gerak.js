/* ============================================================
   GERAK (gaya baru): efek jurus, petir terobosan, partikel Qi, angka naik, dan perpindahan layar
   Hanya hiasan: hasil sudah dihitung sebelum efek muncul, dan efek menghapus dirinya sendiri.
   Tidak ada yang dibuat kalau Animasi dimatikan di Menu atau perangkat meminta gerak dikurangi.
   Hanya transform, opacity, dan garis SVG yang digerakkan supaya ringan. Kilat layar penuh paling banyak dua kali.
   ============================================================ */
(function () {
  const M = GYA, S = () => KS.S, esc = t => KS.esc(t), sedikit = window.matchMedia ? matchMedia('(prefers-reduced-motion:reduce)') : { matches: false };
  M.aktif = () => M.on() && M.gerak() && !sedikit.matches && !document.hidden;
  const hapus = (el, ms) => setTimeout(() => el.remove(), ms), A = (a, b) => a + Math.random() * (b - a);

  /* ---------- bentuk partikel tiap elemen: [isi SVG 24x24, cara bergerak, warna garis] ---------- */
  const BT = {
    Api: ['<path d="M13 1Q15 8 19 12Q22 23 12 23Q2 22 5 12Q7 14 8 14Q8 7 13 1z" fill="#f0703a"/><path d="M12 13Q16 17 14 21Q9 23 9 18Q10 16 12 13z" fill="#ffd36a"/>', 'naik', '#ff9a4a'],
    Air: ['<path d="M12 1Q20 12 20 16Q19 23 12 23Q5 23 4 16Q4 12 12 1z" fill="#5fa8ee"/><path d="M8 15q0 4 4 5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>', 'lempar', '#7fc0ff'],
    Kayu: ['<path d="M3 21Q3 5 21 3Q21 19 7 19z" fill="#5fb873"/><path d="M3 21L15 9" stroke="#2f6b46" stroke-width="1.8" stroke-linecap="round"/>', 'lempar', '#8fe0a0'],
    Logam: ['<path d="M12 0L16 14L12 24L8 14z" fill="#e6eef6"/><path d="M12 0L16 14L12 24z" fill="#9fb2c6"/>', 'lempar', '#eef4fa'],
    Tanah: ['<path d="M4 9L11 3L20 7L22 16L14 22L5 19z" fill="#b98a4e"/><path d="M11 3L20 7L22 16L14 22L13 12z" fill="#8a6234"/>', 'jatuh', '#e0b878'],
    Petir: ['<path d="M14 1L5 13H11L9 23L20 9H13z" fill="#ffe26a"/>', 'pecah', '#fff0a0'],
    Angin: ['<path d="M2 9H14Q20 9 19 4Q17 1 14 3M2 15H18Q23 16 21 20Q18 23 16 20" stroke="#a9f0dc" stroke-width="2.6" fill="none" stroke-linecap="round"/>', 'lempar', '#a9f0dc'],
    Es: ['<path d="M12 0L17 12L12 24L7 12z" fill="#c8f0ff"/><path d="M12 0L17 12L12 24z" fill="#8fd4f4"/>', 'jatuh', '#d6f6ff'],
    Netral: ['<circle cx="12" cy="12" r="8" fill="#ffe9a8"/><circle cx="12" cy="12" r="4" fill="#fff"/>', 'lempar', '#ffe9a8'],
    pulih: ['<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#7fe0a0"/>', 'naik', '#9ff0b8'],
    menang: ['<path d="M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9z" fill="#ffd86a"/>', 'pecah', '#ffe9a8'],
    qi: ['<circle cx="12" cy="12" r="9" fill="#8ff0e4" opacity=".45"/><circle cx="12" cy="12" r="5" fill="#e6fffb"/>', 'kumpul', '#8ff0e4']
  };
  const butir = (k, n, ms, dari) => { const [g, cara] = BT[k] || BT.Netral; return Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + A(-.3, .3), r = A(34, 74); return `<i class="${cara}" style="--x:${Math.round(Math.cos(a) * r)}px;--y:${Math.round(Math.sin(a) * r * .8)}px;--r:${Math.round(A(-160, 160))}deg;--s:${A(.7, 1.35).toFixed(2)};--dari:${dari || 0}px;animation-delay:${Math.round((ms || 0) + i * (cara === 'lempar' ? 34 : 22))}ms"><svg viewBox="0 0 24 24">${g}</svg></i>` }).join('') };
  const kilat = (x0, y0, x1, y1, n) => { let d = `M${x0} ${y0}`; for (let i = 1; i < n; i++) { const t = i / n; d += `L${(x0 + (x1 - x0) * t + A(-1, 1) * 15).toFixed(1)} ${(y0 + (y1 - y0) * t + A(-1, 1) * 4).toFixed(1)}` } return d + `L${x1} ${y1}` };
  const sabet = (w, balik, ms) => `<svg class="sabet${balik ? ' balik' : ''}" style="animation-delay:${ms}ms" viewBox="0 0 120 120"><path pathLength="100" style="animation-delay:${ms}ms" d="M14 96Q34 28 108 18" stroke="${w}" stroke-width="13"/><path pathLength="100" style="animation-delay:${ms}ms" d="M14 96Q34 28 108 18" stroke="#fff" stroke-width="5"/></svg>`;

  /* ============================================================
     PERTARUNGAN: o = {mv, el, elM, kena, balas, pulih, jaga, akhir}
     ============================================================ */
  M.laga = (cd, o) => {
    if (!M.aktif()) return; const ar = cd.querySelector('.ar'); if (!ar) return; const f = document.createElement('div'); f.className = 'fx'; f.setAttribute('aria-hidden', 'true'); const jarak = Math.round(ar.clientWidth * .5); let k = '', d = '';
    const ku = ar.querySelector('.ki .bust'), dia = ar.querySelector('.ka .bust'), jurus = o.mv[0] === 'j' || o.mv === 'tp', el = o.mv === 'tp' ? 'Petir' : o.el || 'Netral';
    if (o.mv === 'auto') { if (o.akhir === 'win') d += butir('menang', 14, 0) } else {
      if (jurus || o.mv === 'atk') { if (ku) ku.classList.add('maju') }
      if (jurus) { if (o.kena) d += `<b class="cincin" style="--w:${BT[el][2]}"></b>` + butir(el, el === 'Petir' ? 8 : 12, 0, -jarak); if (el === 'Petir') d += `<svg class="sambar" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="100" d="${kilat(62, -6, 50, 78, 6)}"/><path pathLength="100" d="${kilat(34, -6, 48, 78, 7)}"/></svg>` } else if (o.mv === 'atk' && o.kena) d += sabet('#ffe9a8', 0, 60);
      if (o.pulih || o.mv === 'pil') k += butir('pulih', 9, 0); if (o.jaga || o.mv === 'ts') k += `<b class="tameng"></b>`; if (o.balas) { k += sabet(BT[o.elM] ? BT[o.elM][2] : '#ff9a8a', 1, 420); if (dia) dia.classList.add('maju', 'dia') } if (o.akhir === 'win') d += butir('menang', 14, 260);
    }
    f.innerHTML = `<div class="tt ku">${k}</div><div class="tt mu">${d}</div>`; ar.appendChild(f); hapus(f, 1900);
  };

  /* ============================================================
     TEROBOSAN: hasil 1 berhasil, 0 gagal. Petir turun mulai ranah 3. Ketuk untuk melewati.
     ============================================================ */
  M.terobos = (ok, nx, petir) => { // petir: banyaknya sambaran; kosong = sesuai jumlah gelombang ranah itu
    if (!M.aktif()) return; const lama = document.querySelector('.trb'); if (lama) lama.remove(); const R = KS.REALM[nx], n = petir != null ? petir : nx >= DATA.terobosan.mulai ? DATA.terobosan.gelombang(nx) : 0, pt = n > 0, naik = nx === 8 && ok, akhir = pt ? 2500 : 1700, o = document.createElement('div'); o.className = `trb ${ok ? 'ok' : 'gagal'}${pt ? ' ptr' : ''}${naik ? ' naik' : ''}`; o.style.setProperty('--w', R.c); o.style.setProperty('--akhir', akhir + 'ms');
    const bt = Array.from({ length: n }, (_, i) => { const x = 14 + (i * 37 % 9) * 9, ms = 160 + Math.round(i * 1320 / Math.max(1, n - 1)); return `<path pathLength="100" style="animation-delay:${ms}ms" d="${kilat(x, -4, 50 + (i % 3 - 1) * 4, 66, 8)}" stroke-width="${i === n - 1 ? 2.4 : 1.2}"/>` }).join('');
    o.innerHTML = `<span class="awn"></span><span class="awn b"></span>${naik ? '<span class="srt"></span>' : ''}<svg class="ptl" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${bt}</svg><div class="tkh"><b class="aur"></b><b class="aur c"></b>${M.aku(ok ? 'datar' : 'marah')}${`<div class="tt">${butir(ok ? 'qi' : 'Tanah', 12, 100)}${ok ? butir('menang', 14, akhir - 1050) : ''}</div>`}</div><p><small>${ok ? naik ? 'Gerbang langit terbuka' : 'Berhasil menembus' : 'Terobosan gagal'}</small><strong>${esc(ok ? naik ? 'Alam Abadi' : R.n : KS.REALM[Math.max(1, nx - 1)].n)}</strong></p><em>Ketuk untuk melewati</em>`;
    o.setAttribute('aria-hidden', 'true'); o.onclick = () => o.remove(); document.body.appendChild(o); hapus(o, akhir + 380);
  };

  // satu gelombang petir di layar petir kesengsaraan
  M.gelombang = (cd, B) => { if (!M.aktif() || !B.lg.length) return; const ar = cd.querySelector('.ar'); if (!ar) return; const a = B.lg[B.lg.length - 1], f = document.createElement('div'); f.className = 'fx'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = `<div class="tt tg"><svg class="sambar" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${kilat(64, -6, 50, 72, 6)}"/><path d="${kilat(30, -6, 48, 72, 7)}"/></svg>${a[2][0] === 'p' ? '<b class="tameng"></b>' : ''}${a[2] === 's' && a[4] ? butir('qi', 12, 80) : butir('Petir', 8, 60)}</div><em class="luka">−${a[3]}</em>`; ar.appendChild(f); hapus(f, 2900) };

  /* ---------- kartu hasil: hiasan menurut ikon dan isinya ---------- */
  M.hias = (ov, ic, teks) => {
    if (!M.aktif()) return; const p = ov.querySelector('.card .pic'); if (!p || typeof ic !== 'string') return; const k = /Qi \+/.test(teks) && (ic === 'lotus' || ic === 'temple' || ic === 'yin') ? 'qi' : ic === 'yin' || ic === 'crown' ? 'menang' : ic === 'heart' && !/putus|cerai|menolak|ditolak/i.test(teks) ? 'hati' : ''; if (ic === 'skull') p.classList.add('goyang'); if (!k) return;
    const t = document.createElement('div'); t.className = 'tt pic2'; t.setAttribute('aria-hidden', 'true'); if (k === 'hati') t.innerHTML = Array.from({ length: 6 }, (_, i) => `<i class="naik" style="--x:${(i - 2.5) * 22}px;--y:-60px;--r:${i % 2 ? 18 : -18}deg;--s:${A(.7, 1.1).toFixed(2)};animation-delay:${i * 90}ms">${M.gambarIkon('heart')}</i>`).join(''); else t.innerHTML = (k === 'qi' ? '<b class="aur"></b>' : '') + butir(k, k === 'qi' ? 16 : 12, 120); p.appendChild(t); hapus(t, k === 'qi' ? 3200 : 2200);
  };

  /* ============================================================
     ANGKA NAIK: dipanggil di akhir render(); teks akhir selalu sama dengan yang ditulis render()
     ============================================================ */
  let lalu = null; const hitung = (nd, a, b, f) => { if (!nd || a === b || !isFinite(a) || !isFinite(b)) return; const pas = nd.nodeValue, t0 = performance.now(); nd.nodeValue = f(a); const j = t => { if (!nd.isConnected) return; const p = Math.min(1, (t - t0) / 620), q = 1 - Math.pow(1 - p, 3); if (p < 1) { nd.nodeValue = f(a + (b - a) * q); requestAnimationFrame(j) } else nd.nodeValue = pas }; requestAnimationFrame(j); setTimeout(() => { if (nd.isConnected) nd.nodeValue = pas }, 800) };
  const akhirTeks = e => { if (!e) return null; for (let i = e.childNodes.length - 1; i >= 0; i--) if (e.childNodes[i].nodeType === 3) return e.childNodes[i]; return null }, dari = (e, sifat, a, b) => { if (!e) return; e.style.transition = 'none'; e.style[sifat] = a; void e.getBoundingClientRect(); e.style.transition = ''; e.style[sifat] = b };
  M.sesudah = () => {
    const s = S(), c = s.cv, k = [s.name, s.sur, s.gen, s.world].join('|'), K = ['hap', 'hea', 'sma', 'loo', 'karma', 'fame'], lj = document.querySelector('#cvBtn .lj'), v = { m: s.money, b: c.stones, t: KS.cp(), L: KS.L(), g: lj ? lj.getAttribute('stroke-dashoffset') : null, u: s.age }; K.forEach(x => v[x] = s[x]); const p = lalu && lalu.k === k ? lalu.v : null; lalu = { k, v }; if (!p || !M.aktif()) return;
    const mn = document.querySelectorAll('#mn span'); hitung(akhirTeks(mn[0]), p.m, v.m, x => KS.rp(Math.round(x))); hitung(akhirTeks(mn[1]), p.b, v.b, x => KS.big(Math.round(x))); if (v.m > p.m && mn[0]) mn[0].classList.add('dapat'); if (v.b > p.b && mn[1]) mn[1].classList.add('dapat');
    hitung(akhirTeks(document.querySelector('#cvBtn .tmp strong')), p.t, v.t, x => KS.big(Math.round(x)));
    document.querySelectorAll('#st .kd').forEach((e, i) => { const a = p[K[i]], b = v[K[i]]; if (a === b || a == null) return; const st = e.querySelector('strong'); hitung(st && st.firstChild && st.firstChild.nodeType === 3 ? st.firstChild : null, a, b, x => String(Math.round(x))); const u = e.querySelector('u'); if (u) dari(u, 'width', a + '%', b + '%') });
    if (lj && p.g != null && p.g !== v.g && v.L === p.L) dari(lj, 'strokeDashoffset', p.g, v.g); if (v.L > p.L) { const cv = document.getElementById('cvBtn'); cv.classList.remove('naikT'); void cv.offsetWidth; cv.classList.add('naikT'); setTimeout(() => cv.classList.remove('naikT'), 1500) }
    if (v.u !== p.u) { const a = document.getElementById('ageBtn'); a.classList.remove('putar'); void a.offsetWidth; a.classList.add('putar'); setTimeout(() => a.classList.remove('putar'), 700) }
  };

  /* ---------- perpindahan lembar: masuk dari kanan, kembali dari kiri, isi yang diperbarui tidak bergerak ---------- */
  let jejak = { t: 0, n: '' }, mundur = 0; document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.bk')) mundur = Date.now() }, true);
  M.lembar = (ov, judul) => { const n = Date.now(); if (M.on() && n - jejak.t < 140) ov.classList.add(jejak.n === judul ? 'tetap' : n - mundur < 140 ? 'kiri' : 'kanan'); jejak.n = judul };
  M.tutup = ov => { if (ov && ov.querySelector && ov.querySelector('.sheet')) jejak.t = Date.now() };
})();
