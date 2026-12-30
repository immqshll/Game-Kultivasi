/* ============================================================
   RENCANA KELUARGA: persiapan, bayi tabung, kehamilan tiga trimester, persalinan, bayi kembar
   Menu: Relasi > Rencana keluarga (hanya untuk yang sudah menikah); juga dari Hubungan & keluarga > Rumah tangga
   Data di S.hamil {org:{bidan, tabib}, gagal, sk (cheat), sl:{a, id:[anak]}, rw:[{a, t}], k: kehamilan sekarang atau null}
   k = {ibu:'aku'|'dia', pid, tr:1-3, n, g:[jenis kelamin], usg, gizi, tenang, kuat, siap, rel, akar, pk:{aksi yang terpakai}, sisa, kel (keluhan), cara, byr (tempat yang sudah dibayar)}
   Satu kehamilan selesai dalam satu tahun permainan. Kalau UMUR ditekan sebelum persalinan, bayi lahir dengan sendirinya di akhir tahun.
   ============================================================ */
window.HML = (function () {
  const M = {}, D = () => DATA.hamil, k = INTI.kit('hml', 'hm', 'hm:'), { nav, act, sudah, tandai, hrg } = k;
  const S = () => KS.S, G = () => KS.S.hamil, C = () => KS.S.cv, R = (a, b) => KS.R(a, b), cl = (v, a, b) => Math.max(a, Math.min(b, v)), esc = t => KS.esc(t), rp = n => KS.rp(n), ch = L => L[Math.floor(Math.random() * L.length)], abadi = () => S().world === 'abadi', P = x => Math.random() * 100 < x;
  const nikah = p => p && p.alive && (p.type === 'Suami' || p.type === 'Istri'), pas = () => S().people.find(nikah) || null, res = (ic, bg, t) => k.res(ic, bg, t);
  M.pas = pas;
  const orang = id => S().people.find(p => p.id === id) || null, dia = () => { const q = G().k; return q ? orang(q.pid) : pas() };

  /* ---------- data & migrasi ---------- */
  M.fix = () => {
    const s = S(); if (!s) return; if (!s.hamil || typeof s.hamil !== 'object') s.hamil = {}; const g = s.hamil; if (!g.org || typeof g.org !== 'object') g.org = {}; if (!(g.gagal >= 0)) g.gagal = 0; if (!Array.isArray(g.rw)) g.rw = []; if (!g.sl || !Array.isArray(g.sl.id)) g.sl = null; if (g.k === undefined) g.k = null;
    if (!g.org.bidan) { let p; do p = k.npc('Bidan', 'Bidan', 45, R(34, 48)); while (p.g !== 'f'); g.org.bidan = p } if (s.world === 'abadi' && !g.org.tabib) g.org.tabib = k.npc('Tabib', 'Penjaga Kolam Teratai', 45, R(900, 4000), { cul: 1, imm: 1, robe: '#bbf7d0' });
    const q = g.k; if (q) { if (!orang(q.pid) || !(q.tr >= 1 && q.tr <= 3)) g.k = null; else { ['gizi', 'tenang', 'kuat', 'siap'].forEach(x => { if (!(q[x] >= 0)) q[x] = 50 }); if (!q.pk) q.pk = {}; q.n = cl(q.n || 1, 1, 3); if (!Array.isArray(q.g) || q.g.length !== q.n) q.g = Array.from({ length: q.n }, () => ch(['m', 'f'])) } }
  };
  const bid = () => abadi() ? G().org.tabib : G().org.bidan;
  M.cari = id => { const g = S() && S().hamil; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };

  /* ---------- biaya: rupiah di dunia fana (dipotong asuransi untuk urusan medis), batu roh di Alam Abadi ---------- */
  const harga = (n, medis) => abadi() ? Math.round(n / 1e6 * KS.biaya(KS.L()) * .12) : medis && window.SHT && S().sehat ? SHT.tanggung(hrg(n)) : hrg(n);
  const teks = v => v ? abadi() ? KS.bs(v) : rp(v) : 'Gratis', cukup = v => !v || (abadi() ? C().stones : S().money) >= v;
  const bayar = (v, ket) => { if (!v) return true; if (!abadi()) return INTI.bayar(v, ket, 'keluarga'); if (C().stones < v) { KS.toast('Butuh ' + KS.bs(v)); return false } C().stones -= v; return true };

  /* ============================================================
     PELUANG
     ============================================================ */
  const umurIbu = p => S().g === 'f' ? C().r >= 2 ? Math.min(28, S().age) : S().age : p.cul || p.imm ? 28 : p.age; // tubuh kultivator menua jauh lebih lambat
  M.larang = () => {
    const s = S(), p = pas(), d = D(); if (G().k) return ''; if (!p) return 'Butuh menikah dulu'; if (s.jail) return 'Tidak bisa dari penjara'; if (s.age < d.umurMin || p.age < d.umurMin) return `Kami berdua harus berumur minimal ${d.umurMin}`; if (sudah('lahir')) return 'Si kecil baru lahir. Tunggu tahun depan'; if (HUB.anak().length >= d.maksAnak) return `Sudah ada ${d.maksAnak} anak`;
    if (umurIbu(p) > 50) return `${s.g === 'f' ? 'Umurku' : 'Umur ' + p.name.split(' ')[0]} sudah lewat 50. Adopsi masih bisa di tab Relasi`; if (s.g === 'm' && s.age > 65 && C().r < 2) return 'Aku sudah terlalu tua. Adopsi masih bisa di tab Relasi'; if (p.ps && p.ps.visi < d.visi) return `Kesamaan rencana baru ${Math.round(p.ps.visi)}, butuh ${d.visi}. Bicarakan masa depan dulu`; return '';
  };
  const dasar = (T, u) => (T.find(x => u < x[0]) || [0, 0])[1];
  M.peluang = (cara, dua) => {
    const s = S(), p = pas(), d = D(); if (!p) return { n: 0, r: [], kb: 0 }; const u = umurIbu(p), tb = cara === 'tabung', r = [], f = tb ? .5 : 1, tm = (n, v) => { v = Math.round(v); if (v) r.push([n, v]) };
    tm(`${S().g === 'f' ? 'Umurku' : 'Umur ibu'}${u === 28 ? ', terjaga qi' : ' ' + u}`, tb ? abadi() ? d.dasarTabung[0][1] : dasar(d.dasarTabung, u) : dasar(d.dasar, u)); d.siap.forEach(x => { if (sudah('pr' + x[0])) tm(x[1], x[4] * f) }); if (tb && dua) tm('Dua benih', d.embrio2);
    if (!tb) { tm('Kemesraan', (p.ps.hgt - 50) / 5); if (C().r > 3) tm('Ranahku tinggi, tubuh jarang melepas benih', -Math.min(20, (C().r - 3) * 2)) } tm('Sehatku', (s.hea - 60) / 5); if (s.job && s.job.str > 60) tm('Stres kerja', -6); if (bid().rel >= 60) tm(`Bimbingan ${bid().name.split(' ')[0]}`, 4);
    const b = d.kembar, kb = (tb ? dua ? b.dua : b.satu : b.alami) + (sudah('prramuan') ? b.ramuan : 0); return { n: cl(Math.round(r.reduce((a, x) => a + x[1], 0)), 2, 90), r, kb: cl(kb, 0, 90) };
  };
  M.mulai = (cara, kb) => {
    const s = S(), p = pas(), g = G(), sk = g.sk || {}, n = sk.kembar || P(kb) ? Math.random() < D().kembar.tiga ? 3 : 2 : 1, sama = n > 1 && Math.random() < .3, g0 = ch(['m', 'f']); g.sk = null; g.gagal = 0;
    g.k = { ibu: s.g === 'f' ? 'aku' : 'dia', pid: p.id, tr: 1, n, g: Array.from({ length: n }, () => sama ? g0 : ch(['m', 'f'])), sama: sama ? 1 : 0, usg: 0, gizi: 46, tenang: 50, kuat: cl(48 + Math.round((s.hea - 60) / 6), 30, 62), siap: 18, rel: 0, akar: sk.kembar ? 60 : 0, pk: {}, sisa: D().aksi, kel: null, cara, byr: null }; keluhan();
  };
  const keluhan = () => { const q = G().k; q.kel = R(0, D().keluhan[q.tr - 1].length - 1) };
  const isi = t => { const p = dia(); return t.replace(/\{n\}/g, p ? p.name.split(' ')[0] : 'dia') }, sisi = () => G().k.ibu === 'aku' ? 0 : 1, ibuT = () => G().k.ibu === 'aku' ? 'aku' : isi('{n}');
  const beri = e => { const q = G().k, o = []; [['gizi', 'Gizi'], ['tenang', 'Tenang'], ['kuat', 'Daya tahan bayi'], ['siap', 'Kesiapan']].forEach(([x, n]) => { if (!e[x]) return; const a = q[x]; q[x] = cl(Math.round(a + e[x]), 0, 100); if (q[x] !== a) o.push(`${n} ${q[x] > a ? '+' : '−'}${Math.abs(q[x] - a)}`) }); if (e.rel) q.rel += e.rel; if (e.kel) HUB.kel().forEach(p => { p.rel = Math.min(100, p.rel + e.kel) }); return o.length ? ` ${o.join(', ')}.` : '' };

  /* ---------- risiko persalinan ---------- */
  M.risiko = tp => {
    const q = G().k, p = dia(), u = q.ibu === 'aku' ? C().r >= 2 ? 28 : S().age : p.cul || p.imm ? 28 : p.age, r = [['Dasar', 10]], tm = (n, v) => { v = Math.round(v); if (v) r.push([n, v]) }; tm('Umur ibu', u >= 40 ? 12 : u >= 35 ? 6 : 0); tm(q.usg ? `Bayi kembar ${q.n === 3 ? 'tiga' : ''}`.trim() : 'Belum pernah diperiksa', q.usg ? (q.n - 1) * 12 : 8); tm('Gizi, tenang, dan daya tahan', (62 - (q.gizi + q.tenang + q.kuat) / 3) / 2); if (q.siap < 40) tm('Kurang persiapan', 6); if (bid().rel >= 60) tm(`Bantuan ${bid().name.split(' ')[0]}`, -5);
    const n = cl(r.reduce((a, x) => a + x[1], 0), 2, 70); return { r, n, t: Math.max(1, Math.round(n * (tp ? tp[4] : 1))) };
  };
  const tempat = id => D().tempat.find(x => x[0] === id), adaT = x => !x[6] || (x[6] === 'abadi') === abadi();
  const larangT = x => { const q = G().k; return x[0] === 'bidan' && (M.risiko().n > 25 || q.usg && q.n > 1) ? 'Risikonya terlalu tinggi untuk di sini' : x[0] === 'qi' && C().r < 4 ? 'Butuh ranah Jiwa Baru Lahir' : '' };

  /* ============================================================
     PERSALINAN
     ============================================================ */
  const namaBayi = (jk, L) => { const T = D().nama[jk].filter(x => !L.includes(x[0]) && !S().people.some(p => p.name === x[0])); return (T.length ? ch(T) : ch(D().nama[jk]))[0] };
  const akarBayi = q => { const p = dia(), c = C(); if (c.r < 1 && !p.cul) return null; let t = KS.rollRoot(Math.max(c.root || 0, p.root || 0) >= 4 ? 1 : 0); if (P(q.akar)) t = Math.min(6, t + 1); return t };
  // hasil akhir; ok = tanpa komplikasi. Mengembalikan daftar anak
  M.lahir = ok => {
    const s = S(), g = G(), q = g.k, p = dia(), ab = q.ibu === 'aku' ? abadi() : !!p.imm, A = [], nm = []; let akar = null;
    for (let i = 0; i < q.n; i++) {
      if (!q.sama || i === 0) akar = akarBayi(q); const n = namaBayi(q.g[i], nm); nm.push(n); const a = KS.person('Anak', q.g[i], 0, Object.assign({ name: n, rel: cl(80 + q.rel - (ok ? 0 : 4), 40, 100), skin: Math.random() < .5 ? s.skin : p.skin, hair: Math.random() < .5 ? s.hair : p.hair, loo: cl(Math.round((s.loo + p.loo) / 2 + R(-15, 15)), 10, 100), root: akar }, ab ? { imm: 1, cul: 1, robe: '#fde68a' } : {}));
      if (q.sama && i) { a.skin = A[0].skin; a.hair = A[0].hair; a.loo = A[0].loo } s.people.push(a); A.push(a);
    }
    HUB.fix(); A.forEach(a => { if (q.n > 1) a.kbr = A.filter(z => z !== a).map(z => z.id); a.ank.cer = cl(Math.round(a.ank.cer + (q.gizi - 50) * .25), 20, 80); a.ank.hap = cl(Math.round(62 + (q.tenang - 50) * .3 - (ok ? 0 : 10)), 25, 95) });
    if (q.ibu === 'aku') s.hea = Math.max(12, s.hea - (ok ? R(6, 12) : R(18, 28))); KS.fx({ hap: ok ? 16 : 8 }); if (nikah(p)) { p.rel = Math.min(100, p.rel + 5); p.ps.hgt = Math.min(100, p.ps.hgt + 6); KS.mem(p, 'Menyambut kelahiran ' + A.map(a => a.name).join(' dan ')) } bid().rel = Math.min(100, bid().rel + 5); KS.mem(bid(), 'Membantu kelahiran ' + A.map(a => a.name).join(' dan '));
    tandai('lahir'); g.sl = { a: s.age, id: A.map(a => a.id) }; g.rw.unshift({ a: s.age, t: `${A.map(a => a.name).join(', ')}${q.n > 1 ? ` (kembar ${q.n === 3 ? 'tiga' : 'dua'})` : ''}${q.cara === 'tabung' ? ', lewat ' + (abadi() ? 'Kolam Teratai' : 'bayi tabung') : ''}` }); if (g.rw.length > 12) g.rw.length = 12; g.k = null; return A;
  };
  const kabar = (A, ok) => `Aku dikaruniai ${A.length === 1 ? 'anak' : A.length === 2 ? 'anak kembar' : 'anak kembar tiga'}: ${A.map(a => a.name).join(A.length === 3 ? ', ' : ' dan ')}.`, akarT = A => { const b = A.filter(a => a.root >= 4); return b.length ? ` ${b.map(a => a.name).join(' dan ')} memancarkan aura roh yang kuat.` : '' };
  // biaya perawatan ditagih penuh; kalau uang tidak cukup, sisanya menjadi utang seperti biaya hidup lain
  const rawat = n => { const v = harga(D().rawat * n, 1); if (abadi()) C().stones = Math.max(0, C().stones - v); else { S().money -= v; INTI.catat(-v, 'Perawatan bayi', 'keluarga') } return v };
  M.namai = (A, t, ok) => {
    const lagi = (a, i) => namaBayi(a.g, [...document.querySelectorAll('[data-nb]')].map(x => x.value)); KS.card(`<div class="pic">${KS.ico('bayi', '#fde68a')}</div><h2>${A.length === 1 ? 'Selamat datang' : A.length === 2 ? 'Dua tangis sekaligus' : 'Tiga tangis sekaligus'}</h2><p>${esc(t)}</p>${A.map((a, i) => `<div class="hmn"><div class="pva">${KS.av(a)}</div><div><label for="nb${i}">${a.g === 'm' ? 'Bayi laki-laki' : 'Bayi perempuan'}</label><input id="nb${i}" data-nb="${i}" maxlength="18" value="${esc(a.name)}" autocomplete="off"><small data-arti="${i}">${arti(a.name)}</small></div><button class="btn g" data-ac="${i}">Acak</button></div>`).join('')}<button class="btn" data-ok>Beri nama</button>`, ov => {
      const N = i => ov.querySelector(`[data-nb="${i}"]`), lihat = i => { ov.querySelector(`[data-arti="${i}"]`).textContent = arti(N(i).value.trim()) }; A.forEach((a, i) => { N(i).oninput = () => lihat(i); ov.querySelector(`[data-ac="${i}"]`).onclick = () => { N(i).value = lagi(a, i); lihat(i) } });
      ov.querySelector('[data-ok]').onclick = () => { const lm = A.map(a => a.name); A.forEach((a, i) => { a.name = N(i).value.replace(/[<>"&|]/g, '').trim().slice(0, 18) || a.name }); [...S().people, bid()].forEach(p => (p.mem || []).forEach(m => { if (/kelahiran/.test(m.t) && m.a === S().age) lm.forEach((x, i) => { m.t = m.t.replace(x, A[i].name) }) })); const w = G().rw[0]; if (w) lm.forEach((x, i) => { w.t = w.t.replace(x, A[i].name) }); KS.close(ov); KS.setLast(() => M.v('hub')); KS.addLog(kabar(A) + akarT(A)); KS.save(); KS.render(); KS.sfx('win'); KS.open(() => M.v('hub')) };
    }, true);
  };
  const arti = n => { const x = [...D().nama.m, ...D().nama.f].find(z => z[0].toLowerCase() === n.toLowerCase()); return x ? `Artinya ${x[1]}` : ' ' };

  /* ---------- akhir tahun: bayi yang belum lahir lahir sendiri ---------- */
  M.tahun = t => {
    M.fix(); const s = S(), g = G(); Object.values(g.org).forEach(p => { p.age++; if (p.rel > 50 && INTI.sunyi <= 1) p.rel--; if (!p.imm && p.age > 64) { const n = p.name; p.name = KS.ch(KS.NM[p.g]) + ' ' + KS.ch(KS.SUR); p.age = 32; p.rel = Math.round(40 + p.rel * .2); p.mem = []; t.push(`${n} pensiun. Muridnya, ${p.name}, meneruskan ruang praktiknya.`) } });
    const q = g.k; if (q) { const p = dia(), hid = p.alive, pisah = p.gone || p.type === 'Mantan', tp = D().tempat.find(x => adaT(x) && x[0] !== 'bidan' && x[0] !== 'qi'), rs = M.risiko(tp).t, ok = !P(rs), v = harga(tp[3], 1); if (!q.byr) { if (abadi()) C().stones = Math.max(0, C().stones - v); else { s.money -= v; INTI.catat(-v, 'Biaya persalinan', 'keluarga') } } if (!ok) rawat(q.n); const A = M.lahir(ok); delete s.done['hm:lahir']; t.push(kabar(A) + akarT(A) + (ok ? '' : ' Persalinannya berat dan bayinya sempat dirawat, tapi sekarang semua sehat.') + (pisah && q.ibu === 'dia' ? ` Aku dan ${p.name} mengasuh bergantian.` : !hid && q.ibu === 'dia' ? ` ${p.name} sempat menitipkan nama itu padaku.` : '')) }
    HUB.anak().forEach(a => { if (a.kbr && a.age < 18 && a.ank && a.kbr.some(id => { const z = orang(id); return z && z.alive })) a.ank.hap = Math.min(100, a.ank.hap + 1) }); if (g.sl && s.age - g.sl.a > 1) g.sl = null;
  };

  /* ============================================================
     GAMBAR: teratai yang tumbuh dari benih sampai mekar
     ============================================================ */
  M.gambar = () => {
    const q = G().k, tr = q ? q.tr : 0, n = q && q.usg ? q.n : 1, X = n === 1 ? [160] : n === 2 ? [114, 206] : [70, 160, 250], ab = abadi(), a = ab ? '#2b2f6e' : '#cfe8df', b = ab ? '#1a1d4a' : '#8fc4b4';
    const kuncup = x => tr === 0 ? `<ellipse cx="${x}" cy="92" rx="7" ry="9" fill="#a8622f" stroke="#2b2118" stroke-width="2"/>` : tr === 1 ? `<ellipse cx="${x}" cy="96" rx="7" ry="8" fill="#a8622f" stroke="#2b2118" stroke-width="2"/><path d="M${x} 88Q${x - 5} 76 ${x + 2} 64M${x + 1} 72q9-8 14-3-4 8-14 5" fill="#5fae72" stroke="#2b2118" stroke-width="2" stroke-linecap="round"/>` : `<path d="M${x} 96Q${x - 4} 76 ${x} ${tr === 2 ? 56 : 52}" fill="none" stroke="#3f8a56" stroke-width="4"/><path d="M${x} ${tr === 2 ? 58 : 60}q-${tr === 2 ? 13 : 24}-${tr === 2 ? 14 : 12} 0-${tr === 2 ? 34 : 44}q${tr === 2 ? 13 : 24} ${tr === 2 ? 20 : 32} 0 ${tr === 2 ? 34 : 44}z" fill="#f6c6d3" stroke="#2b2118" stroke-width="2.2"/>${tr === 3 ? `<path d="M${x} 60q-34-4-38-26 22 0 38 26 16-26 38-26-4 22-38 26z" fill="#dc88a8" stroke="#2b2118" stroke-width="2.2" stroke-linejoin="round"/><circle cx="${x}" cy="34" r="6" fill="#ffe9a8" opacity=".9"/>` : `<path d="M${x - 5} 40q2-8 6-11" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}`;
    return `<svg class="hmg" viewBox="0 0 320 120" role="img" aria-label="${tr ? `Teratai trimester ${tr}` : 'Benih teratai'}"><rect width="320" height="120" rx="16" fill="${a}"/><circle cx="292" cy="24" r="12" fill="${ab ? '#f4f0ff' : '#fff6dc'}"/><path d="M0 84Q80 74 160 84T320 82V104q0 16-16 16H16q-16 0-16-16z" fill="${b}"/>${X.map(kuncup).join('')}<path d="M0 100Q80 92 160 100T320 98V104q0 16-16 16H16q-16 0-16-16z" fill="${ab ? '#353a86' : '#6fae9c'}" opacity=".75"/><ellipse cx="52" cy="98" rx="24" ry="6" fill="#4f9a6e" stroke="#2b2118" stroke-width="1.6"/><ellipse cx="276" cy="102" rx="20" ry="5" fill="#4f9a6e" stroke="#2b2118" stroke-width="1.6"/></svg>`;
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r)), rinci = L => L.map(([n, v]) => INTI.baris(esc(n), (v > 0 ? '+' : '−') + Math.abs(v) + '%')).join('');
  V.hub = () => {
    const g = G(), q = g.k, p = pas(), b = bid(); if (q) return hamil(); const lr = M.larang(); let h = M.gambar();
    if (lr) h += `<p class="story">${esc(lr)}.</p>` + (p ? KS.item('hbg', 'pas', 'heart', '#fbcfe8', 'Buka halaman pasangan', p.name) : '');
    else { const a = M.peluang('alami'); h += act('coba', 'bayi', '#fbcfe8', 'Coba punya anak', INTI.sisa('hmcoba', D().coba) ? `Peluang ${a.n}% · sisa ${INTI.sisa('hmcoba', D().coba)}× tahun ini` : 'Lanjut tahun depan', null, !INTI.sisa('hmcoba', D().coba)) + nav('prog', 'herb', '#bbf7d0', 'Naikkan peluang', 'Rincian dan empat persiapan', null, false, true) + nav('tabung', abadi() ? 'lotus' : 'cross', '#bfdbfe', abadi() ? 'Kolam Teratai Kehidupan' : 'Program bayi tabung', g.gagal ? `Sudah ${g.gagal} kali belum berhasil. Ini jalan lain` : 'Lebih mahal, peluang kembar lebih besar') }
    if (g.sl) { const A = g.sl.id.map(orang).filter(Boolean); h += `<div class="sec">Si kecil</div>` + A.map(a => KS.item('hbg', 'an:' + a.id, KS.av(a), '', a.name, `${a.age} tahun · asuh dan pantau`)).join('') + (g.sl.ok ? '' : act('selapanan', 'temple', '#fde68a', 'Selapanan', 'Syukuran 35 hari · bayi bahagia, keluarga makin dekat', teks(harga(D().selapanan)), !cukup(harga(D().selapanan)))) }
    h += `<div class="sec">Orang yang membantu</div>` + nav('org', KS.av(b), '', b.name, b.kerja, b.rel + '%') + (g.rw.length ? `<div class="sec">Kelahiran di keluargaku</div>` + g.rw.map(x => `<p class="story"><b>Umur ${x.a.toLocaleString('id-ID')}</b> · ${esc(x.t)}</p>`).join('') : ''); KS.sheet('Rencana keluarga', h, null, () => KS.tab('relasi'));
  };
  V.prog = () => {
    if (M.larang() || G().k) return V.hub(); const a = M.peluang('alami'), sisa = INTI.sisa('hmcoba', D().coba);
    KS.sheet('Naikkan peluang', `<div class="wcard"><b>Peluang ${a.n}%</b>${rinci(a.r)}<p class="sub">Peluang bayi kembar ${a.kb}%.</p></div>` + act('coba', 'bayi', '#fbcfe8', 'Coba punya anak', sisa ? `Peluang ${a.n}% · sisa ${sisa}× tahun ini` : 'Lanjut tahun depan', null, !sisa) + `<div class="sec">Menaikkan peluang tahun ini</div>` + D().siap.filter(x => !x[7] || C().r >= 1).map(x => { const v = harga(x[3], x[0] === 'periksa'), rm = x[0] === 'ramuan'; return act('siap|' + x[0], x[2], '#bbf7d0', x[1], sudah('pr' + x[0]) ? 'Sudah tahun ini' : `Peluang +${x[4]}% · ${x[5]}`, rm ? `Punya ${C().herbs}` : teks(v), sudah('pr' + x[0]) || (rm ? C().herbs < D().herba : !cukup(v))) }).join(''), null, back('hub'));
  };
  V.tabung = () => {
    if (M.larang() || G().k) return V.hub(); const ab = abadi(), sisa = INTI.sisa('hmtab', D().tabung), v = hargaT(), a = M.peluang('tabung', 0), b = M.peluang('tabung', 1);
    KS.sheet(ab ? 'Kolam Teratai Kehidupan' : 'Program bayi tabung', `<p class="story">${ab ? 'Setetes darah kami berdua jatuh ke kolam, dan benih teratai menyerapnya. Kalau alam berkenan, benih itu berdenyut.' : `${esc(bid().name)} merujuk kami ke klinik kecil dengan akuarium di ruang tunggunya. "Pelan-pelan saja," katanya.`}</p><div class="wcard"><b>Pilih berapa benih yang ditanam</b><p class="sub">Dua benih menaikkan peluang, tapi kehamilan kembar lebih berisiko. Sisa ${sisa}× tahun ini.</p></div>` +
      act('tabung|1', 'bayi', '#bfdbfe', 'Satu benih', `Peluang ${a.n}% · kembar ${a.kb}%`, teks(v), !sisa || !cukup(v)) + act('tabung|2', 'teman', '#ddd6fe', 'Dua benih', `Peluang ${b.n}% · kembar ${b.kb}%`, teks(v), !sisa || !cukup(v)) + `<div class="sec">Rincian peluang</div>` + rinci(a.r) + `<p class="sub">Persiapan di menu Naikkan peluang ikut dihitung separuh.</p>`, null, back('hub'));
  };
  const hargaT = () => abadi() ? KS.biaya(KS.L()) * D().batuTabung : hrg(D().biayaTabung);
  const hamil = () => {
    const q = G().k, p = dia(), d = D(), rs = M.risiko(), si = sisi(), bl = q.usg ? q.n === 1 ? `Bayi ${q.g[0] === 'm' ? 'laki-laki' : 'perempuan'}` : `Kembar ${q.n === 3 ? 'tiga' : 'dua'}: ${q.g.map(x => x === 'm' ? 'laki-laki' : 'perempuan').join(', ')}` : 'Jumlah bayi belum diketahui';
    let h = M.gambar() + `<div class="wcard"><b>${q.ibu === 'aku' ? 'Aku' : esc(p.name)} mengandung · trimester ${q.tr} dari 3</b><p class="sub">${bl} · risiko persalinan ${rs.n}%</p>` + [['Gizi', q.gizi, '#22c55e'], ['Ketenangan', q.tenang, '#3b82f6'], ['Daya tahan bayi', q.kuat, '#ec4899'], ['Kesiapan kami', q.siap, '#d4a017']].map(x => KS.wbar(x[0], Math.round(x[1]), x[2])).join('') + '</div>';
    if (q.kel != null) h += `<div class="sec">Perlu perhatian</div>` + act('keluhan', 'heart', '#fecaca', isi(d.keluhan[q.tr - 1][q.kel][si][0]), 'Pilih sikap yang tepat');
    h += q.tr < 3 ? act('lanjut', 'hourglass', '#fde68a', `Masuk trimester ${q.tr + 1}`, q.sisa ? `Masih ada ${q.sisa} kegiatan yang belum dipakai` : 'Semua kegiatan sudah dipakai') : nav('lahir', 'bayi', '#fbcfe8', 'Bersiap melahirkan', `Pilih tempat · risiko ${rs.n}%`, null, false, true);
    h += `<div class="sec">Kegiatan trimester ini · sisa ${q.sisa}</div>` + d.kegiatan.filter(x => q.tr >= x[3] && (x[0] !== 'cuti' || S().job && !abadi()) && (x[0] !== 'qi' || C().r >= 1 || p.cul)).map(x => { const v = harga(x[4], x[0] === 'periksa'), z = q.pk[x[0] + (['empat', 'mitoni', 'kamar', 'cuti'].includes(x[0]) ? '' : q.tr)]; return act('giat|' + x[0], x[2], z ? '#e5e7eb' : '#fff', x[1], z ? 'Sudah dilakukan' : x[6], x[4] ? teks(v) : '', !!z || !q.sisa || !cukup(v)) }).join('') + nav('org', KS.av(bid()), '', bid().name, bid().kerja, bid().rel + '%') + '<p class="sub">Kalau UMUR ditekan sebelum melahirkan, bayi lahir di akhir tahun dengan persiapan seadanya.</p>'; KS.sheet('Kehamilan', h, null, () => KS.tab('relasi'));
  };
  V.lahir = () => { const q = G().k; if (!q || q.tr < 3) return V.hub(); const rs = M.risiko(); KS.sheet('Bersiap melahirkan', `<div class="wcard"><b>Risiko dasar ${rs.n}%</b>${rinci(rs.r)}<p class="sub">Komplikasi berarti bayi dirawat dulu dan ibu lebih lama pulih. Napas yang teratur di mini-game menurunkan risikonya, napas yang kacau menaikkannya sedikit.</p></div>` + D().tempat.filter(adaT).map(x => { const v = harga(x[3], 1), l = larangT(x), b = q.byr === x[0]; return act('lahir|' + x[0], x[2], '#fbcfe8', x[1], l || `Risiko jadi ${M.risiko(x).t}% · ${x[5]}`, b ? 'Sudah dibayar' : teks(v), !!l || !b && !cukup(v)) }).join(''), null, back('hub')) };
  V.org = () => { const p = bid(); KS.sheet(p.name, k.kepala(p, `${esc(p.kerja)} · ${p.age.toLocaleString('id-ID')} tahun · ${p.tr}`) + INTI.html('profil', p) + k.kenangan(p) + `<p class="story">Hubungan 60 menaikkan peluang hamil 4% dan menurunkan risiko persalinan 5%.</p>` + k.dekat(abadi() ? 'tabib' : 'bidan', p, abadi() ? 0 : hrg(3e5)), null, back('hub')) };

  /* ============================================================
     AKSI
     ============================================================ */
  const berhasil = (cara, kb) => { M.mulai(cara, kb); const q = G().k, p = dia(); KS.setLast(() => M.v('hub')); KS.fx({ hap: 10 }); if (p.ps) p.ps.hgt = Math.min(100, p.ps.hgt + 5); res('bayi', '#fbcfe8', q.ibu === 'aku' ? `Dua garis. Aku menatapnya lama, lalu memanggil ${p.name} dengan suara yang tidak kukenali. Aku hamil!` : `${p.name} meletakkan sebuah kotak kecil di tanganku. Di dalamnya ada dua garis. Kami akan punya anak!`) };
  M.a = {
    siap(id) { const x = D().siap.find(z => z[0] === id), p = pas(); if (!x || M.larang() || G().k || sudah('pr' + id) || (x[7] && C().r < 1)) return; if (id === 'ramuan') { if (C().herbs < D().herba) return; C().herbs -= D().herba } else if (!bayar(harga(x[3], id === 'periksa'), x[1])) return; tandai('pr' + id); if (id === 'libur') p.ps.hgt = Math.min(100, p.ps.hgt + 10); if (id === 'periksa') bid().rel = Math.min(100, bid().rel + 2); KS.setLast(() => M.v('prog')); res(x[2], '#bbf7d0', x[6] + ` Peluang tahun ini +${x[4]}%.`) },
    coba() { if (M.larang() || G().k || !INTI.sisa('hmcoba', D().coba)) return; const a = M.peluang('alami'), pasti = G().sk; INTI.kuota('hmcoba', D().coba); if (pasti || P(a.n)) return berhasil('alami', a.kb); const g = G(), p = pas(); g.gagal++; p.ps.hgt = Math.min(100, p.ps.hgt + 1); KS.fx({ hap: -2 }); KS.setLast(() => M.v('prog')); res(KS.av(p), '#e5e7eb', ch([`Belum kali ini. ${p.name} meletakkan kepalanya di bahuku. "Tidak apa-apa. Kita tidak sedang berlomba."`, `Hasilnya satu garis. Kami membuat teh, duduk di teras, dan tidak membahasnya sampai bulan naik.`, `Belum. Peluangnya ${a.n}%, dan kali ini meleset. Kami menyimpan nama yang sudah dipilih untuk lain waktu.`])) },
    tabung(n) { const d = D(), dua = +n === 2, v = hargaT(); if (M.larang() || G().k || !INTI.sisa('hmtab', d.tabung) || !cukup(v)) return; const a = M.peluang('tabung', dua), pasti = G().sk; if (!bayar(v, 'Program bayi tabung')) return; INTI.kuota('hmtab', d.tabung); if (pasti || P(a.n)) return berhasil('tabung', a.kb); G().gagal++; KS.fx({ hap: -5 }); KS.setLast(() => M.v('tabung')); res(abadi() ? 'lotus' : 'cross', '#e5e7eb', abadi() ? `Benih itu tenggelam pelan dan tidak berdenyut. ${bid().name} menutup kolam dengan daun. "Musim depan airnya lebih hangat."` : `Telepon dari klinik datang sore hari. Peluangnya ${a.n}%, dan kali ini belum berhasil. ${bid().name} menemani kami sampai malam.`) },
    keluhan() { const q = G().k; if (!q || q.kel == null) return; const x = D().keluhan[q.tr - 1][q.kel][sisi()]; KRJ.E.skenario([[isi(x[0]), x[1].map(isi)]], 1, f => { q.kel = null; const e = f >= 1 ? { tenang: 11, kuat: 3 } : f >= .5 ? { tenang: 4 } : { tenang: -10 }, t = beri(e), p = dia(); if (p.ps) p.ps.per = Math.min(100, Math.max(0, p.ps.per + (f >= 1 ? 4 : f < .5 ? -4 : 1))); res('heart', f >= .5 ? '#bbf7d0' : '#fecaca', (f >= 1 ? 'Malam itu kami tertidur dengan tangan masih bergandengan.' : f >= .5 ? 'Tidak sempurna, tapi cukup untuk hari ini.' : 'Rumah jadi sunyi, dan bukan sunyi yang enak.') + t) }) },
    giat(id) {
      const q = G().k, x = D().kegiatan.find(z => z[0] === id); if (!q || !x || q.tr < x[3] || !q.sisa) return; const kn = id + (['empat', 'mitoni', 'kamar', 'cuti'].includes(id) ? '' : q.tr), v = harga(x[4], id === 'periksa'); if (q.pk[kn] || (id === 'cuti' && (!S().job || abadi())) || (id === 'qi' && C().r < 1 && !dia().cul) || !bayar(v, x[1])) return; q.pk[kn] = 1; q.sisa--; const cr = isi(x[7][sisi()]), sel = (bg, t) => { KS.setLast(() => M.v('hub')); res(x[2], bg, t) };
      if (id === 'kelas') return KRJ.E.skenario(D().kelas, 2, f => sel(f >= .5 ? '#bbf7d0' : '#fde68a', (f >= .75 ? 'Pelatih menjadikan kami contoh di depan kelas.' : f >= .5 ? 'Kami salah beberapa kali, tapi pulang lebih percaya diri.' : 'Boneka latihannya jatuh dua kali. Pelatih menyuruh kami mengulang.') + beri({ siap: Math.round(x[5].siap * Math.max(.3, f)), tenang: Math.round(x[5].tenang * f) })));
      if (id === 'qi') return INTI.tepat({ judul: 'Alirkan qi sehalus napas', n: 3, lebar: 15 + Math.min(12, C().r), akhir: s => { if (!s) return sel('#fecaca', `Aliranku terlalu kasar. ${q.ibu === 'aku' ? 'Aku' : isi('{n}')} meringis dan aku langsung berhenti.` + beri({ tenang: -6 })); q.akar = Math.min(75, q.akar + s * 8); sel('#ddd6fe', `Qi-ku mengalir seperti air hangat. ${s === 3 ? 'Ada cahaya kecil yang menjawab dari dalam.' : 'Si kecil diam mendengarkan.'} Bakat akar roh +${s * 8}%.` + beri({ kuat: s * 3 })) } });
      if (id === 'periksa') { bid().rel = Math.min(100, bid().rel + 2); if (q.tr >= 2) q.usg = 1 } if (id === 'jalan') { const p = dia(); if (p.ps) p.ps.hgt = Math.min(100, p.ps.hgt + 3) } if (id === 'cuti') { const j = S().job; j.str = Math.max(0, j.str - 15); if (j.boss < 60) j.perf = Math.max(0, j.perf - 4) }
      sel('#bbf7d0', cr + (id === 'periksa' && q.tr >= 2 ? ` ${bid().name} menunjuk layar. ${q.n === 1 ? `"${q.g[0] === 'm' ? 'Laki-laki' : 'Perempuan'}, dan sehat."` : `"Coba hitung lagi. Ada ${q.n === 2 ? 'dua' : 'tiga'} di sini."`}` : '') + beri(x[5]));
    },
    lanjut() { const q = G().k, d = D().susut; if (!q || q.tr > 2) return; const abai = q.kel != null; if (abai) beri({ tenang: -8 }); const m = q.n > 1 ? d.kembar : 0; beri({ gizi: -d.gizi - m, tenang: -d.tenang - m, kuat: -d.kuat }); q.tr++; q.sisa = D().aksi; keluhan(); if (q.ibu === 'aku') S().hea = Math.max(15, S().hea - 2); KS.setLast(() => M.v('hub')); res('hourglass', '#fde68a', (q.tr === 2 ? `Mualnya mulai hilang, dan baju lama mulai tidak muat.` : `Perut ${ibuT()} sekarang datang lebih dulu ke setiap ruangan.`) + (abai ? ' Keluhan yang tidak kuhiraukan membuat suasana rumah lebih tegang.' : '')) },
    lahir(id) {
      const q = G().k, x = tempat(id); if (!q || q.tr < 3 || !x || !adaT(x) || larangT(x)) return; if (q.byr !== id) { if (!bayar(harga(x[3], 1), 'Biaya persalinan')) return; q.byr = id; KS.save() } const rs = M.risiko(x).t;
      INTI.tepat({ judul: 'Atur napas bersama', n: 4, lebar: Math.round((id === 'qi' ? 13 : 19) + q.siap / 12), kec: id === 'qi' ? 1.15 : 1, akhir: (s, n) => { if (G().k !== q) return; const akhir = Math.max(1, Math.round(rs * (1.25 - .6 * s / n))), ok = !P(akhir), kk = q.n, v = ok ? 0 : rawat(kk), p = dia(), A = M.lahir(ok); KS.save(); KS.render(); M.namai(A, (id === 'kolam' ? 'Kelopak terbesar membuka pelan, dan tangis pertama membuat seluruh kolam berpendar.' : id === 'qi' ? 'Perisai qi-ku bergetar sekali, lalu tenang. Tangis pertama memecah subuh.' : `Setelah malam yang panjang, tangis itu akhirnya terdengar. ${p.name} dan aku ikut menangis.`) + (ok ? '' : ` ${kk > 1 ? 'Mereka' : 'Dia'} lahir lebih kecil dari harapan dan dirawat dua minggu (${teks(v)}). Sekarang ${kk > 1 ? 'semuanya' : 'dia'} sudah pulang dan minum dengan lahap.`) + akarT(A), ok) } });
    },
    selapanan() { const g = G(), v = harga(D().selapanan); if (!g.sl || g.sl.ok || !bayar(v, 'Selapanan')) return; g.sl.ok = 1; const A = g.sl.id.map(orang).filter(Boolean); A.forEach(a => { if (a.ank) a.ank.hap = Math.min(100, a.ank.hap + 10); KS.mem(a, 'Selapanan dan potong rambut pertama') }); const L = [...HUB.kel(), ...HUB.tmn()]; L.forEach(p => { p.rel = Math.min(100, p.rel + 3) }); const am = abadi() ? 0 : k.bulat(L.length * 3e5 * KS.eco().price); if (am) INTI.terima(am, 'Kado selapanan', 'keluarga'); KS.fx({ hap: 5 }); KS.setLast(() => M.v('hub')); res('temple', '#fde68a', `Bubur merah putih, potongan rambut pertama, dan ${A.map(a => a.name).join(' dan ')} yang tidur sepanjang acara.${am ? ` Kado yang datang senilai ${rp(am)}.` : ''}`) },
    sapa(x) { k.sapa(x, G().org[x]) }, jamu(x) { k.jamu(x, G().org[x], hrg(3e5)) }
  };
  return M;
})();
INTI.daftar({
  id: 'hamil', dunia: 'keduanya', norm() { HML.fix() }, tahun(t) { HML.tahun(t) },
  relasi() { if (KS.S.jail) return ''; HML.fix(); const q = KS.S.hamil.k; return q ? KS.item('hml', 'hub', 'bayi', '#fbcfe8', `Kehamilan · trimester ${q.tr}`, `Risiko ${HML.risiko().n}% · sisa ${q.sisa} kegiatan`, null, false, true) : HML.pas() ? KS.item('hml', 'hub', 'bayi', '#fbcfe8', 'Rencana keluarga', HML.larang() || `Peluang punya anak ${HML.peluang('alami').n}%`) : '' },
  cari(id) { return HML.cari(id) }, bukaOrang(id) { if (!HML.cari(id)) return false; KS.open(() => HML.v('org')); return true },
  profil(p) { if (!p.kbr) return ''; const L = p.kbr.map(id => KS.S.people.find(z => z.id === id)).filter(Boolean); return L.length ? `<p class="story">Kembar dengan ${L.map(z => KS.esc(z.name)).join(' dan ')}.</p>` : '' },
  act: { hml: r => KS.open(() => HML.v(r)), hm: v => { const [a, ...x] = v.split('|'); HML.a[a] && HML.a[a](...x) } }
});
