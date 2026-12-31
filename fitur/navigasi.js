/* ============================================================
   NAVIGASI: tab menu, pencarian, pemandangan layar utama, ukuran teks
   sheet() di index.html memanggil NAV.pasang(ov, judul) untuk memasang tab dan tombol cari.
   Saat memanen isi menu untuk pencarian, sheet() menyerahkan HTML-nya ke NAV.tampung tanpa menampilkannya.
   Data di S.nav {tab:{judul:kode}, pk:{'aksi|isi':jumlah dibuka}, wil:wilayah terakhir, lat:pilihan pemandangan}. Ukuran teks tersimpan per perangkat.
   ============================================================ */
window.NAV = (function () {
  const M = { panen: null }, D = () => DATA.navigasi, S = () => KS.S, G = () => KS.S.nav, esc = t => KS.esc(t), TEKS = 'kehidupan-kultivasi-teks';
  M.fix = () => { const s = S(); if (!s) return; if (!s.nav || typeof s.nav !== 'object') s.nav = {}; const g = s.nav;['tab', 'pk'].forEach(x => { if (!g[x] || typeof g[x] !== 'object' || Array.isArray(g[x])) g[x] = {} }); if (!DATA.wilayah.w.some(w => w.id === g.wil)) g.wil = null; if (g.lat !== 'langit' && !D().latar[g.lat]) g.lat = 'auto' };

  /* ---------- tab ---------- */
  // tanda titik: ada yang menunggu di balik tombol ini
  const TUNGGU = {
    brk: () => true, 'kdm|hub': () => S().kediaman.petak.some(p => p && !p.th), 'sub|secret': () => !!S().rahasia.run, 'bnt|hub': () => S().binatang.telur.some(t => t.th <= 0), 'sub|iw': () => !S().iw && S().cv.r >= 4,
    'krj|hub': () => S().kerja && S().kerja.prog < S().kerja.tgt, 'sht|hub': () => !!S().ill, 'wly|papan': () => !S().done['w:papan'], 'lgt|hub': () => false
  };
  const tunggu = b => { const f = TUNGGU[b.dataset.a + '|' + b.dataset.i] || TUNGGU[b.dataset.a]; try { return !!f && !b.disabled && f() } catch (e) { return false } };
  const bagi = (sheet, c) => {
    let cur = c.awal; const L = []; [...sheet.children].forEach(n => {
      if (n.classList.contains('hd')) return; const sec = n.classList.contains('sec'); if (sec) { const x = c.sec.find(z => z[0].test(n.textContent.trim())); cur = x ? x[1] : c.lain }
      let t = cur; if (n.dataset && n.dataset.a && c.btn) t = c.btn[n.dataset.a + '|' + n.dataset.i] || c.btn[n.dataset.a] || cur; L.push({ n, t, sec })
    }); return L;
  };
  // polos: di dalam tab, judul bagian tidak ditampilkan karena isinya sudah dikelompokkan ulang
  const tampil = (L, id, polos) => { let kep = null, ada = 0; const tutup = () => { if (kep) kep.n.hidden = id !== 'semua' && (polos || !ada) }; L.forEach(x => { if (x.sec) { tutup(); kep = x; ada = 0; return } x.n.hidden = !(id === 'semua' || x.t === '*' || x.t === id); if (!x.n.hidden) ada++ }); tutup() };
  // petunjuk bahwa tab masih berlanjut: tepi memudar dan panah yang bisa diketuk, hilang saat sampai ujung
  M.geserTab = (bk, bar) => {
    const buat = (k, n, d) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tgs ' + k; b.tabIndex = -1; b.setAttribute('aria-label', n); b.hidden = true; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`; bk.appendChild(b); return b };
    const l = buat('ki', 'Geser tab ke kiri', 'M15 5l-7 7 7 7'), r = buat('ka', 'Geser tab ke kanan', 'M9 5l7 7-7 7'), cek = () => { const m = bar.scrollWidth - bar.clientWidth; l.hidden = m < 6 || bar.scrollLeft < 6; r.hidden = m < 6 || bar.scrollLeft > m - 6 };
    const ge = d => () => bar.scrollBy({ left: d * Math.max(120, bar.clientWidth * .62), behavior: GYA.gerak() && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'auto' }); l.onclick = ge(-1); r.onclick = ge(1); bar.addEventListener('scroll', cek, { passive: true }); if (window.ResizeObserver) new ResizeObserver(cek).observe(bar); requestAnimationFrame(cek);
  };
  M.pasang = (ov, judul) => {
    const s = S(); if (!s || !s.alive) return; const sheet = ov.querySelector('.sheet'), hd = ov.querySelector('.hd');
    if (D().cariDi.includes(judul)) { const b = document.createElement('button'); b.className = 'cr'; b.setAttribute('aria-label', 'Cari menu'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>'; hd.insertBefore(b, hd.querySelector('.x')); b.onclick = () => { KS.close(ov); KS.open(() => V.cari()) } }
    const c = D().tab[judul]; if (!c || s.jail) return; M.fix(); const L = bagi(sheet, c), T = c.t.filter(t => L.some(x => !x.sec && x.t === t[0])); if (T.length < 2) return;
    const bar = document.createElement('div'); bar.className = 'tabs'; bar.setAttribute('role', 'tablist'); bar.innerHTML = [['semua', 'Semua']].concat(T).map(t => `<button role="tab" data-tb="${t[0]}">${t[1]}${t[0] !== 'semua' && L.some(x => x.t === t[0] && x.n.dataset && x.n.dataset.a && tunggu(x.n)) ? '<i class="titik" aria-label="ada yang menunggu"></i>' : ''}</button>`).join(''); const bk = document.createElement('div'); bk.className = 'tabw'; bk.appendChild(bar); hd.appendChild(bk); M.geserTab(bk, bar);
    const pilih = (id, simpan) => { if (id !== 'semua' && !T.some(t => t[0] === id)) id = 'semua'; tampil(L, id, c.polos); bar.querySelectorAll('button').forEach(b => { const on = b.dataset.tb === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); if (on && bar.scrollTo) bar.scrollLeft = Math.max(0, b.offsetLeft - 60) }); if (simpan) { G().tab[judul] = id; KS.save(); sheet.scrollTop = 0 } };
    bar.querySelectorAll('button').forEach(b => b.onclick = () => pilih(b.dataset.tb, true)); pilih(G().tab[judul] || 'semua'); ov.pilihTab = pilih;
  };

  /* ---------- pencarian ---------- */
  M.tampung = (judul, html) => { M.panen.push({ judul, html }); const d = document.createElement('div'); d.innerHTML = html; return d };
  const SUMBER = () => { const s = S(), L = [['Karier', () => KS.tab('karier')], ['Aset', () => KS.tab('aset')], ['Relasi', () => KS.tab('relasi')], ['Aktivitas', () => KS.tab('aktivitas')], ['Menu', () => KS.menu()]]; if (!s.jail && s.cv.r >= 1) L.splice(4, 0, ['Kultivasi', () => KS.cvSheet()]); return L };
  // tombol yang langsung membuka menu; tombol lain ditunjukkan di tempatnya supaya tidak terpakai tanpa sengaja
  const BUKA = ['uang', 'rmh', 'blj', 'llg', 'ush', 'krj', 'skl', 'hbg', 'sos', 'sht', 'hbi', 'plt', 'krm', 'ist', 'skt', 'fks', 'lgt', 'jln', 'wly', 'kdm', 'bnt', 'trg', 'rhs', 'mnr', 'sub', 'pp', 'help', 'prof', 'world', 'goals', 'ach', 'slots', 'hist', 'cheat', 'msk', 'hml', 'smb', 'ikr', 'wrs', 'hnt', 'drh', 'kbn', 'asl', 'pjr', 'pgl', 'pkp', 'bgs', 'kar', 'hkm', 'kbs', 'tto', 'asr', 'prt', 'psp', 'sim', 'mkm', 'pets', 'nav', 'bizStart', 'apply'];
  M.syarat = y => {
    const s = S(), a = s.world === 'abadi'; if (s.jail && (y.r || y.d || y.u)) return 'Tidak bisa dari penjara'; if (y.d === 'fana' && a) return 'Hanya di dunia fana'; if (y.d === 'abadi' && !a) return 'Butuh Alam Abadi'; if (y.u && s.age < y.u) return `Terbuka di umur ${y.u}`; if (y.r && s.cv.r < y.r) return `Butuh ranah ${KS.REALM[y.r].n}`;
    if (y.k && !s.job) return 'Butuh pekerjaan'; if (y.b && !s.biz) return 'Belum punya usaha'; if (y.s && !s.sek) return 'Sedang tidak sekolah'; if (y.m && !s.ms) return 'Butuh sekte sendiri'; if (y.t && s.cv.sect == null) return 'Belum bergabung dengan sekte'; return '';
  };
  const kunci = (a, i) => a + '|' + (i || '');
  M.kumpul = () => {
    const out = D().indeks.map(x => ({ n: x[0], k: x[1], a: x[2], i: x[3], ic: KS.ico(x[4], x[5]), s: M.syarat(x[6]), st: 1 })), ada = new Set(out.map(x => kunci(x.a, x.i)));
    SUMBER().forEach(([nm, f]) => { M.panen = []; try { f() } catch (e) { } const P = M.panen; M.panen = null; P.slice(0, 1).forEach(p => { const d = document.createElement('div'); d.innerHTML = p.html; d.querySelectorAll('[data-a]').forEach(b => { const q = kunci(b.dataset.a, b.dataset.i), t = b.querySelector('.tx b'); if (ada.has(q) || !t || b.dataset.a === 'sub' && b.dataset.i === 'secret' || b.dataset.a === 'sub' && b.dataset.i === 'alch') return; ada.add(q); const sm = b.querySelector('small'); out.push({ n: t.textContent, k: '', ket: sm ? sm.textContent : '', a: b.dataset.a, i: b.dataset.i, ic: b.querySelector('.ic').innerHTML, dis: b.disabled, dr: nm, f }) }) }) }); return out;
  };
  const pas = (x, kata) => { let sk = 0; const n = x.n.toLowerCase(), k = x.k.toLowerCase(), e = (x.ket || '').toLowerCase(); for (const w of kata) { const L = [w].concat(D().semakna[w] || []); let b = 0; L.forEach((z, j) => { const v = n.startsWith(z) ? 9 : n.includes(z) ? 7 : k.split(' ').some(q => q.startsWith(z)) ? 5 : z.length > 3 && e.includes(z) ? 2 : 0; b = Math.max(b, v - (j ? .5 : 0)) }); if (!b) return 0; sk += b } return sk + (x.st ? .6 : 0) - (x.s || x.dis ? .4 : 0) };
  M.cocok = (q, L) => { const kata = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); if (!kata.length) return []; return (L || M.kumpul()).map(x => [pas(x, kata), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 20).map(x => x[1]) };
  M.catat = (a, i) => { if (!S() || !S().nav) return; const q = kunci(a, i); if (D().indeks.some(x => kunci(x[2], x[3]) === q) || q === 'sub|secret' || q === 'sub|alch') { const p = G().pk, z = q === 'sub|secret' ? 'rhs|hub' : q === 'sub|alch' ? 'kdm|r:tun' : q; p[z] = (p[z] || 0) + 1 } };
  M.sering = L => { const p = G().pk, B = L.filter(x => x.st && !x.s), h = B.filter(x => p[kunci(x.a, x.i)] > 0).sort((a, b) => p[kunci(b.a, b.i)] - p[kunci(a.a, a.i)]).slice(0, 5); if (h.length >= 5) return h; return h.concat(D().awal.map(q => B.find(x => kunci(x.a, x.i) === q)).filter(x => x && !h.includes(x))).slice(0, 5) };
  // membuka hasil: menu dibuka langsung, tombol kegiatan ditunjukkan di menunya
  M.tuju = x => {
    if (x.st || BUKA.includes(x.a)) { M.catat(x.a, x.i); return KS.ACT[x.a](x.i) }
    KS.open(x.f); const ov = document.querySelector('#ovs .ov:last-child'), b = ov && [...ov.querySelectorAll('[data-a]')].find(z => z.dataset.a === x.a && (z.dataset.i || '') === (x.i || '')); if (!b) return; if (b.closest('[hidden]') && ov.pilihTab) ov.pilihTab('semua'); const lp = b.closest('details'); if (lp) lp.open = true; b.scrollIntoView({ block: 'center' }); b.classList.add('sorot'); if (!b.disabled) b.focus({ preventScroll: true });
  };
  const V = {};
  V.cari = () => {
    M.fix(); const L = M.kumpul(), ov = KS.sheet('Cari', '<label for="navQ">Cari menu, kegiatan, atau orang</label><input id="navQ" type="search" placeholder="contoh: telur, utang, menara" autocomplete="off" autocapitalize="none"><div id="navH" aria-live="polite"></div>', null, () => KS.open(KS.menu)), q = ov.querySelector('#navQ'), h = ov.querySelector('#navH'); let R = [];
    const baris = (x, j) => `<button class="item" data-h="${j}" ${x.s ? 'disabled' : ''}><span class="ic">${x.ic}</span><span class="tx"><b>${esc(x.n)}</b><small>${esc(x.s || x.ket || '')}${x.dr ? `${x.ket ? ' · ' : ''}di ${x.dr}` : ''}</small></span></button>`;
    const isi = () => { const t = q.value.trim(); R = t ? M.cocok(t, L) : M.sering(L); h.innerHTML = `<div class="sec">${t ? R.length ? `${R.length} hasil` : 'Tidak ketemu' : 'Sering dibuka'}</div>` + (R.map(baris).join('') || '<p class="story">Coba kata lain yang lebih pendek.</p>'); h.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const x = R[+b.dataset.h]; KS.close(ov); M.tuju(x) }) };
    q.oninput = isi; isi(); return ov;
  };

  /* ---------- pemandangan ---------- */
  M.kunjung = id => { M.fix(); if (G().wil !== id) { G().wil = id; KS.save(); KS.render() } };
  const istana = () => { const p = WLY.pagoda, a = WLY.awan; return `${a(70, 70, 1.1, .7)}${a(330, 60, 1, .7)}${p(80, 160, 1.2, '#fff7ed', '#b45309')}${p(320, 160, 1.2, '#fff7ed', '#b45309')}<path d="M130 176L160 130H240L270 176z" fill="#fef3c7" stroke="#111" stroke-width="2"/><path d="M142 162H258M150 150H250M157 139H243" stroke="#d6a94a" stroke-width="2"/><path d="M186 176L192 130H208L214 176z" fill="#b91c1c"/>${p(200, 134, 1.7, '#fef9c3', '#d4a017')}<path d="M0 176Q100 164 200 176T400 172V200H0z" fill="#fff" stroke="#111" stroke-width="2"/>${a(60, 186, 2)}${a(340, 188, 2.2)}` };
  M.pilihan = () => { const s = S(), o = [['auto', 'Otomatis', 'Mengikuti wilayah terakhir yang kukunjungi'], ['langit', 'Langit Alam Abadi', 'Pemandangan lama']]; DATA.wilayah.w.filter(WLY.buka).forEach(w => o.push([w.id, w.n, w.d])); if (s.cv.r >= 1) o.push(['rumah', 'Kediamanku', 'Berubah mengikuti tingkat ruang']); if (s.post === 6) o.push(['istana', 'Istana Langit', 'Hanya untuk Kaisar Langit']); return o };
  M.pakai = () => { const g = G(), l = g.lat; if (l === 'langit') return null; if (l !== 'auto' && M.pilihan().some(x => x[0] === l)) return l; return g.wil && WLY.buka(DATA.wilayah.w.find(w => w.id === g.wil)) ? g.wil : S().post === 6 ? 'istana' : null };
  M.gambar = (id, tod, sosok) => {
    const [y, x, k] = D().latar[id], w = DATA.wilayah.w.find(z => z.id === id), b = BNT.ikut(), wk = D().waktu[tod]; let isi, L; if (w) { const u = WLY.lukis(id); isi = u.g; L = u.l } else if (id === 'rumah') { isi = KDM.gambar().match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]; L = ['#7dd3fc', '#fff'] } else { isi = istana(); L = ['#fde68a', '#fff7ed'] }
    const hewan = b ? BNT.gambar(S().cv.beast.j, S().cv.beast.e, 'none').replace('<svg ', `<svg x="${x + 24}" y="${k - 27}" width="28" height="28" `) : '';
    const malam = tod === 3 ? Array.from({ length: 22 }, (_, i) => `<circle class="tw" style="animation-delay:-${i % 5 * .5}s" cx="${(i * 83 + 17) % 400}" cy="${y + (i * 17 + 5) % 52}" r="${.8 + i % 3 * .4}" fill="#fff"/>`).join('') : '';
    return `<svg viewBox="0 ${y} 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="navL" x2="0" y2="1"><stop offset="0" stop-color="${L[0]}"/><stop offset="1" stop-color="${L[1]}"/></linearGradient></defs>${isi.replace('url(#G)', 'url(#navL)')}${wk ? `<rect y="${y - 60}" width="400" height="260" fill="${wk[0]}" opacity="${wk[1]}"${wk[2] ? ` style="mix-blend-mode:${wk[2]}"` : ''}/>` : ''}${malam}<g transform="translate(${x} ${k}) scale(1.25) translate(-60 ${-k})">${sosok(k)}</g>${hewan}</svg><span class="cap">${esc(w ? w.n : id === 'rumah' ? S().caves.length ? KS.CAVES[Math.max(...S().caves)][0] : 'Kediamanku' : 'Istana Langit')} · ${['Pagi', 'Siang', 'Senja', 'Malam'][tod]}</span>`;
  };
  // dipanggil scene(); null berarti pakai pemandangan langit yang lama
  M.latar = (tod, sosok) => { try { M.fix(); const id = M.pakai(); return id ? M.gambar(id, tod, sosok) : null } catch (e) { return null } };
  V.latar = () => { if (S().world !== 'abadi') return KS.toast('Pemandangan bisa dipilih di Alam Abadi'); M.fix(); const IC = { auto: ['plane', '#bfdbfe'], langit: ['gate', '#fef3c7'], rumah: ['house', '#fde68a'], istana: ['crown', '#fde68a'] }; KS.sheet('Pemandangan', '<p class="sub">Gambar di layar utama. Waktunya berganti tiap tahun.</p>' + M.pilihan().map(([id, n, d]) => { const w = DATA.wilayah.w.find(z => z.id === id), i = IC[id] || [w.ic, w.bg]; return KS.item('nv', 'latar|' + id, i[0], G().lat === id ? '#bbf7d0' : i[1], n, d, G().lat === id ? 'Dipakai' : '') }).join(''), null, () => KS.open(KS.menu)) };

  /* ---------- ukuran teks ---------- */
  M.teks = () => { try { const v = +localStorage.getItem(TEKS); return v === 1 || v === 2 ? v : 0 } catch (e) { return 0 } };
  M.pasangTeks = () => { const v = M.teks(), c = document.documentElement.classList; c.toggle('teks1', v === 1); c.toggle('teks2', v === 2) };
  V.teks = () => KS.sheet('Ukuran teks', '<p class="sub">Berlaku di perangkat ini untuk semua kehidupan.</p>' + D().teks.map((x, i) => KS.item('nv', 'teks|' + i, 'book', M.teks() === i ? '#bbf7d0' : '#bfdbfe', x[0], x[1], M.teks() === i ? 'Dipakai' : '')).join('') + '<div class="sec">Contoh</div><p class="story">Aku menatap langit malam. Entah kenapa, hari ini bintang-bintang terasa lebih dekat.</p>', null, () => KS.open(KS.menu));
  V.hub = V.cari;
  M.v = x => (V[x] || V.cari)();
  M.a = {
    latar(id) { if (S().world !== 'abadi' || !M.pilihan().some(x => x[0] === id)) return; G().lat = id; KS.save(); KS.render(); KS.open(V.latar) },
    teks(i) { i = +i; if (![0, 1, 2].includes(i)) return; try { localStorage.setItem(TEKS, String(i)) } catch (e) { } M.pasangTeks(); KS.open(V.teks) }
  };
  return M;
})();
NAV.pasangTeks();
INTI.daftar({
  id: 'navigasi', dunia: 'keduanya', norm() { NAV.fix() },
  act: { nav: r => KS.open(() => NAV.v(r)), nv: v => { const [a, ...x] = v.split('|'); NAV.a[a] && NAV.a[a](...x) } }
});
