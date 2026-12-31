/* ============================================================
   KESEHATAN
   Menu: Aktivitas > Kesehatan > Latihan / Pola hidup / Dokter / Penyakit / Asuransi
   Data di S.sehat. S.ill (penyakit lama) tetap dipakai sebagai nama penyakit yang sudah diketahui. Data tetap: data/sehat.js
   ============================================================ */
window.SHT = (function () {
  const H = {}, D = () => DATA.sehat;
  const S = () => KS.S, G = () => KS.S.sehat;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('sht', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('st', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['k:' + k], tandai = k => { S().done['k:' + k] = 1 };
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const hrg = n => n ? bulat(n * KS.eco().price) : 0;
  const sakti = () => S().cv.r >= 2 || S().world === 'abadi' || !!(window.DRH && DRH.malam());
  const SESI = 4;

  /* ---------- data & migrasi ---------- */
  H.fix = () => {
    const st = S(); if (!st) return; if (!st.sehat) st.sehat = {}; const g = st.sehat;
    if (!g.bugar) { const b = Math.round(20 + st.hea * .25); g.bugar = { kuat: b, jantung: b, lentur: b } } if (g.gizi == null) g.gizi = 55; if (g.tdr == null) g.tdr = 70;
    if (g.makan == null) g.makan = 0; if (g.tidur == null) g.tidur = 1; if (g.asur == null) g.asur = 0; if (!g.peny) g.peny = []; if (!g.risk) g.risk = {}; if (!g.riw) g.riw = [];
    Object.keys(D().penyakit).forEach(k => { if (g.risk[k] == null) g.risk[k] = 0 });
    if (!g.org) { g.org = {};[['dok', 'Dokter keluarga', 48], ['pel', 'Pelatih kebugaran', 42]].forEach(([k, j, r]) => { const x = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru(k === 'dok' ? 'Dokter' : 'Pelatih', x, R(28, 50), { rel: r }); p.name = ch(KS.NM[x]) + ' ' + ch(KS.SUR); p.kerja = j; g.org[k] = p }) }
    // penyakit dari peristiwa lama masuk ke daftar; yang sudah disembuhkan pil atau cheat dikeluarkan
    if (st.ill && !g.peny.some(p => p.n === st.ill)) { if (D().penyakit[st.ill]) g.peny.push({ n: st.ill, tkt: 1, tahu: 1, pul: 0, ter: null, a: st.age }) }
    else if (!st.ill && g.peny.some(p => p.tahu && p.sync)) g.peny = g.peny.filter(p => !(p.tahu && p.sync));
    if (st.world === 'abadi') g.peny = [];
    H.selaras();
  };
  H.selaras = () => { const g = G(), p = g.peny.find(x => x.tahu); S().ill = p ? p.n : S().ill && D().penyakit[S().ill] ? null : S().ill; g.peny.forEach(x => { x.sync = x.tahu ? 1 : 0 }) };
  H.cari = id => { const g = S() && S().sehat; return g && g.org ? Object.values(g.org).find(p => p.id === id) || null : null };

  /* ---------- hitungan ---------- */
  H.kebugaran = () => { const b = G().bugar; return Math.round((b.kuat + b.jantung + b.lentur) / 3) };
  H.target = () => { const g = G(), u = Math.max(0, S().age - 45) * .5; return Math.round(cl(18 + H.kebugaran() * .42 + g.gizi * .28 + g.tdr * .2 - u, 5, 100)) };
  const nilaiFaktor = f => { const g = G(), s = S(); return { gizi: 60 - g.gizi, tidur: 60 - g.tdr, jantung: 50 - g.bugar.jantung, lentur: 50 - g.bugar.lentur, stres: s.job ? s.job.str - 45 : -20, umur: s.age - 48, rumah: window.RMH && s.rumah && s.rumah.tipe && s.world !== 'abadi' ? 45 - RMH.unit().keb : -20 }[f] };
  H.naikRisiko = n => { const F = D().penyakit[n][1], v = F.reduce((a, f) => a + nilaiFaktor(f), 0) / F.length; return Math.round(v * (v < 0 ? .8 : S().age < 18 ? .1 : S().age < 40 ? .2 : .32)) };
  H.tanggung = n => Math.round(n * (1 - D().asuransi[G().asur][2]));
  const diskon = () => G().org.dok.rel >= 60 ? .8 : 1;
  H.biayaTerapi = (p, i) => H.tanggung(hrg(D().terapi[i][1] * (1 + (p.tkt - 1) * .4) * diskon()));
  H.premi = () => hrg(D().asuransi[G().asur][1] * (S().age > 50 ? 1.6 : 1) * (G().mahal ? 1.5 : 1));
  const bayar = (n, k) => window.UANG && S().uang ? UANG.debet(n, k, 'kesehatan') : INTI.bayar(n, k, 'kesehatan');

  /* ---------- akhir tahun ---------- */
  H.tahun = t => {
    H.fix(); const st = S(), g = G(); if (st.world === 'abadi') { g.peny = []; return H.selaras() } if (st.jail) return;
    const mk = D().makan[g.makan], td = D().tidur[g.tidur], dws = st.age >= 18;
    if (dws && mk[1] && !bayar(hrg(mk[1]), 'Makanan: ' + mk[0].toLowerCase())) { g.makan = 0; t.push('Uangku tidak cukup untuk menjaga pola makan. Kembali makan seadanya.') }
    if (g.asur && !bayar(H.premi(), 'Premi asuransi kesehatan')) { g.asur = 0; t.push('Asuransi kesehatanku berhenti karena premi tidak dibayar.') }
    const m2 = D().makan[g.makan], anak = !dws ? 65 : m2[2] + (window.RMH && st.rumah ? RMH.lv('dapur') * 4 : 0); g.gizi = cl(g.gizi + (anak - g.gizi) * .4); g.tdr = cl(g.tdr + (td[1] - g.tdr) * .5);
    if (dws) { const e = m2[3]; KS.fx({ loo: st.loo < 85 ? e.loo || 0 : 0, hap: (e.hap || 0) + (td[2].hap || 0) }); if (e.kuat) g.bugar.kuat = cl(g.bugar.kuat + e.kuat); if (st.job && td[2].perf) st.job.perf = cl(st.job.perf + td[2].perf) }
    // kebugaran turun kalau tidak dilatih
    const turun = st.age > 60 ? 7 : st.age > 35 ? 5 : 3, dasar = st.age > 60 ? 18 : 30; Object.keys(g.bugar).forEach(k => { if (g.bugar[k] > dasar) g.bugar[k] = Math.max(dasar, g.bugar[k] - turun) });
    const d = Math.max(-5, Math.min(5, Math.round((H.target() - st.hea) / 6))); if (!sakti() || d > 0) KS.fx({ hea: d });
    // risiko menumpuk dari kebiasaan; penyakit muncul saat penuh
    if (sakti()) { if (g.peny.length) { g.peny = []; t.push('Qi membersihkan seluruh penyakit di tubuhku.') } Object.keys(g.risk).forEach(k => { g.risk[k] = 0 }) }
    else {
      Object.keys(g.risk).forEach(k => { if (g.peny.some(p => p.n === k)) return; g.risk[k] = cl(g.risk[k] + H.naikRisiko(k)); if (g.risk[k] >= 100 && g.peny.length < 2) { g.risk[k] = 60; g.peny.push({ n: k, tkt: 1, tahu: 0, pul: 0, ter: null, a: st.age }) } });
      g.peny.slice().forEach(p => {
        const x = D().penyakit[p.n]; if (!p.tahu) { KS.fx({ hea: -p.tkt }); t.push(x[0] + ' Sebaiknya aku periksa.'); p.lama = (p.lama || 0) + 1; if (p.lama >= 3 && p.tkt < 3) { p.tkt++; p.lama = 0 } return }
        let maju = 0; if (p.ter != null) { const tr = D().terapi[p.ter]; if (bayar(H.biayaTerapi(p, p.ter), 'Pengobatan ' + p.n)) { maju = tr[2] + (H.naikRisiko(p.n) < 0 ? 12 : 0) + (g.org.dok.rel >= 60 ? 5 : 0); KS.fx({ hap: tr[3].hap || 0, hea: tr[3].hea || 0 }); if (p.ter === 2) p.ter = 0 } else { p.ter = null; t.push(`Pengobatan ${p.n} terhenti karena uangku tidak cukup.`) } }
        if (maju) { p.pul += Math.round(maju / (1 + (p.tkt - 1) * .35)); KS.fx({ hea: -p.tkt }); if (p.pul >= 100) { g.peny = g.peny.filter(z => z !== p); g.risk[p.n] = 35; g.riw.unshift({ a: st.age, t: `Sembuh dari ${p.n}` }); KS.fx({ hap: 8, hea: 6 }); t.push(`Dokter menyatakan aku sembuh dari ${p.n}!`) } else t.push(`Pengobatan ${p.n} berjalan ${p.pul}%.`) }
        else { p.pul = Math.max(0, p.pul - 10); p.diam = (p.diam || 0) + 1; KS.fx({ hea: -2 * p.tkt }); if (p.diam >= 3 && p.tkt < 3) { p.tkt++; p.diam = 0; t.push(`${p.n[0].toUpperCase() + p.n.slice(1)}ku memburuk ke tahap ${D().tahap[p.tkt]}.`) } else t.push(`Penyakit ${p.n} tidak diobati dan terus menggerogoti tubuhku.`) }
      });
    }
    g.riw.length = Math.min(12, g.riw.length); Object.values(g.org).forEach(p => { p.age++; if (p.rel > 50) p.rel--; if (p.age > 72) { p.age = 32; p.name = ch(KS.NM[p.g]) + ' ' + p.name.split(' ').slice(-1)[0]; p.rel = 48; p.mem = [] } }); H.selaras();
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  H.v = r => { H.fix(); const s = String(r), n = s.indexOf(':'); (V[n < 0 ? s : s.slice(0, n)] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
  const back = r => () => KS.open(() => H.v(r));
  V.hub = () => {
    const g = G(), tg = H.target(), tahu = g.peny.filter(p => p.tahu), curiga = g.peny.length > tahu.length;
    let h = `<div class="wcard">` + KS.wbar('Sehat', Math.round(S().hea), '#ef4444') + D().bugar.map(b => KS.wbar(b[1], Math.round(g.bugar[b[0]]), b[2])).join('') + KS.wbar('Gizi', Math.round(g.gizi), '#22c55e') + KS.wbar('Istirahat', Math.round(g.tdr), '#64748b') + INTI.baris('Arah kesehatanku', `menuju ${tg}`) + `</div>`;
    if (sakti()) h += '<p class="story">Tubuh kultivatorku kebal dari penyakit biasa.</p>';
    h += nav('lat', 'gym', '#fecaca', 'Latihan', `Sisa ${INTI.sisa('latih', SESI)} sesi tahun ini`, null, false, INTI.sisa('latih', SESI) > 0) + nav('pola', 'herb', '#bbf7d0', 'Pola hidup', S().age < 18 ? 'Diatur orang tua sampai umur 18' : `${D().makan[g.makan][0]} · tidur ${D().tidur[g.tidur][0].toLowerCase()}`) + nav('org:dok', 'cross', '#fff', 'Dokter keluarga', curiga ? 'Ada gejala yang perlu diperiksa' : g.org.dok.name, null, false, curiga) + nav('peny', 'pill', '#fecaca', 'Penyakit & pengobatan', tahu.length ? tahu.map(p => p.n).join(', ') : 'Tidak ada yang diketahui', null, false, tahu.some(p => p.ter == null)) + nav('asur', 'scroll', '#ddd6fe', 'Asuransi kesehatan', D().asuransi[g.asur][0]);
    if (window.KBS && S().world !== 'abadi') h += KS.item('kbs', 'hub', 'pill', '#ddd6fe', 'Vaksin & kebiasaan', KBS.ket(), null, false, /Kecanduan/.test(KBS.ket()));
    if (g.riw.length) h += `<div class="sec">Riwayat</div>` + g.riw.map(x => `<p class="story"><b>Umur ${x.a}</b> · ${esc(x.t)}</p>`).join('');
    KS.sheet('Kesehatan', h, null, () => KS.tab('aktivitas'));
  };
  const efB = e => Object.entries(e).map(([k, v]) => `${D().bugar.find(b => b[0] === k)[1].toLowerCase()} +${v}`).join(', ');
  V.lat = () => {
    const g = G(), sisa = INTI.sisa('latih', SESI), p = g.org.pel;
    KS.sheet('Latihan', `<p class="sub">Sisa ${sisa} sesi. Jenis yang sama lebih dari 2 kali setahun bisa membuat cedera. Kebugaran turun kalau tidak dilatih.</p>` + nav('org:pel', KS.av(p), '', p.name, p.rel >= 60 ? 'Pelatih · hasil latihan +25%' : 'Pelatih · hubungan 60 memberi hasil +25%', p.rel + '%') + D().latihan.map(x => nav('lt:' + x[0], x[2], '#fecaca', x[1], efB(x[5]), hrg(x[4]) && S().age >= 17 ? rp(hrg(x[4])) : 'Gratis', S().age < x[3] || !sisa)).join(''), null, back('hub'));
  };
  V.lt = id => { const x = D().latihan.find(z => z[0] === id), n = S().done['k:n' + id] || 0, b = S().age >= 17 ? hrg(x[4]) : 0, no = !INTI.sisa('latih', SESI) || S().age < x[3] || S().money < b; KS.sheet(x[1], `<div class="wcard"><b>${x[1]}</b><p class="sub">${efB(x[5])}. Sudah ${n}× tahun ini.</p></div>` + act(`latih|${id}|0`, 'lotus', '#bbf7d0', 'Santai', 'Hasil 70%, bahagia bertambah', b ? rp(b) : 'Gratis', no) + act(`latih|${id}|1`, x[2], '#fecaca', 'Serius', 'Jaga ritme di zona hijau. Hasil 50–150%', b ? rp(b) : 'Gratis', no), null, back('lat')) };
  V.pola = () => {
    const g = G(), k = S().age < 18;
    KS.sheet('Pola hidup', (k ? '<p class="story">Ibu yang mengatur makanan dan jam tidurku. Mulai umur 18 aku menentukannya sendiri.</p>' : '') + `<div class="sec">Makan</div>` + D().makan.map((x, i) => act('makan|' + i, 'cauldron', g.makan === i ? '#fde68a' : '#fff', x[0] + (g.makan === i ? ' (sekarang)' : ''), `${x[4]} · gizi menuju ${x[2]}`, x[1] ? rp(hrg(x[1])) + '/th' : 'Gratis', k || g.makan === i)).join('') + `<div class="sec">Tidur</div>` + D().tidur.map((x, i) => act('tidur|' + i, 'hourglass', g.tidur === i ? '#fde68a' : '#fff', x[0] + (g.tidur === i ? ' (sekarang)' : ''), x[3] + (x[2].perf ? ` · kinerja ${x[2].perf > 0 ? '+' : '−'}${Math.abs(x[2].perf)}` : ''), null, k || g.tidur === i)).join(''), null, back('hub'));
  };
  V.peny = () => {
    const g = G(), L = g.peny.filter(p => p.tahu), rk = g.cekTh != null && S().age - g.cekTh <= 1;
    let h = L.length ? L.map(p => nav('sk:' + p.n, 'pill', p.ter != null ? '#bbf7d0' : '#fecaca', p.n[0].toUpperCase() + p.n.slice(1), `Tahap ${D().tahap[p.tkt]} · ${p.ter != null ? D().terapi[p.ter][0].toLowerCase() : 'belum diobati'}`, p.pul + '%')).join('') : '<p class="story">Tidak ada penyakit yang diketahui.</p>';
    h += `<div class="sec">Risiko penyakit</div>` + (rk ? Object.entries(g.risk).map(([k, v]) => { const n = H.naikRisiko(k); return KS.wbar(k[0].toUpperCase() + k.slice(1), Math.round(v), v >= 70 ? '#ef4444' : v >= 40 ? '#d97706' : '#22c55e') + `<p class="sub">${n > 0 ? 'Naik' : n < 0 ? 'Turun' : 'Tetap'} · dipengaruhi ${D().penyakit[k][1].map(f => D().faktor[f]).join(', ')}</p>` }).join('') : '<p class="story">Lakukan cek lengkap di dokter untuk melihat risiko penyakitku.</p>');
    KS.sheet('Penyakit & pengobatan', h, null, back('hub'));
  };
  V.sk = n => { const p = G().peny.find(x => x.n === n && x.tahu); if (!p) return V.peny(); const op = D().penyakit[n][2]; KS.sheet(n[0].toUpperCase() + n.slice(1), `<div class="wcard">` + KS.wbar('Pemulihan', p.pul, '#22c55e') + INTI.baris('Tahap', D().tahap[p.tkt]) + INTI.baris('Penyebab', D().penyakit[n][1].map(f => D().faktor[f]).join(', ')) + INTI.baris('Ditanggung asuransi', Math.round(D().asuransi[G().asur][2] * 100) + '%') + `</div><p class="sub">Biaya ditarik tiap akhir tahun. Memperbaiki penyebabnya mempercepat pemulihan.</p>` + D().terapi.map((x, i) => { const no = i === 2 && (!op || p.tkt < 2); return act(`terapi|${n}|${i}`, i === 2 ? 'cross' : 'pill', p.ter === i ? '#fde68a' : '#fff', x[0] + (p.ter === i ? ' (dijalani)' : ''), no ? (op ? 'Baru perlu mulai tahap sedang' : 'Tidak bisa dioperasi') : `${x[4]} · pemulihan ±${x[2]}%`, rp(H.biayaTerapi(p, i)), no || p.ter === i) }).join('') + (p.ter != null ? act(`terapi|${n}|x`, 'skull', '#e5e7eb', 'Hentikan pengobatan', 'Penyakit bisa memburuk') : ''), null, back('peny')) };
  V.asur = () => { const g = G(), sakit = g.peny.some(p => p.tahu); KS.sheet('Asuransi kesehatan', `<p class="sub">Menanggung sebagian biaya pengobatan. Mendaftar saat sudah sakit membuat premi 50% lebih mahal${S().age > 50 ? '. Di atas umur 50 premi juga naik' : ''}.</p>` + D().asuransi.map((x, i) => act('asur|' + i, 'scroll', g.asur === i ? '#fde68a' : '#fff', x[0] + (g.asur === i ? ' (sekarang)' : ''), x[2] ? `Menanggung ${Math.round(x[2] * 100)}% biaya obat dan operasi` : 'Semua biaya kutanggung sendiri', x[1] ? rp(hrg(x[1] * (S().age > 50 ? 1.6 : 1) * (sakit || g.mahal ? 1.5 : 1))) + '/th' : null, g.asur === i || S().age < 18)).join(''), null, back('hub')) };
  V.org = k => {
    const g = G(), p = g.org[k]; if (!p) return V.hub(); const md = KS.relMood(p.rel), dok = k === 'dok', b = S().age >= 18 ? H.tanggung(hrg(D().cek * diskon())) : 0, kp = hrg(3e5);
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.kerja)} · ${p.age} tahun</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` + INTI.html('profil', p) + (p.mem && p.mem.length ? `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('') : '') + `<div class="sec">${dok ? 'Layanan' : 'Latihan'}</div>`;
    if (dok) h += act('cek', 'cross', '#bbf7d0', 'Cek kesehatan lengkap', sudah('cek') ? 'Sudah tahun ini' : 'Menemukan penyakit tersembunyi dan risikonya', b ? rp(b) : 'Gratis', sudah('cek') || S().money < b) + act('saran', 'book', '#ddd6fe', 'Minta saran', p.rel < 40 ? 'Butuh hubungan 40' : 'Kebiasaan mana yang paling perlu diperbaiki', 'Gratis', p.rel < 40 || sudah('saran')) + '<p class="story">Hubungan 60 memberi potongan 20% dan pemulihan lebih cepat.</p>';
    else h += act('privat', 'gym', '#fecaca', 'Latihan privat', sudah('privat') ? 'Sudah tahun ini' : 'Semua kebugaran +5, tanpa memakai jatah sesi', rp(hrg(25e5)), sudah('privat') || S().age < 13 || S().money < hrg(25e5));
    h += `<div class="sec">Hubungan</div>` + act('sapa|' + k, 'phone', '#bfdbfe', 'Mengobrol', 'Hubungan +4', null, sudah('sp' + k)) + act('bawa|' + k, 'cauldron', '#fed7aa', 'Bawakan makanan sehat', 'Hubungan +6', rp(kp), sudah('bw' + k) || S().money < kp) + KS.item('hdhPilih', p.id, 'heart', '#fbcfe8', 'Beri hadiah', 'Pilih sesuai seleranya');
    KS.sheet(p.name, h, null, back(dok ? 'hub' : 'lat'));
  };

  /* ============================================================
     AKSI
     ============================================================ */
  H.a = {
    latih(id, s) {
      const x = D().latihan.find(z => z[0] === id), g = G(), b = S().age >= 17 ? hrg(x[4]) : 0; if (S().age < x[3] || !INTI.sisa('latih', SESI) || (b && !INTI.bayar(b, x[1], 'kesehatan'))) return; INTI.kuota('latih', SESI); const c = 'k:n' + id, n = S().done[c] = (S().done[c] || 0) + 1; KS.setLast(() => H.v('lat'));
      const selesai = m => { const f = m * (g.org.pel.rel >= 60 ? 1.25 : 1), dt = []; Object.entries(x[5]).forEach(([k, v]) => { const d = Math.max(1, Math.round(v * f * (1 - g.bugar[k] / 130))); g.bugar[k] = cl(g.bugar[k] + d); dt.push(`${D().bugar.find(z => z[0] === k)[1].toLowerCase()} +${d}`) }); KS.fx({ hap: (x[6].hap || 0) + (+s ? 0 : 1), loo: S().loo < 85 ? x[6].loo || 0 : 0, hea: 1 }); g.org.pel.rel = cl(g.org.pel.rel + 1); let t = `${x[7]} ${dt.join(', ')}.`; if (n >= 3) { KS.fx({ hea: -5 }); t += ' Ototku cedera karena mengulang latihan yang sama terus.' } res(x[2], n >= 3 ? '#fecaca' : '#bbf7d0', t) };
      if (+s) INTI.tepat({ judul: x[1], n: 3, lebar: 16 + H.kebugaran() / 5, akhir: k => selesai(.5 + k / 3) }); else selesai(.7);
    },
    makan(i) { if (S().age < 18) return; G().makan = +i; KS.save(); KS.toast('Pola makan: ' + D().makan[+i][0]) },
    tidur(i) { if (S().age < 18) return; G().tidur = +i; KS.save(); KS.toast('Tidur: ' + D().tidur[+i][0]) },
    asur(i) { const g = G(); if (S().age < 18) return; g.mahal = +i && g.peny.some(p => p.tahu) ? 1 : +i ? g.mahal || 0 : 0; g.asur = +i; res('scroll', '#ddd6fe', +i ? `Aku terdaftar di ${D().asuransi[+i][0].toLowerCase()}. Premi ${rp(H.premi())} ditarik tiap akhir tahun.` : 'Aku berhenti berlangganan asuransi.') },
    cek() {
      const g = G(), p = g.org.dok, b = S().age >= 18 ? H.tanggung(hrg(D().cek * diskon())) : 0; if (sudah('cek') || (b && !INTI.bayar(b, 'Cek kesehatan', 'kesehatan'))) return; tandai('cek'); g.cekTh = S().age; p.rel = cl(p.rel + 2); const baru = g.peny.filter(x => !x.tahu); baru.forEach(x => { x.tahu = 1; g.riw.unshift({ a: S().age, t: `Didiagnosis ${x.n}` }) }); H.selaras(); const top = Object.entries(g.risk).sort((a, b) => b[1] - a[1])[0];
      res('cross', baru.length ? '#fecaca' : '#bbf7d0', baru.length ? `${p.name}: "Aku menemukan ${baru.map(x => x.n).join(' dan ')}, tahap ${D().tahap[baru[0].tkt]}. Kita mulai obati sekarang, ya."` : `${p.name}: "Tidak ada penyakit.${!sakti() && top[1] >= 30 ? ` Tapi risiko ${top[0]} mulai naik. Perhatikan ${D().faktor[D().penyakit[top[0]][1][0]]}.` : ' Pertahankan!'}"`);
    },
    saran() { const g = G(), p = g.org.dok; if (p.rel < 40 || sudah('saran')) return; tandai('saran'); const F = ['gizi', 'tidur', 'jantung', 'lentur', 'stres', 'rumah'].map(f => [f, nilaiFaktor(f)]).sort((a, b) => b[1] - a[1])[0], sr = { gizi: 'Ganti pola makanmu ke gizi seimbang.', tidur: 'Tidurlah cukup. Pekerjaan bisa menunggu.', jantung: 'Coba lari, renang, atau bersepeda.', lentur: 'Yoga atau renang akan membantu sendimu.', stres: 'Ambil cuti. Tubuhmu ikut menanggung stres kerja.', rumah: 'Bersihkan rumahmu lebih sering.' }; p.rel = cl(p.rel + 1); res(KS.av(p), '#ddd6fe', F[1] > 0 ? `${p.name}: "Yang paling mengkhawatirkan adalah ${D().faktor[F[0]]}. ${sr[F[0]]}"` : `${p.name}: "Kebiasaanmu sudah bagus semua. Aku malah ingin menirunya."`) },
    terapi(n, i) { const p = G().peny.find(x => x.n === n && x.tahu); if (!p) return; if (i === 'x') { p.ter = null; KS.save(); return KS.toast('Pengobatan dihentikan') } i = +i; if (i === 2 && (!D().penyakit[n][2] || p.tkt < 2)) return; p.ter = i; p.diam = 0; res('pill', '#bbf7d0', i === 2 ? `Operasi dijadwalkan tahun ini. Biayanya ${rp(H.biayaTerapi(p, i))} setelah asuransi.` : `Aku memulai ${D().terapi[i][0].toLowerCase()} untuk ${n}. Biaya ${rp(H.biayaTerapi(p, i))} per tahun.`) },
    privat() { const g = G(), p = g.org.pel; if (sudah('privat') || !INTI.bayar(hrg(25e5), 'Latihan privat', 'kesehatan')) return; tandai('privat'); Object.keys(g.bugar).forEach(k => { g.bugar[k] = cl(g.bugar[k] + 5) }); p.rel = cl(p.rel + 5); KS.mem(p, 'Melatihku secara privat'); res(KS.av(p), '#fecaca', `${p.name} memperbaiki semua gerakanku yang salah. Besoknya aku tidak bisa turun tangga, tapi semua kebugaranku naik 5.`) },
    sapa(k) { const p = G().org[k]; if (!p || sudah('sp' + k)) return; tandai('sp' + k); p.rel = cl(p.rel + 4); res(KS.av(p), '#bfdbfe', `Aku mengobrol dengan ${p.name}.` + INTI.pelajari(p)) },
    bawa(k) { const p = G().org[k]; if (!p || sudah('bw' + k) || !INTI.bayar(hrg(3e5), 'Makanan untuk ' + p.name, 'makan')) return; tandai('bw' + k); p.rel = cl(p.rel + 6); KS.mem(p, 'Kubawakan makanan sehat'); res(KS.av(p), '#fed7aa', `${p.name}: "Akhirnya ada yang mendengarkan nasihatku!"`) }
  };
  return H;
})();

INTI.daftar({
  id: 'sehat', dunia: 'fana', norm() { SHT.fix() }, tahun(t) { SHT.tahun(t) },
  aktivitas(a) { if (a < 6) return ''; SHT.fix(); const g = KS.S.sehat; return `<div class="sec">Kesehatan</div>` + KS.item('sht', 'hub', 'cross', '#fff', 'Kesehatan', `Kebugaran ${SHT.kebugaran()} · ${KS.S.ill ? 'sakit: ' + KS.S.ill : g.peny.length ? 'ada gejala aneh' : 'latihan, pola hidup, dokter'}`, null, false, true) },
  cari(id) { return SHT.cari(id) },
  bukaOrang(id) { const g = KS.S.sehat, k = g && g.org && Object.keys(g.org).find(k => g.org[k].id === id); if (!k) return false; KS.open(() => SHT.v('org:' + k)); return true },
  act: { sht: r => KS.open(() => SHT.v(r)), st: v => { const [a, ...x] = v.split('|'); SHT.a[a] && SHT.a[a](...x) } }
});
