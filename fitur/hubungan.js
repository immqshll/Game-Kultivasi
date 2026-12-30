/* ============================================================
   HUBUNGAN & KELUARGA
   Menu: Relasi > Hubungan & keluarga > Pasangan / Anak / Keluarga besar / Teman / Janji; juga dari halaman tiap orang
   Data umum di S.hub. Data per orang: p.jj (jejak tindakan), p.ps (pasangan), p.ank (anak). Data tetap: data/hubungan.js
   ============================================================ */
window.HUB = (function () {
  const H = {}, D = () => DATA.hubungan;
  const S = () => KS.S, G = () => KS.S.hub;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('hbg', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('hb', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['h:' + k], tandai = k => { S().done['h:' + k] = 1 };
  const ep = () => KS.eco().price;
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const hrg = n => n ? bulat(n * ep()) : 0;
  const teksRp = n => n ? rp(n) : 'Gratis';
  const O = id => S().people.find(p => p.id === id);
  const hidup = () => S().people.filter(p => p.alive);
  const KEL = /^(Ayah|Ibu|Kakak|Adik|Kakek|Nenek|Paman|Bibi|Sepupu)$/, PAS = /^(Pacar|Suami|Istri)$/, TMN = /^(Teman|Sahabat)$/;
  const nikah = p => p.type === 'Suami' || p.type === 'Istri';
  H.pas = () => hidup().find(p => PAS.test(p.type));
  H.anak = () => hidup().filter(p => p.type === 'Anak');
  H.kel = () => hidup().filter(p => KEL.test(p.type));
  H.tmn = () => hidup().filter(p => TMN.test(p.type));

  /* ---------- data & migrasi ---------- */
  H.fix = () => {
    const st = S(); if (!st) return; if (!st.hub) st.hub = {}; const g = st.hub;
    if (!g.janji) g.janji = []; if (!g.kirim) g.kirim = {}; if (g.tugas == null) g.tugas = 1; if (g.biaya == null) g.biaya = 1; if (!g.hist) g.hist = [];
    st.people.forEach(p => {
      if (!p.jj) p.jj = { b: 0, x: 0 };
      if (PAS.test(p.type) && !p.ps) p.ps = nikah(p) ? { per: 65, hgt: 60, visi: 60, restu: 60, tahap: 3, kon: null, tmp: {} } : { per: 40, hgt: 50, visi: 30, restu: 0, tahap: 0, kon: null, tmp: {} };
      if (nikah(p) && p.ps) p.ps.tahap = 3; if (p.ps) { INTI.npcIsi(p); if (p.ps.lama == null) p.ps.lama = p.kenal != null ? Math.min(10, Math.max(0, st.age - p.kenal)) : 0 }
      if (p.type === 'Anak' && !p.ank) { const r = INTI.acak(p.id + 'ank'), M = Object.keys(D().minat); p.ank = { cer: Math.round(35 + r() * 25), man: Math.round(15 + Math.min(18, p.age) * 1.5 + r() * 15), hap: 65, mnt: M[Math.floor(r() * M.length)], tahu: 0, les: null, l18: p.age > 18 ? 1 : 0 } }
    });
    g.janji = g.janji.filter(j => { const p = O(j.id); return p && p.alive });
  };
  // jejak: setiap tindakan baik atau buruk diingat dan memengaruhi hubungan tiap tahun
  H.jejak = (p, n) => { if (!p.jj) p.jj = { b: 0, x: 0 }; if (n > 0) p.jj.b += n; else p.jj.x -= n };
  H.kesan = p => { const n = p.jj ? p.jj.b - p.jj.x * 1.5 : 0; return D().kesan.find(x => n >= x[0])[1] };
  H.nilaiKesan = p => p.jj ? p.jj.b - p.jj.x * 1.5 : 0;
  H.rukun = () => { const L = [...H.kel(), ...H.anak(), ...(H.pas() && nikah(H.pas()) ? [H.pas()] : [])]; return L.length ? Math.round(L.reduce((a, p) => a + p.rel, 0) / L.length) : 0 };

  /* ---------- pasangan ---------- */
  H.siap = p => Math.round(p.rel * .35 + p.ps.per * .3 + p.ps.visi * .2 + p.ps.restu * .15);
  H.cocokKencan = (p, k) => { INTI.npcIsi(p); const n = p.ps.tmp[k[0]] || 0; return 5 + (k[3].includes(p.tr) ? 5 : 0) + (k[4].includes(p.hobi) ? 6 : 0) - Math.min(6, n * 2) };
  const dewasa = p => S().age >= 19 && p.age >= 19;

  /* ---------- akhir tahun ---------- */
  H.tahun = t => {
    H.fix(); const st = S(), g = G(), abadi = st.world === 'abadi', sekali = INTI.sunyi <= 1;
    // janji yang tidak ditepati
    g.janji.forEach(j => { const p = O(j.id); p.rel = cl(p.rel - 10); H.jejak(p, -3); KS.mem(p, 'Aku ingkar janji: ' + D().janji.find(x => x[0] === j.k)[1].toLowerCase()); t.push(`Aku ingkar janji pada ${p.name}. Dia kecewa.`) }); g.janji = [];
    // orang yang mengingat kebaikanku tidak mudah menjauh, dan sebaliknya
    hidup().forEach(p => { const n = H.nilaiKesan(p); if (n >= 8) p.rel = cl(p.rel + 3); else if (n >= 3) p.rel = cl(p.rel + 2); else if (n < -7) p.rel = cl(p.rel - 3); if (p.jj.x > 0) p.jj.x = Math.max(0, p.jj.x - .5) });
    const p = H.pas();
    if (p) {
      const q = p.ps, tg = D().tugas[g.tugas]; q.lama = (q.lama || 0) + 1; if (sekali) q.hgt = cl(q.hgt - 7 + (nikah(p) ? tg[2] : 0)); if (!sekali) { /* dalam pengasingan hubungan tidak terus merosot */ } else if (q.kon != null) { q.per = cl(q.per - 8); p.rel = cl(p.rel - 4); t.push(`Masalahku dengan ${p.name} belum juga dibicarakan.`) }
      else if (q.hgt < 35 || q.per < 35) { q.kon = q.hgt < 35 ? (nikah(p) && g.tugas === 2 ? 3 : 0) : 2; t.push(`${p.name} terlihat memendam sesuatu. Mungkin kami perlu bicara.`) }
      if (nikah(p)) {
        KS.fx({ hap: Math.round((q.hgt - 45) / 12) + tg[1] }); q.th = (q.th || 0) + 1;
        if (p.job && !abadi && p.age < 65) { const n = hrg(18e6); INTI.terima(n, 'Penghasilan ' + p.name, 'keluarga') }
        if (q.th % 10 === 0) t.push(`Pernikahanku dengan ${p.name} sudah ${q.th} tahun.`);
        if (!INTI.sunyi && p.rel < 15 && q.hgt < 25 && q.per < 25) { p.alive = false; p.gone = 1; const n = abadi ? 0 : Math.round(Math.max(0, st.money) * .3); st.money -= n; INTI.catat(-n, 'Perceraian', 'keluarga'); KS.fx({ hap: -18 }); t.push(`${p.name} menggugat cerai setelah lama merasa diabaikan. ${n ? `Aku kehilangan ${rp(n)}.` : ''}`) }
      }
    }
    // anak
    H.anak().forEach(a => {
      const k = a.ank;
      if (a.age < 18 && !a.inw) {
        const b = D().biaya[g.biaya]; if (!abadi) { const n = hrg(b[1]); st.money -= n; INTI.catat(-n, 'Kebutuhan ' + a.name, 'keluarga'); ubah(a, b[2]) }
        ubah(a, k.asuh ? { cer: 1, man: 2, hap: a.rel >= 60 ? 1 : -3 } : sekali ? { cer: -1, man: 1, hap: -7, rel: -2 } : { man: 1, hap: -1 }); k.asuh = 0; if (k.les) { ubah(a, { cer: k.les === k.mnt ? 7 : 3, hap: k.les === k.mnt ? 3 : -3 }); k.les = null }
        if (k.hap < 30) { a.rel = cl(a.rel - 5); t.push(`${a.name} jadi pendiam akhir-akhir ini. Dia butuh perhatianku.`) }
      } else if (a.age >= 18 && !k.l18) {
        k.l18 = 1; if (k.cer >= 55) { a.kul = 4; a.job = 'Mahasiswa'; t.push(`${a.name} diterima kuliah! Nilainya bagus dan dia siap merantau.`) } else kerjaAnak(a, t);
      } else if (a.kul) { a.kul--; if (a.kul <= 0) { delete a.kul; k.s1 = 1; kerjaAnak(a, t) } }
      if (!abadi && a.age >= 25 && a.job && !a.kul && st.age >= 55 && a.rel >= 60) { const n = hrg([4e6, 9e6, 24e6][k.tk || 0]); INTI.terima(n, 'Kiriman dari ' + a.name, 'keluarga'); t.push(`${a.name} mengirimiku ${rp(n)}.`) }
    });
    // kiriman rutin ke orang tua
    if (!abadi) Object.keys(g.kirim).forEach(id => { const o = O(id), k = D().kirim[g.kirim[id]]; if (!o || !o.alive || !k || !k[1]) { delete g.kirim[id]; return } const n = hrg(k[1]); if (st.money >= n) { st.money -= n; INTI.catat(-n, 'Kiriman untuk ' + o.name, 'keluarga'); o.rel = cl(o.rel + k[2]); H.jejak(o, 1) } else { delete g.kirim[id]; t.push(`Kiriman untuk ${o.name} berhenti karena uangku kurang.`) } });
    const rk = H.rukun(); if (rk >= 70) KS.fx({ hap: 2 }); else if (rk && rk < 35) KS.fx({ hap: -2 });
    g.hist.push({ a: st.age, r: rk }); if (g.hist.length > 20) g.hist.shift(); H.fix();
  };
  const ubah = (a, e) => { const k = a.ank; ['cer', 'man', 'hap'].forEach(x => { if (e[x]) k[x] = cl(k[x] + (e[x] > 0 ? e[x] * (1 - k[x] / 135) : e[x])) }); if (e.rel) a.rel = cl(a.rel + e.rel) };
  H.mutu = a => Math.round(a.ank.cer * .5 + a.ank.man * .3 + a.ank.hap * .2 + (a.ank.biayai ? 8 : 0) + (a.ank.s1 ? 5 : 0));
  const kerjaAnak = (a, t) => { const n = H.mutu(a), k = a.ank; k.tk = n >= 78 ? 2 : n >= 55 ? 1 : 0; if (!k.s1) k.tk = Math.min(1, k.tk); a.job = D().minat[k.mnt][2][k.tk]; k.tahu = 1; KS.fx({ hap: 3 + k.tk * 2 }); t.push(`${a.name} ${k.s1 ? 'lulus kuliah dan ' : ''}mulai bekerja sebagai ${a.job.toLowerCase()}.${k.tk === 2 ? ' Aku bangga sekali.' : ''}`) };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  H.v = r => { H.fix(); const s = String(r), n = s.indexOf(':'); (V[n < 0 ? s : s.slice(0, n)] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
  const back = r => () => KS.open(() => H.v(r));
  const kepala = (p, s) => { const md = KS.relMood(p.rel); return `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${s}</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` };
  V.hub = () => {
    const g = G(), p = H.pas(), A = H.anak(), rk = H.rukun(), ultah = hidup().filter(x => H.nilaiKesan(x) >= 8).length;
    let h = `<div class="wcard">` + KS.wbar('Kerukunan keluarga', rk, rk >= 70 ? '#22c55e' : rk >= 40 ? '#d4a017' : '#ef4444') + INTI.baris('Orang yang sangat menghargaiku', ultah) + INTI.baris('Janji yang harus ditepati', g.janji.length) + `</div>`;
    h += nav(p ? 'pas' : 'cari', 'heart', '#fbcfe8', p ? `Pasangan: ${p.name}` : 'Pasangan', p ? `${D().tahap[p.ps.tahap]}${p.ps.kon != null ? ' · ada masalah yang perlu dibicarakan' : ''}` : S().age < 16 ? 'Nanti kalau sudah lebih besar' : 'Belum punya pasangan', null, !p && S().age < 16, !!p && p.ps.kon != null) + nav('ank', 'orang', '#fde68a', 'Anak', A.length ? A.map(a => a.name).join(', ') : 'Belum punya anak') + nav('kel', 'house', '#fed7aa', 'Keluarga besar', `${H.kel().length} orang · acara, kiriman, kesehatan`) + nav('tmn', 'cat', '#bfdbfe', 'Teman', `${H.tmn().length} orang · nongkrong, saling bantu`) + nav('jj', 'scroll', '#ddd6fe', 'Janji', g.janji.length ? 'Tepati sebelum tahun berganti' : 'Buat janji dan tepati', null, false, g.janji.length > 0);
    if (g.hist.length > 1) h += `<div class="sec">Kerukunan dari tahun ke tahun</div><p class="story">${g.hist.slice(-8).map(x => `Umur ${x.a}: ${x.r}`).join(' · ')}</p>`;
    KS.sheet('Hubungan & keluarga', h, null, () => KS.tab('relasi'));
  };

  V.cari = () => {
    const T = H.tmn().filter(p => p.rel >= 60);
    KS.sheet('Mencari pasangan', `<p class="sub">Kenalan lewat aplikasi atau kencan buta tersedia di tab Relasi. Teman dekat juga bisa mengenalkanku pada seseorang yang sifatnya cocok.</p>` + (S().age < 18 ? '<p class="story">Perkenalan lewat teman bisa mulai umur 18.</p>' : T.length ? T.map(p => act('comblang|' + p.id, KS.av(p), '', `Minta dikenalkan oleh ${p.name}`, sudah('comblang') ? 'Sudah tahun ini' : 'Hasil mengikuti kedekatan dan rupawan', null, sudah('comblang') || !!H.pas())).join('') : '<p class="story">Butuh teman dengan hubungan 60.</p>'), null, back('hub'));
  };
  V.pas = () => {
    const p = H.pas(); if (!p) return V.cari(); const q = p.ps, g = G(), sisa = INTI.sisa('kencan', 3), sp = nikah(p), sk = H.siap(p);
    let h = kepala(p, `${D().tahap[q.tahap]}${q.th ? ' ' + q.th + ' tahun' : ''} · ${p.age} tahun · ${p.tr}`) + KS.wbar('Kemesraan', Math.round(q.hgt), '#ec4899') + KS.wbar('Saling percaya', Math.round(q.per), '#3b82f6') + KS.wbar('Kesamaan rencana', Math.round(q.visi), '#a855f7') + (sp ? '' : KS.wbar('Restu keluarga', Math.round(q.restu), '#d4a017'));
    if (q.kon != null) h += `<div class="sec">Perlu dibicarakan</div><p class="story">${D().konflik[q.kon][0]}</p>` + act('damai', 'heart', '#fecaca', 'Bicarakan baik-baik', 'Pilih sikap yang tepat');
    h += `<div class="sec">Berdua</div>` + nav('ken', 'heart', '#fbcfe8', 'Kencan', `Sisa ${sisa}× tahun ini`) + act('ngobrol|percaya', 'phone', '#bfdbfe', 'Bicara dari hati ke hati', 'Saling percaya naik sesuai jawaban', null, sudah('percaya')) + act('ngobrol|visi', 'scroll', '#ddd6fe', 'Bicara masa depan', 'Kesamaan rencana naik sesuai jawaban', null, sudah('visi'));
    if (!sp) h += act('kenalkan', 'house', '#fed7aa', 'Kenalkan ke keluarga', sudah('kenalkan') ? 'Sudah tahun ini' : 'Restu mengikuti kerukunan keluarga dan karakternya', null, sudah('kenalkan'));
    h += `<div class="sec">Jenjang hubungan</div>`;
    if (q.tahap === 0) h += act('serius', 'ring', '#fde68a', 'Ajak menjalin hubungan serius', S().age < 18 || p.age < 18 ? 'Mulai umur 18' : `Butuh pacaran 1 tahun, hubungan 60, dan percaya 50`, null, q.lama < 1 || S().age < 18 || p.age < 18 || p.rel < 60 || q.per < 50);
    if (q.tahap === 1) h += nav('lamar', 'ring', '#fde68a', 'Lamar', !dewasa(p) ? 'Mulai umur 19' : q.lama < 2 ? 'Butuh 2 tahun bersama' : `Kesiapannya ${sk}/100`, null, !dewasa(p) || q.lama < 2);
    if (q.tahap === 2) h += nav('nikah', 'crown', '#fde68a', 'Rencanakan pernikahan', 'Pilih acara dan undang orang terdekat', null, !dewasa(p), true);
    if (sp) h += nav('rt', 'house', '#fed7aa', 'Rumah tangga', `Tugas rumah: ${D().tugas[g.tugas][0].toLowerCase()}`) + act('konsul', 'cross', '#bbf7d0', 'Konseling pasangan', 'Kemesraan & percaya +12, masalah selesai', rp(hrg(3e6)), sudah('konsul') || S().money < hrg(3e6));
    h += `<div class="sec">Lainnya</div>` + KS.item('pp', p.id, 'cat', '#fff', 'Halaman lengkapnya', 'Hadiah, ngobrol, dan aksi lain');
    KS.sheet('Pasangan', h, null, back('hub'));
  };
  V.ken = () => {
    const p = H.pas(); if (!p) return V.cari(); const sisa = INTI.sisa('kencan', 3);
    KS.sheet('Kencan', `<p class="sub">Pilih tempat yang cocok dengan sifat (${p.tr}) dan hobinya (${esc(p.hobi || '-')}). Tempat yang terlalu sering didatangi jadi membosankan. Sisa ${sisa}×.</p>` + D().kencan.map(k => { const n = p.ps.tmp[k[0]] || 0; return act('kencan|' + k[0], k[5], '#fbcfe8', k[1], `${n ? `Sudah ${n}× ke sini` : 'Belum pernah ke sini'}`, rp(hrg(k[2])), !sisa || S().money < hrg(k[2])) }).join(''), null, back('pas'));
  };
  V.lamar = () => {
    const p = H.pas(); if (!p || p.ps.tahap !== 1) return V.pas(); const s = H.siap(p), q = p.ps, b = (n, v, m) => INTI.baris(n, `${Math.round(v)} × ${m}%`);
    KS.sheet('Lamar', `<div class="wcard"><b>Kesiapan ${esc(p.name)}: ${s}/100</b><p class="sub">Dia menerima kalau kesiapan ditambah suasana lamaran mencapai 65.</p>` + b('Hubungan', p.rel, 35) + b('Saling percaya', q.per, 30) + b('Kesamaan rencana', q.visi, 20) + b('Restu keluarga', q.restu, 15) + `</div>` + D().lamaran.map(l => act('lamar|' + l[0], 'ring', '#fde68a', l[1], `Suasana +${l[3]}`, rp(hrg(l[2])), sudah('lamar') || S().money < hrg(l[2]))).join(''), null, back('pas'));
  };
  V.nikah = () => {
    const p = H.pas(); if (!p || p.ps.tahap !== 2) return V.pas(); const tm = hidup().filter(x => x !== p && x.rel >= 40).length;
    KS.sheet('Rencana pernikahan', `<p class="sub">${tm} orang yang dekat denganku akan diundang. Tamu membawa amplop, dan semua yang datang makin akrab.</p>` + D().nikah.map(n => act('nikah|' + n[0], 'crown', '#fde68a', n[1], `Bahagia +${n[3]} · sekitar ${n[4]} tamu`, rp(hrg(n[2])), S().money < hrg(n[2]))).join('') + act('batal', 'skull', '#e5e7eb', 'Tunda dulu', 'Kembali ke hubungan serius · percaya −10'), null, back('pas'));
  };
  V.rt = () => {
    const p = H.pas(); if (!p || !nikah(p)) return V.pas(); const g = G(), n = H.anak().length, b = hrg(15e6), tua = S().age > 50 && S().cv.r < 2;
    KS.sheet('Rumah tangga', INTI.baris('Pekerjaan ' + esc(p.name), esc(p.job || 'Mengurus rumah')) + INTI.baris('Bantuan penghasilan', p.job ? rp(hrg(18e6)) + '/th' : '-') + `<div class="sec">Pembagian tugas rumah</div>` + D().tugas.map((x, i) => act('tugas|' + i, 'house', g.tugas === i ? '#fde68a' : '#fff', x[0] + (g.tugas === i ? ' (sekarang)' : ''), `Kemesraan ${x[2] >= 0 ? '+' : '−'}${Math.abs(x[2])}/th · bahagiaku ${x[1] >= 0 ? '+' : '−'}${Math.abs(x[1])}/th`, null, g.tugas === i)).join('') + `<div class="sec">Menambah keluarga</div>` + act('anak', 'heart', '#bbf7d0', 'Punya anak', S().age < 20 || p.age < 20 ? 'Mulai umur 20' : tua ? 'Sudah terlalu tua' : p.ps.visi < 40 ? 'Butuh kesamaan rencana 40. Bicarakan masa depan dulu' : `Sekarang ${n} anak · biaya persalinan`, rp(b), S().age < 20 || p.age < 20 || tua || p.ps.visi < 40 || sudah('anak') || S().money < b || n >= 10), null, back('pas'));
  };

  V.ank = () => {
    const g = G(), A = H.anak(), kc = A.filter(a => a.age < 18);
    KS.sheet('Anak', (A.length ? A.map(a => nav('an:' + a.id, KS.av(a), '', a.name, `${a.age} tahun${a.job ? ' · ' + a.job : ''} · cerdas ${Math.round(a.ank.cer)} · mandiri ${Math.round(a.ank.man)}`, a.age < 18 ? `sisa ${INTI.sisa('as' + a.id, 4)}×` : a.rel + '%')).join('') : '<p class="story">Belum punya anak. Bisa lewat menu Rumah tangga setelah menikah, atau adopsi di tab Relasi.</p>') + (kc.length ? `<div class="sec">Anggaran tiap anak per tahun</div>` + D().biaya.map((b, i) => act('biaya|' + i, 'money', g.biaya === i ? '#fde68a' : '#fff', b[0] + (g.biaya === i ? ' (sekarang)' : ''), efT(b[2]), rp(hrg(b[1])), g.biaya === i)).join('') : ''), null, back('hub'));
  };
  const NE = { cer: 'cerdas', man: 'mandiri', hap: 'bahagia', rel: 'hubungan' }, efT = e => Object.entries(e).map(([k, v]) => `${NE[k]} ${v > 0 ? '+' : '−'}${Math.abs(v)}`).join(' · ');
  V.an = id => {
    const a = O(id); if (!a || !a.ank) return V.ank(); const k = a.ank, kecil = a.age < 18, sisa = INTI.sisa('as' + id, 4), m = D().minat[k.mnt];
    let h = kepala(a, `${a.age} tahun · ${a.tr}${a.job ? ' · ' + esc(a.job) : ''}`) + KS.wbar('Kecerdasan', Math.round(k.cer), '#3b82f6') + KS.wbar('Kemandirian', Math.round(k.man), '#22c55e') + KS.wbar('Kebahagiaan', Math.round(k.hap), '#f59e0b') + INTI.baris('Minat', k.tahu || a.age >= 13 ? m[0] : 'Belum terlihat');
    if (kecil) {
      h += `<p class="story">Butuh perhatian minimal sekali setahun. Kecerdasan 55 di umur 18 membuka jalan kuliah. Kariernya nanti ditentukan kecerdasan, kemandirian, kebahagiaan, dan minatnya.</p><div class="sec">Waktu bersama (sisa ${sisa}×)</div>` + D().asuh.filter(x => a.age >= x[2] && a.age <= x[3]).map(x => act(`asuh|${id}|${x[0]}`, x[6], '#bbf7d0', x[1], x[0] === 'pr' ? 'Jawab 3 soal hitungan bersamanya' : x[0] === 'bicara' ? 'Hasil mengikuti caraku menanggapi' : efT(x[5]), teksRp(hrg(x[4])), !sisa || S().money < hrg(x[4]))).join('');
      if (a.age >= 5) h += `<div class="sec">Les tahun ini</div>` + (k.les ? `<p class="story">Sedang ikut les ${D().minat[k.les][0].toLowerCase()}. Hasilnya terlihat akhir tahun.</p>` : Object.entries(D().minat).map(([x, z]) => act(`les|${id}|${x}`, z[1], '#ddd6fe', 'Les ' + z[0].toLowerCase(), (k.tahu || a.age >= 13) && x === k.mnt ? 'Ini minatnya!' : 'Kalau cocok dengan minatnya, hasilnya jauh lebih baik', rp(hrg(6e6)), S().money < hrg(6e6))).join('')) + (!k.tahu && a.age < 13 ? act('minat|' + id, 'mata', '#fde68a', 'Amati apa yang dia suka', a.rel >= 60 ? 'Cari tahu minatnya' : 'Butuh hubungan 60', null, a.rel < 60) : '');
    } else {
      if (a.kul) h += INTI.baris('Kuliah', `${a.kul} tahun lagi`) + act('kuliah|' + id, 'book', '#bfdbfe', 'Biayai kuliahnya', k.biayai ? 'Sudah dibiayai penuh' : 'Kariernya kelak lebih baik · hubungan +8', rp(hrg(8e7)), !!k.biayai || S().money < hrg(8e7));
      h += `<div class="sec">Setelah dewasa</div>` + act('jenguk|' + id, 'car', '#fde68a', a.kids ? 'Jenguk cucu' : 'Berkunjung ke rumahnya', a.kids ? `${a.kids} cucu menunggu · bahagia +7` : 'Bahagia +4 · hubungan +5', rp(hrg(5e5)), sudah('jg' + id) || S().money < hrg(5e5)) + act('modal|' + id, 'money', '#bbf7d0', 'Beri modal hidup', 'Hubungan +8 · kariernya bisa naik kalau dia mandiri (60)', rp(hrg(5e7)), !!k.modal || !!a.kul || S().money < hrg(5e7));
    }
    h += `<div class="sec">Lainnya</div>` + KS.item('pp', id, 'cat', '#fff', 'Halaman lengkapnya', 'Kenangan, hadiah, dan aksi lain');
    KS.sheet(a.name, h, null, back('ank'));
  };

  V.kel = () => {
    const L = H.kel(), kecil = S().age < 17;
    KS.sheet('Keluarga besar', INTI.baris('Kerukunan', H.rukun() + '/100') + `<p class="sub">Kerukunan 70 ke atas menambah bahagia tiap tahun.</p>` + L.map(p => nav('kl:' + p.id, KS.av(p), '', p.name, `${p.type} · ${p.age} tahun${G().kirim[p.id] ? ' · dikirimi uang' : ''}`, p.rel + '%')).join('') + `<div class="sec">Acara keluarga (1× setahun)</div>` + (!L.length ? '<p class="story">Tidak ada keluarga besar yang tersisa.</p>' : kecil ? act('bantuk', 'house', '#bbf7d0', 'Bantu menyiapkan acara', 'Semua keluarga +3', 'Gratis', sudah('acara') || S().age < 5) : D().acara.map(x => act('acara|' + x[0], x[4], '#fed7aa', x[1], `Semua keluarga, pasangan & anak +${x[3]}`, rp(hrg(x[2])), sudah('acara') || S().money < hrg(x[2]))).join('')), null, back('hub'));
  };
  V.kl = id => {
    const p = O(id); if (!p || !p.alive) return V.kel(); const g = G(), tua = p.age >= 55, dws = S().age >= 18;
    let h = kepala(p, `${p.type} · ${p.age} tahun · ${p.tr}`) + `<p class="story">Di matanya aku ${H.kesan(p)}.</p><div class="sec">Perhatian</div>` + act('jengukk|' + id, 'car', '#fde68a', 'Datang berkunjung', 'Hubungan +5', null, sudah('jk' + id)) + act('cerita|' + id, 'book', '#ddd6fe', 'Dengarkan cerita masa mudanya', p.age >= S().age + 15 ? 'Cerdas +1 · hubungan +4' : 'Hubungan +4', null, sudah('ct' + id));
    if (tua) h += act('periksa|' + id, 'cross', '#bbf7d0', 'Antar cek kesehatan', 'Risiko meninggal tahun ini turun 40% · hubungan +4', rp(hrg(15e5)), p.cek === S().age || !dws || S().money < hrg(15e5));
    if (dws) h += `<div class="sec">Kiriman rutin</div>` + D().kirim.map((k, i) => act(`kirim|${id}|${i}`, 'money', (g.kirim[id] || 0) === i ? '#fde68a' : '#fff', k[1] ? rp(hrg(k[1])) + ' per tahun' : k[0], k[2] ? `Hubungan +${k[2]} tiap tahun` : '', null, (g.kirim[id] || 0) === i)).join('');
    h += `<div class="sec">Lainnya</div>` + nav('bj:' + id, 'scroll', '#ddd6fe', 'Buat janji', '') + KS.item('pp', id, 'cat', '#fff', 'Halaman lengkapnya', 'Kenangan, hadiah, dan aksi lain');
    KS.sheet(p.name, h, null, back('kel'));
  };
  V.tmn = () => {
    const L = H.tmn();
    KS.sheet('Teman', L.map(p => nav('tm:' + p.id, KS.av(p), '', p.name, `${p.type} · ${p.tr}${p.job ? ' · ' + p.job : ''}`, p.rel + '%')).join('') + `<div class="sec">Kumpul ramai-ramai (1× setahun)</div>` + (L.length < 2 ? '<p class="story">Butuh minimal 2 teman.</p>' : D().nongkrong.map(x => act('nongkrong|' + x[0], 'music', '#bfdbfe', x[1], `Semua teman +${x[3]}`, rp(hrg(x[2])), sudah('nongkrong') || S().age < 8 || S().money < hrg(x[2]))).join('')), null, back('hub'));
  };
  V.tm = id => {
    const p = O(id); if (!p || !p.alive) return V.tmn(); const j = p.jj.t || 0;
    let h = kepala(p, `${p.type} · ${p.age} tahun · ${p.tr}`) + `<p class="story">Di matanya aku ${H.kesan(p)}.</p>` + INTI.baris('Kebaikan yang belum dibalas', j > 0 ? `dia berutang ${j}` : j < 0 ? `aku berutang ${-j}` : 'impas') + `<div class="sec">Saling bantu</div>` + act('bantu|' + id, 'fist', '#bbf7d0', 'Bantu urusannya', 'Dia berutang satu kebaikan · sehat −1', null, sudah('bt' + id)) + act('minta|' + id, 'heart', '#fde68a', 'Minta ditemani saat sulit', 'Bahagia +6 · memakai satu kebaikan', null, sudah('mt' + id) || p.rel < 45) + act('pinjam|' + id, 'money', '#bbf7d0', 'Minta bantuan uang', S().age < 18 ? 'Mulai umur 18' : j < 1 ? 'Dia harus berutang kebaikan dulu' : 'Dia memberi semampunya · memakai satu kebaikan', rp(hrg(p.job ? 5e6 : 1e6)), S().age < 18 || sudah('pj' + id) || j < 1 || p.rel < 60);
    if (p.type === 'Teman') h += act('sahabat|' + id, 'jabat', '#fbcfe8', 'Jadikan sahabat', 'Butuh hubungan 80 dan pernah membantunya', null, p.rel < 80 || p.jj.b < 3);
    h += `<div class="sec">Lainnya</div>` + nav('bj:' + id, 'scroll', '#ddd6fe', 'Buat janji', '') + KS.item('pp', id, 'cat', '#fff', 'Halaman lengkapnya', 'Kenangan, hadiah, dan aksi lain');
    KS.sheet(p.name, h, null, back('tmn'));
  };
  const Jn = k => D().janji.find(x => x[0] === k);
  V.jj = () => { const L = G().janji, orang = hidup().filter(p => p.age >= 5).sort((a, b) => b.rel - a.rel).slice(0, 8); KS.sheet('Janji', `<p class="sub">Janji yang ditepati membuat orang mengingatku sebagai orang yang bisa diandalkan. Yang diingkari diingat lebih lama.</p>` + (L.length ? L.map((j, i) => { const p = O(j.id), x = Jn(j.k); return act('tepati|' + i, KS.av(p), '', `${x[1]} · ${p.name}`, 'Tepati sekarang', teksRp(hrg(x[2])), S().money < hrg(x[2])) }).join('') : '<p class="story">Tidak ada janji yang menunggu.</p>') + `<div class="sec">Buat janji dengan</div>` + orang.map(p => nav('bj:' + p.id, KS.av(p), '', p.name, p.type, p.rel + '%')).join(''), null, back('hub')) };
  V.bj = id => { const p = O(id); if (!p || !p.alive) return V.jj(); const ada = G().janji.some(j => j.id === id), pn = G().janji.length >= 3; KS.sheet('Janji dengan ' + p.name, `<p class="sub">Hubungan +2 saat berjanji, +8 saat ditepati, −10 kalau ingkar. Maksimal 3 janji sekaligus.</p>` + (ada ? '<p class="story">Masih ada janji yang belum kutepati padanya.</p>' : '') + D().janji.map(x => act(`janji|${id}|${x[0]}`, 'scroll', '#ddd6fe', x[1], 'Harus ditepati tahun ini', teksRp(hrg(x[2])), ada || pn || sudah('jan' + id))).join(''), null, back('jj')) };

  /* ============================================================
     AKSI
     ============================================================ */
  const obrol = (set, n, cb) => KRJ.E.skenario(set, n, cb);
  H.a = {
    comblang(id) {
      const p = O(id), st = S(); if (!p || H.pas() || st.age < 18 || p.rel < 60 || sudah('comblang')) return; tandai('comblang'); const n = p.rel * .5 + st.loo * .3 + st.hap * .2; if (n < 50) return res(KS.av(p), '#e5e7eb', `${p.name} mengenalkanku pada temannya, tapi obrolannya seret. Mungkin aku perlu lebih bahagia dan percaya diri dulu.`);
      const x = KS.person('Pacar', st.g === 'm' ? 'f' : 'm', Math.max(18, st.age + R(-3, 3)), { rel: 58 }); x.job = ch(['Guru', 'Perawat', 'Programmer', 'Pedagang', 'Desainer', 'Penulis']); INTI.npcIsi(x); st.people.push(x); H.fix(); x.ps.per = 50; p.rel = cl(p.rel + 3); KS.mem(x, `Dikenalkan oleh ${p.name}`); KS.fx({ hap: 10 }); res(KS.av(x), '#fbcfe8', `${p.name} mengenalkanku pada ${x.name}, ${x.job.toLowerCase()} yang hobinya ${x.hobi.toLowerCase()}. Kami langsung nyambung dan mulai berpacaran.`);
    },
    kencan(k) {
      const p = H.pas(), x = D().kencan.find(z => z[0] === k); if (!p || !INTI.sisa('kencan', 3) || !INTI.bayar(hrg(x[2]), 'Kencan: ' + x[1], 'keluarga')) return; INTI.kuota('kencan', 3); const n = H.cocokKencan(p, x), q = p.ps; q.tmp[k] = (q.tmp[k] || 0) + 1; q.hgt = cl(q.hgt + n); p.rel = cl(p.rel + Math.round(n / 2)); KS.fx({ hap: n >= 9 ? 5 : 2 }); if (n >= 10) { H.jejak(p, 1); KS.mem(p, 'Kencan berkesan: ' + x[1].toLowerCase()) }
      res(x[5], '#fbcfe8', x[6] + (n >= 10 ? ` ${p.name} bilang ini kencan terbaik.` : n >= 7 ? ` ${p.name} menikmatinya.` : ` ${p.name} tersenyum sopan. Sepertinya ini bukan tempat favoritnya.`) + ` Kemesraan +${n}.`);
    },
    ngobrol(k) { const p = H.pas(); if (!p || sudah(k)) return; tandai(k); obrol(D().obrolan[k], 2, f => { const d = Math.round(f * 20 - 4), q = p.ps, y = k === 'visi' ? 'visi' : 'per'; q[y] = cl(q[y] + d); p.rel = cl(p.rel + Math.round(d / 4)); H.jejak(p, f >= .75 ? 1 : f < .3 ? -1 : 0); res(KS.av(p), d > 0 ? '#bbf7d0' : '#fecaca', f >= .75 ? `Obrolan kami panjang dan jujur. ${k === 'visi' ? 'Kesamaan rencana' : 'Saling percaya'} +${d}.` : d > 0 ? `Belum semuanya tersampaikan, tapi ini awal yang baik (+${d}).` : `${p.name} terdiam. Sepertinya jawabanku melukainya (${d}).`) }) },
    damai() { const p = H.pas(); if (!p || p.ps.kon == null) return; obrol([D().konflik[p.ps.kon]], 1, f => { const q = p.ps; if (f >= .5) { q.kon = null; q.per = cl(q.per + (f === 1 ? 14 : 5)); q.hgt = cl(q.hgt + 12); H.jejak(p, 1); KS.mem(p, 'Menyelesaikan masalah bersama'); res(KS.av(p), '#bbf7d0', `Kami bicara sampai larut. ${p.name} menggenggam tanganku. Masalahnya selesai.`) } else { q.per = cl(q.per - 8); p.rel = cl(p.rel - 6); H.jejak(p, -2); res(KS.av(p), '#fecaca', `Pembicaraan berubah jadi pertengkaran. Masalahnya masih menggantung.`) } }) },
    kenalkan() { const p = H.pas(); if (!p || nikah(p) || sudah('kenalkan')) return; tandai('kenalkan'); const L = H.kel(), a = L.length ? L.reduce((s, x) => s + x.rel, 0) / L.length : 70, d = Math.round(a * .25 + (/Penyayang|Bijak|Ceria|Humoris/.test(p.tr) ? 14 : 6) + p.ps.per * .1); p.ps.restu = cl(p.ps.restu + d); p.rel = cl(p.rel + 3); KS.mem(p, 'Kukenalkan ke keluarga'); res(KS.av(p), '#fed7aa', L.length ? `${p.name} datang membawa kue. ${d >= 30 ? 'Keluargaku langsung menyukainya.' : 'Awalnya kaku, lama-lama cair.'} Restu +${d}.` : `Aku mengajak ${p.name} berziarah dan bercerita tentang keluargaku. Restu +${d}.`) },
    serius() { const p = H.pas(); if (!p || p.ps.tahap !== 0 || p.ps.lama < 1 || S().age < 18 || p.age < 18 || p.rel < 60 || p.ps.per < 50) return; p.ps.tahap = 1; p.ps.per = cl(p.ps.per + 5); KS.mem(p, 'Sepakat menjalin hubungan serius'); KS.fx({ hap: 6 }); res(KS.av(p), '#fbcfe8', `"Aku juga ingin serius sama kamu," kata ${p.name}. Mulai hari ini, rencana kami dibuat untuk berdua.`) },
    lamar(k) { const p = H.pas(), l = D().lamaran.find(x => x[0] === k); if (!p || p.ps.tahap !== 1 || p.ps.lama < 2 || !dewasa(p) || sudah('lamar') || !INTI.bayar(hrg(l[2]), 'Lamaran', 'keluarga')) return; tandai('lamar'); const s = H.siap(p) + l[3]; if (s >= 65) { p.ps.tahap = 2; p.rel = cl(p.rel + 8); H.jejak(p, 3); KS.mem(p, 'Menerima lamaranku'); KS.fx({ hap: 15 }); KS.setLast(() => H.v('pas')); res('ring', '#fde68a', `${l[4]} ${p.name} menangis dan mengangguk. "Iya. Aku mau." Kami bertunangan!`) } else { p.ps.per = cl(p.ps.per - 3); KS.fx({ hap: -6 }); res('ring', '#e5e7eb', `${l[4]} ${p.name} menggenggam tanganku. "Aku sayang kamu, tapi aku belum siap." Kurang ${65 - s} poin lagi.`) } },
    batal() { const p = H.pas(); if (!p || p.ps.tahap !== 2) return; p.ps.tahap = 1; p.ps.per = cl(p.ps.per - 10); KS.setLast(() => H.v('pas')); res(KS.av(p), '#e5e7eb', `Kami menunda pernikahan. ${p.name} berusaha mengerti.`) },
    nikah(k) {
      const p = H.pas(), n = D().nikah.find(x => x[0] === k); if (!p || p.ps.tahap !== 2 || !dewasa(p) || !INTI.bayar(hrg(n[2]), n[1], 'keluarga')) return; const T = hidup().filter(x => x !== p && x.rel >= 40), amp = bulat((T.length * 4e5 + n[4] * 6e4) * ep() * (1 + S().fame / 100)); INTI.terima(amp, 'Amplop pernikahan', 'keluarga');
      T.forEach(x => { x.rel = cl(x.rel + 4); KS.mem(x, 'Datang ke pernikahanku') }); p.type = p.g === 'm' ? 'Suami' : 'Istri'; p.ps.tahap = 3; p.ps.th = 0; p.ps.hgt = cl(p.ps.hgt + 20); p.rel = cl(p.rel + 10); p.mar = null; H.jejak(p, 4); KS.mem(p, 'Menikah denganku: ' + n[1].toLowerCase()); KS.fx({ hap: n[3], fame: k === 'istana' ? 5 : 0 }); G().tugas = 1; KS.setLast(() => H.v('pas')); res('crown', '#fde68a', `${n[5]} ${T.length} orang terdekatku hadir. Amplop yang terkumpul ${rp(amp)}. Aku dan ${p.name} resmi menikah!`);
    },
    tugas(i) { G().tugas = +i; const p = H.pas(); KS.save(); KS.toast(D().tugas[+i][0]); if (p && +i === 2) p.rel = cl(p.rel - 2) },
    konsul() { const p = H.pas(); if (!p || sudah('konsul') || !INTI.bayar(hrg(3e6), 'Konseling pasangan', 'keluarga')) return; tandai('konsul'); p.ps.per = cl(p.ps.per + 12); p.ps.hgt = cl(p.ps.hgt + 12); p.ps.kon = null; res(KS.av(p), '#bbf7d0', `Konselor membantu kami mendengarkan satu sama lain. ${p.name} tersenyum lagi di perjalanan pulang.`) },
    anak() {
      const p = H.pas(), st = S(); if (!p || !nikah(p) || st.age < 20 || p.age < 20 || (st.age > 50 && st.cv.r < 2) || p.ps.visi < 40 || sudah('anak') || H.anak().length >= 10 || !INTI.bayar(hrg(15e6), 'Biaya persalinan', 'keluarga')) return; tandai('anak'); const ab = st.world === 'abadi', rt = (st.cv.r >= 1 || p.cul) ? KS.rollRoot(st.cv.root >= 4 ? 1 : 0) : null, c = KS.person('Anak', Math.random() < .5 ? 'm' : 'f', 0, Object.assign({ rel: 90, skin: Math.random() < .5 ? st.skin : p.skin, root: rt }, ab ? { imm: 1, cul: 1, robe: '#fde68a' } : {})); st.people.push(c); H.fix(); KS.fx({ hap: 15 }); p.ps.hgt = cl(p.ps.hgt + 5); KS.mem(c, 'Lahir ke dunia'); KS.setLast(() => H.v('an:' + c.id));
      res(KS.av(c), '#bbf7d0', `${c.name} lahir dengan tangis paling keras di rumah sakit. ${p.name} dan aku menangis juga.${rt >= 4 ? ' Bayi ini memancarkan aura roh yang kuat.' : ''}`);
    },
    biaya(i) { G().biaya = +i; KS.save(); KS.toast('Anggaran: ' + D().biaya[+i][0]) },
    asuh(id, k) {
      const a = O(id), x = D().asuh.find(z => z[0] === k); if (!a || !a.ank || a.age < x[2] || a.age > x[3] || a.age >= 18 || !INTI.sisa('as' + id, 4) || (x[4] && !INTI.bayar(hrg(x[4]), x[1], 'keluarga'))) return; INTI.kuota('as' + id, 4); a.ank.asuh = 1; const c = 'as2' + id + k, ul = S().done[c] = (S().done[c] || 0) + 1, f0 = ul > 1 ? .5 : 1;
      const beri = (m, t) => { const e = {}; Object.entries(x[5]).forEach(([q, v]) => { e[q] = Math.round(v * m * f0) }); ubah(a, e); H.jejak(a, m >= 1 ? 1 : m < 0 ? -1 : 0); if (m >= 1 && ul === 1 && Math.random() < .5) KS.mem(a, x[1]); KS.fx({ hap: m > 0 ? 2 : -2 }); res(KS.av(a), m > 0 ? '#bbf7d0' : '#fecaca', t.replace(/\{n\}/g, a.name) + (ul > 1 && m > 0 ? ' (Kegiatan yang sama berulang, hasilnya separuh.)' : '')) };
      if (k === 'pr') INTI.kuis({ judul: 'PR ' + a.name, topik: 'mtk', lv: a.age < 10 ? 1 : 2, n: 3, akhir: b => beri(b >= 2 ? 1 + b * .3 : b ? .5 : -.5, b >= 2 ? `${b} dari 3 benar. {n} mengangguk paham dan PR-nya selesai.` : b ? 'Kami menemukan jawabannya setelah beberapa kali salah.' : 'Semua jawabanku salah. {n} harus mengulang dari awal.') });
      else if (k === 'bicara') obrol(D().remaja, 1, f => beri(f === 1 ? 1.6 : f >= .5 ? .7 : -1.2, f === 1 ? x[7] : f >= .5 ? '{n} mengangguk, meski belum sepenuhnya lega.' : '{n} menutup pintu kamarnya. Aku salah bicara.'));
      else beri(1, x[7]);
    },
    les(id, m) { const a = O(id); if (!a || !a.ank || a.ank.les || a.age < 5 || a.age >= 18 || !INTI.bayar(hrg(6e6), 'Les ' + a.name, 'keluarga')) return; a.ank.les = m; res(D().minat[m][1], '#ddd6fe', `${a.name} mulai les ${D().minat[m][0].toLowerCase()}. Hasilnya terlihat akhir tahun.`) },
    minat(id) { const a = O(id); if (!a || !a.ank || a.rel < 60) return; a.ank.tahu = 1; res(KS.av(a), '#fde68a', `Aku memperhatikan ${a.name} bermain sepanjang sore. Matanya paling berbinar saat berurusan dengan ${D().minat[a.ank.mnt][0].toLowerCase()}.`) },
    kuliah(id) { const a = O(id); if (!a || !a.kul || a.ank.biayai || !INTI.bayar(hrg(8e7), 'Kuliah ' + a.name, 'keluarga')) return; a.ank.biayai = 1; a.rel = cl(a.rel + 8); H.jejak(a, 3); KS.mem(a, 'Kubiayai kuliahnya'); res(KS.av(a), '#bfdbfe', `"Aku tidak akan menyia-nyiakannya," kata ${a.name}. Dia bisa fokus belajar tanpa kerja sambilan.`) },
    jenguk(id) { const a = O(id); if (!a || sudah('jg' + id) || !INTI.bayar(hrg(5e5), 'Berkunjung ke ' + a.name, 'keluarga')) return; tandai('jg' + id); a.rel = cl(a.rel + 5); H.jejak(a, 1); KS.fx({ hap: a.kids ? 7 : 4 }); res(KS.av(a), '#fde68a', a.kids ? `Cucuku berlari memelukku di depan pintu. Rumah ${a.name} ramai sekali.` : `${a.name} memasak untukku. Rasanya persis masakan rumah.`) },
    modal(id) { const a = O(id); if (!a || a.age < 18 || a.ank.modal || a.kul || !INTI.bayar(hrg(5e7), 'Modal untuk ' + a.name, 'keluarga')) return; const k = a.ank; k.modal = 1; a.rel = cl(a.rel + 8); H.jejak(a, 3); KS.mem(a, 'Kuberi modal hidup'); let t = `${a.name} memelukku lama.`; if (k.man >= 60 && (k.tk || 0) < 2) { k.tk = (k.tk || 0) + 1; a.job = D().minat[k.mnt][2][k.tk]; t += ` Dia memakainya dengan cermat dan kini bekerja sebagai ${a.job.toLowerCase()}.` } else if (k.man < 60) t += ' Sayangnya uangnya habis tanpa rencana. Dia belum cukup mandiri.'; res(KS.av(a), '#bbf7d0', t) },
    acara(k) { const x = D().acara.find(z => z[0] === k); if (sudah('acara') || !INTI.bayar(hrg(x[2]), x[1], 'keluarga')) return; tandai('acara'); const p = H.pas(), L = [...H.kel(), ...H.anak(), ...(p ? [p] : [])]; L.forEach(z => { z.rel = cl(z.rel + x[3]); KS.mem(z, x[1]) }); if (p) p.ps.restu = cl(p.ps.restu + 5); KS.fx({ hap: x[3] }); res(x[4], '#fed7aa', `${x[5]} ${L.length} anggota keluarga makin dekat.`) },
    bantuk() { if (sudah('acara')) return; tandai('acara'); H.kel().forEach(z => { z.rel = cl(z.rel + 3) }); KS.fx({ hap: 2 }); res('house', '#bbf7d0', 'Aku menata piring dan menjaga sepupu kecil. Semua orang memuji.') },
    jengukk(id) { const p = O(id); if (!p || sudah('jk' + id)) return; tandai('jk' + id); p.rel = cl(p.rel + 5); H.jejak(p, 1); KS.fx({ hap: 2 }); res(KS.av(p), '#fde68a', `Aku datang tanpa kabar. ${p.name} langsung menyuruhku makan.`) },
    cerita(id) { const p = O(id); if (!p || sudah('ct' + id)) return; tandai('ct' + id); p.rel = cl(p.rel + 4); H.jejak(p, 1); if (p.age >= S().age + 15) KS.fx({ sma: 1 }); res(KS.av(p), '#ddd6fe', ch([`${p.name} bercerita tentang uang pertama yang dia hasilkan, dan bagaimana dia menghabiskannya dalam sehari.`, `${p.name} menunjukkan foto lama dan tertawa melihat model rambutnya.`, `${p.name} bercerita tentang pilihan yang dia sesali, dan yang tidak.`]) + INTI.pelajari(p)) },
    periksa(id) { const p = O(id); if (!p || p.age < 55 || p.cek === S().age || !INTI.bayar(hrg(15e5), 'Cek kesehatan ' + p.name, 'keluarga')) return; p.cek = S().age; p.rel = cl(p.rel + 4); H.jejak(p, 2); KS.mem(p, 'Kuantar cek kesehatan'); res(KS.av(p), '#bbf7d0', `Dokter menyesuaikan obat ${p.name} dan memberi jadwal kontrol. Aku pulang dengan lebih tenang.`) },
    kirim(id, i) { const p = O(id); if (!p) return; if (+i) G().kirim[id] = +i; else { if (G().kirim[id]) p.rel = cl(p.rel - 3); delete G().kirim[id] } KS.save(); KS.toast(+i ? 'Dikirim tiap akhir tahun' : 'Kiriman dihentikan') },
    nongkrong(k) { const x = D().nongkrong.find(z => z[0] === k), L = H.tmn(); if (L.length < 2 || sudah('nongkrong') || !INTI.bayar(hrg(x[2]), x[1] + ' bareng teman', 'hiburan')) return; tandai('nongkrong'); L.forEach(p => { p.rel = cl(p.rel + x[3] + (/Ceria|Humoris/.test(p.tr) ? 1 : 0)) }); KS.fx({ hap: x[3] }); res('music', '#bfdbfe', `${L.slice(0, 4).map(p => p.name.split(' ')[0]).join(', ')}${L.length > 4 ? ' dan lainnya' : ''} datang semua. Cerita lama diulang lagi, tetap lucu.`) },
    bantu(id) { const p = O(id); if (!p || sudah('bt' + id)) return; tandai('bt' + id); p.jj.t = (p.jj.t || 0) + 1; H.jejak(p, 2); p.rel = cl(p.rel + 5); KS.fx({ hea: -1, karma: 1 }); KS.mem(p, 'Kubantu saat dia repot'); res(KS.av(p), '#bbf7d0', `Seharian aku membantu ${p.name}. "Aku berutang padamu," katanya.`) },
    minta(id) { const p = O(id); if (!p || sudah('mt' + id) || p.rel < 45) return; tandai('mt' + id); p.jj.t = (p.jj.t || 0) - 1; if (p.jj.t < -2) { p.rel = cl(p.rel - 6); return res(KS.av(p), '#fecaca', `${p.name} datang, tapi wajahnya lelah. "Kamu cuma ingat aku kalau butuh, ya?"`) } KS.fx({ hap: 6 }); p.rel = cl(p.rel + 2); KS.mem(p, 'Menemaniku saat sulit'); res(KS.av(p), '#fde68a', `${p.name} datang membawa makanan dan tidak banyak bertanya. Itu yang kubutuhkan.`) },
    pinjam(id) { const p = O(id); if (!p || S().age < 18 || sudah('pj' + id) || (p.jj.t || 0) < 1 || p.rel < 60) return; tandai('pj' + id); p.jj.t--; const n = hrg(p.job ? 5e6 : 1e6); INTI.terima(n, 'Bantuan dari ' + p.name, 'keluarga'); p.rel = cl(p.rel - 2); KS.mem(p, 'Membantuku dengan uang'); res(KS.av(p), '#bbf7d0', `${p.name} mengirim ${rp(n)}. "Tidak usah dikembalikan. Dulu kamu juga membantuku."`) },
    sahabat(id) { const p = O(id); if (!p || p.type !== 'Teman' || p.rel < 80 || p.jj.b < 3) return; p.type = 'Sahabat'; H.jejak(p, 2); KS.mem(p, 'Resmi jadi sahabat'); KS.fx({ hap: 6 }); res(KS.av(p), '#fbcfe8', `Kami saling tahu rahasia terburuk masing-masing dan tetap berteman. ${p.name} kini sahabatku.`) },
    janji(id, k) { const p = O(id), g = G(); if (!p || g.janji.length >= 3 || g.janji.some(j => j.id === id) || sudah('jan' + id)) return; tandai('jan' + id); g.janji.push({ id, k }); p.rel = cl(p.rel + 2); KS.setLast(() => H.v('jj')); res(KS.av(p), '#ddd6fe', `Aku berjanji pada ${p.name}: ${Jn(k)[1].toLowerCase()}. "Awas kalau lupa!"`) },
    tepati(i) { const g = G(), j = g.janji[+i]; if (!j) return; const p = O(j.id), x = Jn(j.k); if (x[2] && !INTI.bayar(hrg(x[2]), x[1], 'keluarga')) return; g.janji.splice(+i, 1); p.rel = cl(p.rel + 8); H.jejak(p, 3); KS.fx({ hap: 3 }); if (p.ps) p.ps.per = cl(p.ps.per + 6); KS.mem(p, 'Aku menepati janji: ' + x[1].toLowerCase()); res(KS.av(p), '#bbf7d0', `Aku menepati janjiku pada ${p.name}. Matanya berbinar. "Kamu benar-benar datang."`) }
  };
  // aksi lama di halaman orang ikut meninggalkan jejak
  H.rel = (p, k) => { const b = { deep: 1, sorry: 1, 'out:2': 1, lend: 1, 'gift:2': 1 }[k] || { insult: -5, fight: -2 }[k]; if (b) H.jejak(p, b); if (p.ps && (k === 'insult' || k === 'fight')) p.ps.per = cl(p.ps.per - (k === 'insult' ? 15 : 7)); if (p.ps && (k === 'time' || k === 'hug')) p.ps.hgt = cl(p.ps.hgt + 3) };
  H.rute = p => PAS.test(p.type) ? ['pas', 'Kencan, masa depan, dan jenjang hubungan'] : p.type === 'Anak' ? ['an:' + p.id, p.age < 18 ? 'Asuh, les, dan pantau perkembangannya' : 'Kunjungi dan dukung hidupnya'] : KEL.test(p.type) ? ['kl:' + p.id, 'Kunjungi, rawat, dan kirim uang'] : TMN.test(p.type) ? ['tm:' + p.id, 'Saling bantu dan buat janji'] : null;
  return H;
})();

INTI.daftar({
  id: 'hubungan', dunia: 'keduanya',
  norm() { HUB.fix() },
  tahun(t) { HUB.tahun(t) },
  relasi() {
    if (KS.S.jail) return ''; HUB.fix(); const g = KS.S.hub, p = HUB.pas();
    return KS.item('hbg', 'hub', 'heart', '#fbcfe8', 'Hubungan & keluarga', `Kerukunan ${HUB.rukun()}${p ? ' · ' + p.name : ''}${g.janji.length ? ` · ${g.janji.length} janji` : ''}`, null, false, true);
  },
  aksiOrang(p) { const r = !KS.S.jail && KS.S.people.includes(p) && HUB.rute(p); return r ? KS.item('hbg', r[0], 'heart', '#fbcfe8', 'Kegiatan khusus bersamanya', r[1], null, false, true) : '' },
  profil(p) { return p.jj && KS.S.people.includes(p) ? `<p class="story">Di matanya aku ${HUB.kesan(p)}.</p>` : '' },
  rel(p, k) { HUB.rel(p, k); return '' },
  act: {
    hbg: r => KS.open(() => HUB.v(r)),
    hb: v => { const [a, ...x] = v.split('|'); HUB.a[a] && HUB.a[a](...x) }
  }
});
