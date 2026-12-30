/* ============================================================
   LOMPAT WAKTU
   Tombol UMUR: ketuk = 1 tahun, tekan lama atau tombol kecil di sampingnya = pilihan waktu.
   Tiap tahun tetap dihitung oleh ageUp() yang sama; yang ditunda hanya simpan dan gambar. Hitungan dicicil supaya layar tidak membeku.
   INTI.sunyi diulang tiap 10 tahun, jadi penurunan tahunan (restu, wibawa, hubungan) terjadi sekali tiap 10 tahun seperti menutup diri.
   Data di S.lompat: {keg, n} = pilihan terakhir.
   ============================================================ */
window.LMP = (function () {
  const M = { sibuk: false }, D = () => DATA.lompat, S = () => KS.S, C = () => KS.S.cv, cl = (v, a, b) => Math.max(a, Math.min(b, v)), esc = t => KS.esc(t), big = n => KS.big(n), rb = n => Math.round(n).toLocaleString('id-ID'), abadi = () => S().world === 'abadi';
  M.fix = () => { const s = S(); if (!s) return; if (!s.lompat || typeof s.lompat !== 'object') s.lompat = {}; const g = s.lompat; if (!D().kegiatan[g.keg]) g.keg = 'kult'; if (!D().pilihan.some(p => p[0] === g.n)) g.n = 10 };

  /* ---------- pilihan yang tersedia: '' = boleh, selain itu alasannya ---------- */
  M.larangKeg = k => { const s = S(), c = C(); if (k === 'dekat') return ''; if (s.jail && k !== 'kult') return 'Tidak bisa dari penjara'; if (c.r < 1) return 'Butuh menjadi kultivator'; if (k === 'abdi' && !(abadi() ? s.istana && s.istana.org : KS.sect() && s.sekte && s.sekte.org)) return abadi() ? 'Istana Langit belum terbuka' : 'Butuh bergabung dengan sekte'; return '' };
  M.larangN = n => D().pilihan.find(p => p[0] === n)[2] && !abadi() ? 'Hanya di Alam Abadi' : '';
  const kawan = p => ['Istri', 'Suami', 'Pacar', 'Tunangan', 'Ayah', 'Ibu', 'Anak', 'Kakak', 'Adik'].includes(p.type) || p.rel >= D().dekat, hidup = () => S().people.filter(p => p.alive);

  /* ============================================================
     MESIN: satu lompatan J bisa dipakai sungguhan atau untuk perkiraan (coba)
     ============================================================ */
  const batasPost = () => { const s = S(); return !abadi() || s.post == null || (s.post === 6 && JLN.selesai('k')) ? -1 : DATA.istana.restu[s.post] - 25 };
  M.baru = (n, keg, coba) => {
    const s = S(), c = C(), F = D().lantai, L = [], jaga = (o, k, f) => { if (o && typeof o[k] === 'number') L.push([o, k, Math.min(o[k], f)]) };
    hidup().forEach(p => { jaga(p, 'rel', F.rel); if (p.ps) { jaga(p.ps, 'hgt', F.mesra); jaga(p.ps, 'per', F.mesra) } }); if (s.istana) jaga(s.istana, 'restu', F.restu); if (s.sekte) { jaga(s.sekte, 'wib', F.wib); (s.sekte.mur || []).forEach(p => jaga(p, 'rel', F.rel)) } if (s.binatang) (s.binatang.list || []).forEach(b => jaga(b, 'st', F.setia)); if (s.faksi && s.faksi.rep) Object.keys(s.faksi.rep).forEach(i => jaga(s.faksi.rep, i, F.rep));
    return { n, keg, coba, i: 0, a0: s.age, L0: KS.L(), qi0: c.qi, st0: c.stones, uang0: s.money, jasa0: s.istana ? s.istana.jasa : 0, restu0: s.istana ? s.istana.restu : 0, kon0: c.contrib, herb0: c.herbs, bh0: bahan(), jl0: jelajah(), org0: hidup().map(p => [p.id, p.name, p.type, p.rel, kawan(p)]), lantai: L, siap0: KS.siapTerobos(), sisa0: !tipis(coba && coba.imm), post0: batasPost() >= 0 && s.istana.restu <= batasPost() + D().terancam, kerja: s.job ? s.job.n : null, pol: s.pol, jail0: s.jail, q0: KS.antre(), snap: null, kabar: [], akhir: '', ket: '' };
  };
  const bahan = () => { const w = S().wilayah; return w && w.bahan ? Object.values(w.bahan).reduce((a, b) => a + b, 0) : 0 }, jelajah = () => { const w = S().wilayah; return w && w.jl ? Object.values(w.jl).reduce((a, b) => a + b, 0) : 0 };
  const tipis = imm => { const s = S(); return !(s.cheat.imm && !imm) && s.life - s.age < s.life * D().sisa };

  /* ---------- hasil kegiatan setahun; patokannya jatah manual x 90% ---------- */
  const kegiatan = J => {
    const s = S(), c = C(), h = D().hasil, N = D().naik, ke = (o, k, [v, m]) => { if (o && o[k] < m) o[k] = Math.min(m, o[k] + v) };
    if (J.keg === 'abdi') {
      if (abadi()) { const g = s.istana, f = window.FKS && FKS.tk('ist') ? 2 : 0, kuat = KS.cp() >= IST.iblis(), v = []; DATA.istana.titah.forEach(t => { const x = (t[4] + f) * (t[0] === 'iblis' ? kuat ? 1 : .25 : t[0] === 'arsip' ? Math.min(1.4, s.sma / 70) : 1); v.push(x, x) }); g.jasa += Math.round(v.sort((a, b) => b - a).slice(0, 4).reduce((a, b) => a + b, 0) * h); ke(g, 'restu', N.restu) }
      else { const g = s.sekte, kuat = KS.cp() >= KS.base(KS.L()) * (1.2 + c.srank * .3); c.contrib += Math.round((kuat ? 55 : 18) * Math.max(1, c.r) * 5 * h); ke(g, 'wib', N.wib) }
    } else if (J.keg === 'kelana') {
      if (abadi()) { const W = DATA.wilayah.w.filter(WLY.buka), g = s.wilayah, n = Math.max(1, Math.round(D_jatah() * h)); for (let k = 0; k < n && W.length; k++) { const w = W.find(x => g.jl[x.id] < 100) || W[Math.floor(Math.random() * W.length)]; g.jl[w.id] = Math.min(100, g.jl[w.id] + 4); g.bahan[w.bahan]++ } }
      else { c.herbs += Math.round((8 + c.r * 3) * 3 * h); c.stones += Math.round(KS.hasil(KS.L()) * .5) }
    } else if (J.keg === 'dekat') hidup().forEach(p => { if (kawan(p) || / (mertua|tiri)$/.test(p.type)) { ke(p, 'rel', N.rel); if (p.ps) { ke(p.ps, 'hgt', N.mesra); ke(p.ps, 'per', N.mesra) } } });
  };
  const D_jatah = () => DATA.wilayah.jelajah + (window.FKS ? FKS.jelajah() : 0);
  const bobot = t => { const p = D().penting.find(x => x[0].test(t)); return p ? p[1] : 0 };
  // satu tahun; mengisi J.akhir kalau harus berhenti
  const setahun = J => {
    const s = S(), log = s.log, tanda = log[log.length - 1], hd = J.org0.map(([id]) => s.people.find(p => p.id === id)).filter(p => p && p.alive); if (J.i % D().siklus === 0) INTI.sunyi = 0;
    KS.umur({ lompat: 1, qi: J.keg === 'kult' ? D().hasil : 0 }); if (!J.snap) J.snap = s.snap; if (s.alive) kegiatan(J); J.lantai.forEach(([o, k, f]) => { if (o[k] < f) o[k] = f }); J.i++;
    // catatan tahun ini dikumpulkan, bukan ditulis satu per satu
    const x = tanda ? log.lastIndexOf(tanda) + 1 : 0; log.splice(x).forEach(l => l.t.forEach(t => { const b = bobot(t); if (b) J.kabar.push([b, l.a, t]) })); if (J.kabar.length > 80) J.kabar = pilih(J.kabar, 40);
    const stop = (k, t) => { if (!J.akhir) { J.akhir = k; J.ket = t } }; if (!s.alive) return stop('mati', 'Aku meninggal dunia.');
    const mt = hd.filter(p => !p.alive && !p.gone && kawan(p)); if (J.coba) { if (KS.siapTerobos() && !J.siap0) stop('siap', 'siap terobosan'); else if (J.sisa0 && tipis(J.coba.imm)) stop('sisa', 'sisa umur kurang dari 10%'); else if (!J.post0 && batasPost() >= 0 && s.istana.restu <= batasPost() + D().terancam) stop('jabatan', 'jabatan terancam'); return }
    if (KS.antre() > J.q0) stop('wajib', 'Ada keputusan penting yang harus kuambil.'); if (s.jail && !J.jail0) stop('jail', 'Aku masuk penjara.'); if (!s.jail && J.jail0) stop('jail', 'Aku bebas dari penjara.');
    if (mt.length) stop('duka', `${mt.map(p => `${p.type}ku, ${p.name},`).join(' dan ')} meninggal dunia.`.replace(',, ', ', ')); if (s.hea < D().sehat) stop('sehat', `Sehatku turun menjadi ${Math.round(s.hea)}, di bawah ${D().sehat}.`); if (KS.siapTerobos() && !J.siap0) stop('siap', `Qi-ku penuh di tahap 9. Aku siap menerobos ke ${KS.REALM[C().r + 1].n}.`);
    if (J.kerja && !s.job && !s.retired) stop('jabatan', `Aku kehilangan pekerjaan sebagai ${J.kerja}.`); if (J.pol != null && s.pol == null) stop('jabatan', 'Aku kehilangan jabatan politikku.'); if (!J.post0 && batasPost() >= 0 && s.istana.restu <= batasPost() + D().terancam) stop('jabatan', `Restu Kaisar tinggal ${Math.round(s.istana.restu)}. Kalau turun di bawah ${batasPost()}, jabatanku sebagai ${KS.POSTS[s.post][0]} dicabut.`);
    if (J.sisa0 && tipis()) stop('sisa', `Sisa umurku ${rb(s.life - s.age)} tahun, kurang dari 10%.`); if (!s.cheat.imm && s.life - s.age <= 2) stop('sisa', 'Umurku hampir habis.');
  };
  // peristiwa terpenting, beragam jenisnya, lalu diurutkan menurut umur
  const pilih = (L, n) => { const U = [], J = {}; L.slice().sort((a, b) => b[0] - a[0] || b[1] - a[1]).forEach(x => { if (U.length < n && (J[x[0]] = (J[x[0]] || 0) + 1) <= Math.max(2, n / 6) && !U.some(u => u[2] === x[2])) U.push(x) }); return U };

  /* ============================================================
     PERKIRAAN: memainkan lompatan di salinan data, paling lama 80 milidetik, lalu diteruskan lurus
     ============================================================ */
  let ingat = {};
  M.perkiraan = (n, keg) => {
    const s = S(), kunci = [s.name, s.age, n, keg, C().qi, C().stones, s.hea].join('|'); if (ingat[kunci]) return ingat[kunci]; const imm = !!s.cheat.imm;
    const h = KS.coba(() => { S().cheat.imm = true; const J = M.baru(n, keg, { imm: !imm }), t0 = performance.now(); if (!imm) J.sisa0 = !tipis(true); while (J.i < n && !J.akhir && performance.now() - t0 < D().coba) setahun(J); const R = M.hasil(J), k = J.i < n && !J.akhir ? n / J.i : 1; R.k = k; R.tahun = J.i; if (k > 1) ['batu', 'uang', 'jasa', 'kontri', 'herba', 'bahan'].forEach(x => R[x] = Math.round(R[x] * k)); R.akhir = J.akhir; R.ket = J.ket; return R });
    if (h.k > 1) h.akhir = h.akhir || ''; const Y = h.akhir ? h.tahun : n; h.sampai = Y; h.risiko = s.people.filter(p => p.alive && kawan(p) && !p.imm && !p.inw).map(p => { let hd = 1; for (let i = 1; i <= Math.min(Y, 200); i++) { const a = (p.cul ? p.age - 150 : p.age) + i; hd *= 1 - (a > 70 ? Math.min(1, (a - 70) * .025) : a > 50 ? .006 : .001) } return [p, 1 - hd] }).filter(x => x[1] >= .15).sort((a, b) => b[1] - a[1]);
    if (Object.keys(ingat).length > 40) ingat = {}; return ingat[kunci] = h;
  };
  M.hasil = J => { const s = S(), c = C(), L1 = KS.L(); return { L0: J.L0, L1, batu: c.stones - J.st0, uang: s.money - J.uang0, jasa: (s.istana ? s.istana.jasa : 0) - J.jasa0, restu: [J.restu0, s.istana ? s.istana.restu : 0], kontri: c.contrib - J.kon0, herba: c.herbs - J.herb0, bahan: bahan() - J.bh0, jl: jelajah() - J.jl0, qi: [J.qi0, c.qi] } };

  /* ============================================================
     MENJALANKAN
     ============================================================ */
  M.mulai = (n, keg) => {
    if (M.sibuk || !S().alive) return; M.fix(); if (n === 1) { KS.umur(); return } if (M.larangN(n) || M.larangKeg(keg) || S().hea < D().sehat) return; S().lompat = { keg, n }; KS.setLast(null);
    const J = M.baru(n, keg), t0 = performance.now(), ov = KS.card(`<h2>Waktu berlalu</h2><div class="lmb"><i></i></div><p class="lmu" aria-live="off"></p><button class="btn g" data-henti>Berhenti</button>`, null, true), bar = ov.querySelector('.lmb i'), tk = ov.querySelector('.lmu'); let henti = 0; ov.querySelector('[data-henti]').onclick = () => henti = 1; M.sibuk = true; KS.tunda(true);
    const gambar = () => { bar.style.transform = `scaleX(${J.i / n})`; tk.textContent = `Umur ${rb(S().age)} · ${rb(J.i)} dari ${rb(n)} tahun` }; gambar();
    const beres = e => { M.sibuk = false; INTI.sunyi = 0; KS.tunda(false); KS.close(ov); J.ms = Math.round(performance.now() - t0); M.akhir = J; if (e) { KS.save(); KS.render(); throw e } M.tutup(J) };
    const jalan = () => { try { const t = performance.now(); while (J.i < n && !J.akhir && !henti && performance.now() - t < D().potong) setahun(J) } catch (e) { return beres(e) } if (J.i >= n || J.akhir || henti) { if (!J.akhir) { J.akhir = henti ? 'henti' : 'selesai'; J.ket = henti ? 'Aku menghentikannya sendiri.' : '' } return beres() } gambar(); setTimeout(jalan, 0) };
    setTimeout(jalan, 30);
  };
  const kata = (a, b, f) => { const d = b - a; return (d >= 0 ? '+' : '−') + f(Math.abs(d)) }, baris = (a, b) => `<div><span>${a}</span><b>${b}</b></div>`;
  M.tutup = J => {
    const s = S(), R = M.hasil(J), top = pilih(J.kabar, 5).sort((a, b) => a[1] - b[1]); if (J.snap) s.snap = J.snap;
    const jd = `${rb(J.i)} tahun berlalu (umur ${rb(J.a0)}–${rb(s.age)}). Aku ${D().kegiatan[J.keg][5]}.`; s.log.push({ a: s.age, t: [jd + (J.ket ? ' Berhenti: ' + J.ket : '')].concat(top.map(x => `Umur ${rb(x[1])}: ${x[2]}`)), sb: 1 + top.length, lp: J.i }); if (s.log.length > 500) s.log.splice(0, s.log.length - 500); s.bioP = Math.max(0, s.log.length - 1); KS.save(); KS.render(); if (!s.alive) return;
    const org = J.org0.filter(o => o[4]).map(([id, n, ty, r]) => { const p = s.people.find(x => x.id === id); return p && [n, ty, r, p.rel, p.alive] }).filter(Boolean).sort((a, b) => (a[4] - b[4]) || Math.abs(b[3] - b[2]) - Math.abs(a[3] - a[2])).slice(0, 4), b = [];
    b.push(baris('Tahun berlalu', `${rb(J.i)}${J.i < J.n ? ` dari ${rb(J.n)}` : ''}`)); if (C().r >= 1) { b.push(baris('Ranah', R.L1 > R.L0 ? `${esc(KS.lname(R.L0))} → ${esc(KS.lname(R.L1))}` : esc(KS.lname(R.L1)))); b.push(baris('Qi', `${big(C().qi)} (${KS.persenQi()}%)`)); b.push(baris('Batu roh', kata(0, R.batu, big))) }
    if (!abadi()) b.push(baris('Uang', kata(0, R.uang, x => KS.rp(x)))); if (R.jasa) b.push(baris('Jasa istana', kata(0, R.jasa, rb))); if (abadi() && Math.round(R.restu[0]) !== Math.round(R.restu[1])) b.push(baris('Restu Kaisar', `${Math.round(R.restu[0])} → ${Math.round(R.restu[1])}`)); if (R.kontri > 0) b.push(baris('Kontribusi sekte', kata(0, R.kontri, big))); if (R.bahan) b.push(baris('Bahan', kata(0, R.bahan, rb))); if (R.jl) b.push(baris('Penjelajahan', `+${rb(R.jl)}%`)); if (R.herba > 0 && J.keg === 'kelana' && !abadi()) b.push(baris('Herba', kata(0, R.herba, big)));
    const ic = { siap: 'bolt', duka: 'heart', sehat: 'cross', sisa: 'hourglass', jabatan: 'crown', wajib: 'scroll', jail: 'bars' }[J.akhir] || 'hourglass';
    const ov = KS.card(`<div class="pic lmk">${KS.ico(ic, '#fde68a')}</div><h2>${rb(J.i)} tahun berlalu</h2>${J.ket ? `<p class="lma"><b>Kenapa berhenti?</b> ${esc(J.ket)}</p>` : ''}<div class="lmr">${b.join('')}</div>` + (org.length ? `<h3>Hubungan</h3><div class="lmr">${org.map(([n, ty, r0, r1, h]) => baris(`${esc(n)} · ${esc(ty)}`, h ? r0 === r1 ? `${Math.round(r1)}` : `${Math.round(r0)} → ${Math.round(r1)}` : 'Meninggal')).join('')}</div>` : '') + (top.length ? `<h3>Peristiwa terpenting</h3><ul class="lmp5">${top.map(x => `<li><b>Umur ${rb(x[1])}</b> ${esc(x[2])}</li>`).join('')}</ul>` : '<p class="sub">Tidak ada peristiwa besar. Tahun-tahun yang tenang.</p>') + `<div class="lmt"><button class="btn">Oke</button></div>`, null, true); ov.querySelector('.card').classList.add('lmc'); ov.querySelector('.lmt .btn').onclick = () => { KS.close(ov); KS.lanjutQ() }; KS.sfx('win');
  };

  /* ============================================================
     PILIHAN WAKTU
     ============================================================ */
  M.v = () => {
    M.fix(); const s = S(), g = s.lompat, d = D(); let n = M.larangN(g.n) ? 10 : g.n, keg = M.larangKeg(g.keg) ? Object.keys(d.kegiatan).find(k => !M.larangKeg(k)) : g.keg;
    const ov = KS.sheet('Lompat waktu', '<div class="lmi"></div>', null), w = ov.querySelector('.lmi');
    const gambar = () => {
      const sakit = s.hea < d.sehat, h = n > 1 && !sakit ? M.perkiraan(n, keg) : null, br = []; let ris = [];
      if (h) { const kira = h.k > 1 ? 'sekitar ' : ''; br.push(baris('Tahun', h.akhir ? `sekitar ${rb(h.sampai)}, lalu berhenti karena ${h.ket}` : rb(n))); if (C().r >= 1) { br.push(baris('Ranah', h.k > 1 && h.L1 > h.L0 ? 'naik tahap' : h.L1 > h.L0 ? `${esc(KS.lname(h.L0))} → ${esc(KS.lname(h.L1))}` : esc(KS.lname(h.L1)))); br.push(baris('Batu roh', kira + kata(0, h.batu, big))) } if (!abadi()) br.push(baris('Uang', kira + kata(0, h.uang, x => KS.rp(x)))); if (h.jasa) br.push(baris('Jasa istana', kira + kata(0, h.jasa, rb))); if (abadi() && Math.round(h.restu[0]) !== Math.round(h.restu[1])) br.push(baris('Restu Kaisar', `${Math.round(h.restu[0])} → ${Math.round(h.restu[1])}`)); if (h.kontri > 0) br.push(baris('Kontribusi sekte', kira + kata(0, h.kontri, big))); if (h.bahan) br.push(baris('Bahan', kira + kata(0, h.bahan, rb))); if (h.jl) br.push(baris('Penjelajahan', `${kira}+${rb(h.jl)}%`)); if (h.herba > 0 && keg === 'kelana' && !abadi()) br.push(baris('Herba', kira + kata(0, h.herba, big)));
        h.risiko.slice(0, 3).forEach(([p, x]) => ris.push(`${p.type}ku, ${p.name} (${rb(p.age)} tahun), ${x > .8 ? 'hampir pasti' : x > .5 ? 'kemungkinan besar' : 'mungkin'} meninggal.`)); if (s.hubungan && (s.hubungan.janji || []).length) ris.push('Janji yang belum ditepati dianggap ingkar.'); if (s.hea < 60) ris.push(`Sehatku ${Math.round(s.hea)}. Lompatan berhenti kalau turun di bawah ${d.sehat}.`); if (!s.cheat.imm && s.life - s.age < s.life * d.sisa) ris.push(`Sisa umurku tinggal ${rb(s.life - s.age)} tahun.`); if (batasPost() >= 0 && s.istana.restu <= batasPost() + d.terancam) ris.push(`Restu Kaisar ${Math.round(s.istana.restu)} sudah dekat batas jabatan. Rawat dulu sebelum tahun berikutnya.`); if (KS.siapTerobos()) ris.push('Aku sudah siap terobosan, jadi qi tidak bertambah lagi.'); if (!abadi() && s.age >= 18) ris.push('Biaya hidup, sewa, dan cicilan tetap berjalan.') }
      w.innerHTML = `<div class="lmn" role="group" aria-label="Lama lompatan">${d.pilihan.map(([v, t]) => { const l = M.larangN(v); return `<button data-n="${v}" aria-pressed="${n === v}" ${l ? 'disabled' : ''}>${t}${l ? `<small>${l}</small>` : ''}</button>` }).join('')}</div>` +
        (n === 1 ? '<p class="story">Sama seperti mengetuk UMUR: kejadian bisa muncul dan energimu terisi lagi.</p>' : `<div class="sec">Kegiatan</div><div class="lmg">${Object.entries(d.kegiatan).map(([k, x]) => { const l = M.larangKeg(k); return `<button data-k="${k}" aria-pressed="${keg === k}" ${l ? 'disabled' : ''}><span class="ic">${KS.ico(x[1], x[2])}</span><span><b>${x[0]}</b><small>${l || x[abadi() ? 3 : 4]}</small></span></button>` }).join('')}</div>` +
          (sakit ? `<div class="lmw"><b>Sehatku ${Math.round(s.hea)}.</b> Pulihkan sampai ${d.sehat} dulu sebelum melompat.</div>` : `<div class="sec">Perkiraan</div><div class="lmr">${br.join('')}</div>` + (ris.length ? `<div class="lmw"><b>Risiko</b>${ris.map(x => `<p>${esc(x)}</p>`).join('')}</div>` : '') + `<p class="sub">Tidak ada kejadian acak selama lompatan. Aku berhenti sendiri kalau siap terobosan, Sehat di bawah ${d.sehat}, sisa umur kurang dari 10%, orang terdekat meninggal, atau jabatan terancam.</p>`)) +
        `<div class="lmt"><button class="btn" data-go ${sakit && n > 1 ? 'disabled' : ''}>${n === 1 ? 'Jalani 1 tahun' : `Lompat ${d.pilihan.find(p => p[0] === n)[1]}`}</button></div>`;
      w.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; gambar() }); w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { keg = b.dataset.k; gambar() }); w.querySelector('[data-go]').onclick = () => { KS.close(ov); KS.setLast(null); M.mulai(n, keg) };
    }; gambar();
  };
  M.buka = () => { if (KS.S && KS.S.alive && !KS.ovs.children.length && !M.sibuk) { KS.setLast(null); M.v() } };
  // tekan lama 0,45 detik pada UMUR; ketukan biasa sesudahnya diabaikan sekali
  M.pasang = () => {
    const a = document.getElementById('ageBtn'), b = document.getElementById('lmpBtn'); let t = 0; const batal = () => { clearTimeout(t); t = 0 }; M.tahan = false;
    a.addEventListener('pointerdown', e => { if (e.button) return; M.tahan = false; batal(); t = setTimeout(() => { t = 0; if (KS.S && KS.S.alive && !KS.ovs.children.length) { M.tahan = true; if (navigator.vibrate) try { navigator.vibrate(12) } catch (x) { } M.buka() } }, 450) });['pointerup', 'pointerleave', 'pointercancel'].forEach(k => a.addEventListener(k, batal)); a.addEventListener('contextmenu', e => e.preventDefault()); b.onclick = M.buka;
  };
  return M;
})();
INTI.daftar({ id: 'lompat', dunia: 'keduanya', norm() { LMP.fix() } });
