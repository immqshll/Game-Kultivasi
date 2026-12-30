/* ============================================================
   HOBI
   Menu: Aktivitas > Hobi > pilih hobi > Latihan / Alat / Karya / Lomba / Komunitas
   Keahlian tetap di S.sk (kunci lama). Data lain di S.hobi. Data tetap: data/hobi.js
   ============================================================ */
window.HBI = (function () {
  const B = {}, D = () => DATA.hobi;
  const S = () => KS.S, G = () => KS.S.hobi, Q = k => D().hobi[k];
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('hbi', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('ho', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => { KS.save(); KS.done(ic, bg, t) };
  const sudah = k => !!S().done['o:' + k], tandai = k => { S().done['o:' + k] = 1 };
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
  const hrg = n => bulat(n * KS.eco().price);
  const LAT = 8, uid = () => Math.random().toString(36).slice(2, 9);

  B.fix = () => {
    const st = S(); if (!st) return; if (!st.hobi) st.hobi = {}; const g = st.hobi; if (!st.sk) st.sk = {};
    if (!g.h) g.h = {}; if (!g.karya) g.karya = []; if (!g.org) g.org = {}; if (!g.piala) g.piala = []; if (!g.roy) g.roy = [];
    Object.values(g.org).forEach(L => L.forEach((p, i) => { const q = st.people.find(z => z.id === p.id); if (q && q !== p) { ['per', 'ah', 'hk', 'kerja'].forEach(f => { if (q[f] === undefined) q[f] = p[f] }); L[i] = q } }));
    Object.keys(D().hobi).forEach(k => { st.sk[k] = Math.max(0, Math.min(100, Math.round(st.sk[k] || 0))); if (!g.h[k]) g.h[k] = { alat: 0, n: 0 } });
  };
  B.lv = k => S().sk[k] || 0;
  B.gelar = n => D().gelar.filter(x => n >= x[0]).pop()[1];
  B.alat = k => G().h[k].alat;
  B.orang = k => G().org[k] || [];
  B.cari = id => { const g = S() && S().hobi; if (!g || !g.org) return null; for (const L of Object.values(g.org)) { const p = L.find(x => x.id === id); if (p) return p } return null };
  const mutuT = n => D().mutu.find(x => n >= x[0]);
  // mutu karya: keahlian, alat, dan keadaan diriku; tema yang sama berulang kurang segar
  B.mutu = (k, tema) => { const s = S(), sama = G().karya.concat(G().roy).filter(x => x.k === k && x.tema === tema).length, dasar = B.lv(k) * .62 + B.alat(k) * 7 + (s.hap - 50) / 10 + (k === 'write' || k === 'code' ? s.sma / 10 : k === 'garden' || k === 'cook' ? (window.RMH && s.rumah ? RMH.lv(k === 'garden' ? 'taman' : 'dapur') * 4 : 0) : 4); return Math.round(cl(dasar - sama * 5, 3, 100)) };
  B.nilaiKarya = x => bulat(D().hargaKarya[x.k] * mutuT(x.m)[2] * (.5 + x.m / 100) * (1 + S().fame / 80) * KS.eco().price);
  B.kuatLomba = k => { const s = S(), f = k === 'martial' || k === 'dance' ? (window.SHT && s.sehat ? SHT.kebugaran() / 8 : 5) : k === 'chess' || k === 'code' || k === 'write' ? s.sma / 12 : s.hap / 14; return Math.round(B.lv(k) * .82 + B.alat(k) * 3 + f) };

  B.tahun = t => {
    B.fix(); const st = S(), g = G(); if (st.jail || st.world === 'abadi') return;
    Object.keys(g.h).forEach(k => { const h = g.h[k]; if (!h.n && st.sk[k] > 20) st.sk[k] = Math.max(20, st.sk[k] - 2); h.n = 0; h.sk = st.sk[k] });
    let r = 0; g.roy.forEach(x => { r += x.v; x.v = Math.round(x.v * .55); x.th-- }); g.roy = g.roy.filter(x => x.th > 0 && x.v > 5e4); if (r) { INTI.terima(r, 'Royalti karya', 'hobi'); t.push(`Royalti dari karyaku ${rp(r)}.`) }
    Object.entries(g.org).forEach(([k, L]) => L.forEach(p => { if (!st.people.some(z => z.id === p.id)) p.age++; p.ah = cl(p.ah + (p.per === 'saing' ? R(3, 6) : 1), 0, 97); if (p.rel > 50) p.rel-- }));
    const aktif = Object.keys(g.h).filter(k => st.sk[k] >= 45).length; if (aktif) KS.fx({ hap: Math.min(3, aktif) });
  };

  const V = {};
  B.v = r => { B.fix(); const s = String(r), n = s.indexOf(':'); (V[n < 0 ? s : s.slice(0, n)] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
  const back = r => () => KS.open(() => B.v(r));
  V.hub = () => {
    const g = G(), sisa = INTI.sisa('hobi', LAT), L = Object.keys(D().hobi).sort((a, b) => B.lv(b) - B.lv(a));
    KS.sheet('Hobi', `<p class="sub">Sisa ${sisa} latihan tahun ini untuk semua hobi. Hobi yang lama ditinggalkan perlahan tumpul.</p>` + nav('galeri', 'crown', '#fde68a', 'Karya & piala', `${g.karya.length} karya · ${g.piala.length} piala`) + `<div class="sec">Pilih hobi</div>` + L.map(k => nav('h:' + k, Q(k)[1], Q(k)[2], Q(k)[0], S().age < Q(k)[3] ? `Mulai umur ${Q(k)[3]}` : `${B.gelar(B.lv(k))}${B.alat(k) ? ' · ' + Q(k)[5][B.alat(k) - 1] : ''}${g.org[k] ? ' · komunitas' : ''}`, B.lv(k) + '/100', S().age < Q(k)[3])).join(''), null, () => KS.tab('aktivitas'));
  };
  V.h = k => {
    const x = Q(k), g = G(), sisa = INTI.sisa('hobi', LAT), n = B.lv(k), al = B.alat(k), km = B.orang(k), no = !sisa || S().age < x[3];
    let h = `<div class="wcard"><b>${B.gelar(n)}</b>` + KS.wbar('Keahlian', n, '#3b82f6') + INTI.baris('Alat', al ? x[5][al - 1] : 'Seadanya') + INTI.baris('Latihan tahun ini', g.h[k].n + '×') + `</div><div class="sec">Berlatih (sisa ${sisa})</div>` + act('latih|' + k + '|0', x[1], '#bbf7d0', 'Latihan santai', 'Keahlian naik sedikit, bahagia +1', null, no) + act('latih|' + k + '|1', 'bolt', '#fde68a', 'Latihan fokus', 'Mainkan ketepatan. Makin tepat makin banyak naiknya', null, no);
    h += `<div class="sec">Kembangkan</div>` + nav('alat:' + k, 'gate', '#fed7aa', 'Alat', al < 3 ? 'Berikutnya: ' + x[5][al] : 'Sudah yang terbaik') + (x[6] ? nav('karya:' + k, 'kuas', '#fbcfe8', 'Buat ' + x[6][0].toLowerCase(), sudah('ky' + k) ? 'Sudah tahun ini' : 'Bisa dijual, dipamerkan, atau dihadiahkan', null, n < 10) : '') + nav('lomba:' + k, 'crown', '#fde68a', x[7], sudah('lb' + k) ? 'Sudah ikut tahun ini' : `Kekuatanku ${B.kuatLomba(k)}`) + nav('kom:' + k, 'heart', '#bfdbfe', 'Komunitas', km.length ? km.map(p => p.name.split(' ')[0]).join(' dan ') : 'Cari mentor dan saingan');
    KS.sheet(x[0], h, null, back('hub'));
  };
  V.alat = k => { const x = Q(k), al = B.alat(k); KS.sheet('Alat ' + x[0].toLowerCase(), `<p class="sub">Alat yang lebih baik mempercepat latihan dan menaikkan mutu karya.</p>` + x[5].map((a, i) => { const b = Math.round(hrg(D().hargaAlat[i]) * (window.BLJ && S().belanja ? BLJ.k('elek') : 1)); return act('alat|' + k + '|' + i, x[1], i < al ? '#bbf7d0' : '#fff', a, i < al ? 'Sudah punya' : i > al ? 'Beli tingkat sebelumnya dulu' : i === 2 && B.lv(k) < 40 ? 'Butuh keahlian 40' : `Latihan +${(i + 1) * 15}%`, i < al ? null : rp(b), i !== al || (i === 2 && B.lv(k) < 40) || S().money < b) }).join(''), null, back('h:' + k)) };
  V.karya = k => { const x = Q(k); if (!x[6]) return V.h(k); KS.sheet('Buat ' + x[6][0].toLowerCase(), `<p class="sub">Satu karya per hobi tiap tahun. Mutu dihitung dari keahlian, alat, dan suasana hatiku. Tema yang berulang terasa kurang segar.</p>` + x[6][1].map((t, i) => { const m = B.mutu(k, i); return act(`buat|${k}|${i}`, x[1], '#fbcfe8', `${x[6][0]} ${t}`, `Perkiraan: ${mutuT(m)[1].toLowerCase()}`, m + '/100', sudah('ky' + k) || B.lv(k) < 10) }).join(''), null, back('h:' + k)) };
  V.lomba = k => {
    const x = Q(k), kk = B.kuatLomba(k), sg = B.orang(k).find(p => p.per === 'saing');
    KS.sheet(x[7], `<p class="sub">Kekuatanku ${kk}. Ketepatan saat lomba menambah sampai 18 poin.${sg ? ` ${esc(sg.name)} (keahlian ${sg.ah}) juga ikut di tingkat yang cocok dengannya.` : ''}</p>` + D().lomba.map((l, i) => { const m = Math.max(l[1], B.lawan(k, i)); return act(`lomba|${k}|${i}`, 'crown', '#fde68a', l[0], `Lawan terkuat ${m} · ${kk + 18 < m ? 'belum sanggup' : kk >= m ? 'peluang besar' : 'butuh ketepatan'}`, 'Daftar ' + rp(hrg(l[4])), sudah('lb' + k) || S().age < (i > 1 ? 13 : x[3]) || S().money < hrg(l[4])) }).join('') + INTI.baris('Hadiah juara', D().lomba.map(l => rp(hrg(l[2]))).join(' / ')), null, back('h:' + k));
  };
  B.lawan = (k, i) => { const l = D().lomba[i], sg = B.orang(k).find(p => p.per === 'saing'); return sg && sg.ah <= l[1] + 14 && sg.ah > l[1] - 12 ? Math.max(l[1], Math.round(sg.ah * .95)) : l[1] };
  V.kom = k => { const L = B.orang(k); KS.sheet('Komunitas ' + Q(k)[0].toLowerCase(), L.length ? `<p class="sub">Mentor mempercepat belajar. Saingan membuat lomba lebih menantang.</p>` + L.map(p => nav('org:' + p.id, KS.av(p), '', p.name, `${p.per === 'saing' ? 'Saingan' : 'Mentor'} · keahlian ${p.ah} · ${p.tr}`, p.rel + '%')).join('') : `<p class="story">Aku belum kenal siapa-siapa di dunia ${Q(k)[0].toLowerCase()}.</p>` + act('gabung|' + k, 'heart', '#bbf7d0', 'Bergabung', 'Berkenalan dengan mentor dan saingan', null, S().age < Q(k)[3]), null, back('h:' + k)) };
  V.org = id => {
    const p = B.cari(id); if (!p) return V.hub(); const md = KS.relMood(p.rel), mt = p.per === 'mentor', tm = S().people.some(z => z.id === id);
    KS.sheet(p.name, `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${mt ? 'Mentor' : 'Saingan'} ${Q(p.hk)[0].toLowerCase()} · ${p.age} tahun · keahlian ${p.ah}</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` + INTI.html('profil', p) + (p.mem && p.mem.length ? `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('') : '') + `<div class="sec">Aksi</div>` + act('bareng|' + id, Q(p.hk)[1], '#bbf7d0', 'Latihan bareng', mt ? `Keahlian +${B.ajar(p)} · hubungan +4` : 'Keahlian kami berdua naik · hubungan +5', null, sudah('br' + id)) + act('sapa|' + id, 'phone', '#bfdbfe', 'Mengobrol', 'Hubungan +3', null, sudah('sp' + id)) + KS.item('hdhPilih', id, 'heart', '#fbcfe8', 'Beri hadiah', 'Pilih sesuai seleranya') + act('teman|' + id, 'jabat', '#fde68a', 'Jadikan teman', tm ? 'Sudah berteman' : 'Butuh hubungan 70', null, tm || p.rel < 70), null, back('kom:' + p.hk));
  };
  B.ajar = p => Math.max(1, Math.round(Math.max(0, p.ah - B.lv(p.hk)) / 12 + p.rel / 40));
  V.galeri = () => { const g = G(); KS.sheet('Karya & piala', `<div class="sec">Karya</div>` + (g.karya.length ? g.karya.map(x => nav('ky:' + x.u, Q(x.k)[1], Q(x.k)[2], x.n, `${mutuT(x.m)[1]} · umur ${x.a}${x.pjg ? ' · dipajang' : ''}`, rp(B.nilaiKarya(x)))).join('') : '<p class="story">Belum ada karya yang kusimpan.</p>') + `<div class="sec">Sedang menghasilkan royalti</div>` + (g.roy.length ? g.roy.map(x => INTI.baris(esc(x.n), rp(x.v) + '/th')).join('') : '<p class="story">Tidak ada.</p>') + `<div class="sec">Piala</div>` + (g.piala.length ? g.piala.slice(0, 12).map(x => `<p class="story"><b>Umur ${x.a}</b> · ${esc(x.t)}</p>`).join('') : '<p class="story">Lemari piala masih kosong.</p>'), null, back('hub')) };
  V.ky = u => {
    const x = G().karya.find(z => z.u === u); if (!x) return V.galeri(); const v = B.nilaiKarya(x), roy = /write|music|code/.test(x.k), sos = window.SOS && S().sosmed && S().sosmed.akun, org = S().people.filter(p => p.alive).sort((a, b) => b.rel - a.rel).slice(0, 4);
    KS.sheet(x.n, `<div class="wcard"><b>${esc(x.n)}</b>` + KS.wbar('Mutu', x.m, '#a855f7') + INTI.baris('Dibuat', 'umur ' + x.a) + INTI.baris('Nilai', rp(v)) + `</div>` + act('jual|' + u, 'money', '#bbf7d0', roy ? 'Terbitkan' : 'Jual', roy ? 'Royalti dibayar sekarang dan 4 tahun berikutnya' : 'Uang langsung diterima', rp(roy ? Math.round(v * .5) : v)) + act('pajang|' + u, 'house', x.pjg ? '#fde68a' : '#fff', x.pjg ? 'Turunkan dari pajangan' : 'Pajang di rumah', 'Bahagia +2 saat pertama dipajang') + act('unggah|' + u, 'phone', '#bfdbfe', 'Pamerkan di Kabarin', !sos ? 'Belum punya akun Kabarin' : x.ung ? 'Sudah dipamerkan' : 'Pengikut bertambah sesuai mutu', null, !sos || !!x.ung) + `<div class="sec">Hadiahkan kepada</div>` + org.map(p => act(`beri|${u}|${p.id}`, KS.av(p), '', p.name, `${p.type} · hubungan +${Math.round(4 + x.m / 9)}`)).join(''), null, back('galeri'));
  };

  const latihNaik = (k, m) => { const mt = B.orang(k).find(p => p.per === 'mentor'), n = B.lv(k), d = Math.max(1, Math.round(2.6 * m * (1 + B.alat(k) * .15) * (1 + S().sma / 400) * (mt && mt.rel >= 55 ? 1.15 : 1) * (1 - n / 125))); S().sk[k] = Math.min(100, n + d); return [n, S().sk[k], d] };
  B.a = {
    latih(k, f) {
      const x = Q(k); if (S().age < x[3] || !INTI.kuota('hobi', LAT, 'Jatah latihan tahun ini habis')) return; G().h[k].n++;
      const sel = m => { const [a, b, d] = latihNaik(k, m), e = {}; Object.entries(x[4]).forEach(([q, v]) => { e[q] = q === 'sma' && S().sma >= 90 ? 0 : v }); if (!+f) e.hap = (e.hap || 0) + 1; KS.fx(e); res(x[1], x[2], `Aku berlatih ${x[0].toLowerCase()}. Keahlian ${a} → ${b}.` + (B.gelar(a) !== B.gelar(b) ? ` Sekarang aku ${B.gelar(b).toLowerCase()}!` : d >= 4 ? ' Latihan yang luar biasa produktif.' : '')) };
      if (+f) INTI.tepat({ judul: 'Latihan ' + x[0].toLowerCase(), n: 3, lebar: 16 + B.lv(k) / 6, kec: 1 + B.lv(k) / 160, akhir: s => sel(.5 + s * .33) }); else sel(.75);
    },
    alat(k, i) { const g = G(), x = Q(k); i = +i; if (i !== g.h[k].alat || (i === 2 && B.lv(k) < 40)) return; const b = Math.round(hrg(D().hargaAlat[i]) * (window.BLJ && S().belanja ? BLJ.k('elek') : 1)); if (b && !INTI.bayar(b, x[5][i], 'hobi')) return; g.h[k].alat = i + 1; res('gate', '#fed7aa', `${x[5][i]} jadi milikku. Latihan ${x[0].toLowerCase()} terasa berbeda.`) },
    buat(k, i) { const x = Q(k), g = G(); if (!x[6] || sudah('ky' + k) || B.lv(k) < 10) return; tandai('ky' + k); const m = B.mutu(k, +i), n = `${x[6][0]} ${x[6][1][+i]}`, no = (g.no = (g.no || 0) + 1); const w = { u: uid(), k, tema: +i, n: `${n} #${no}`, m, a: S().age }; g.karya.unshift(w); g.karya.length = Math.min(24, g.karya.length); S().sk[k] = Math.min(100, B.lv(k) + 1); KS.fx({ hap: m >= 65 ? 5 : 2 }); if (m >= 85) S().best = 1; KS.setLast(() => B.v('ky:' + w.u)); res(x[1], x[2], `${w.n} selesai! Mutunya ${mutuT(m)[1].toLowerCase()} (${m}/100).${m >= 85 ? ' Aku tidak percaya ini buatanku sendiri.' : ''}`) },
    jual(u) { const g = G(), x = g.karya.find(z => z.u === u); if (!x) return; const v = B.nilaiKarya(x); g.karya = g.karya.filter(z => z !== x); KS.setLast(() => B.v('galeri')); if (/write|music|code/.test(x.k)) { const a = Math.round(v * .5); INTI.terima(a, 'Terbit: ' + x.n, 'hobi'); g.roy.push({ n: x.n, k: x.k, tema: x.tema, v: Math.round(v * .35), th: 4 }); KS.fx({ fame: x.m >= 85 ? 4 : x.m >= 65 ? 1 : 0 }); res('book', '#bbf7d0', `${x.n} terbit. Aku menerima ${rp(a)} di muka, dan royalti menyusul tiap tahun.`) } else { INTI.terima(v, 'Jual ' + x.n, 'hobi'); KS.fx({ fame: x.m >= 85 ? 2 : 0 }); res('money', '#bbf7d0', `${x.n} terjual ${rp(v)}. Seseorang menyukai buatanku sampai mau membayarnya.`) } },
    pajang(u) { const x = G().karya.find(z => z.u === u); if (!x) return; if (!x.pjg && !x.p1) { x.p1 = 1; KS.fx({ hap: 2 }) } x.pjg = x.pjg ? 0 : 1; KS.save(); KS.toast(x.pjg ? 'Dipajang di rumah' : 'Diturunkan') },
    unggah(u) { const x = G().karya.find(z => z.u === u), q = S().sosmed; if (!x || x.ung || !q || !q.akun) return; x.ung = 1; const n = Math.round((10 + q.fol * .03) * x.m / 50); q.fol += n; res('phone', '#bfdbfe', `${x.n} kupamerkan di Kabarin. ${n.toLocaleString('id-ID')} orang mulai mengikutiku karena karya ini.`) },
    beri(u, id) { const g = G(), x = g.karya.find(z => z.u === u), p = S().people.find(z => z.id === id); if (!x || !p || !p.alive) return; g.karya = g.karya.filter(z => z !== x); const suka = Q(x.k)[8].includes(p.hobi); p.rel = cl(p.rel + Math.round(4 + x.m / 9) + (suka ? 5 : 0)); if (p.jj) p.jj.b += 2; KS.mem(p, `Kuberi karyaku: ${x.n}`); KS.setLast(() => B.v('galeri')); res(KS.av(p), '#fbcfe8', `"Kamu membuat ini sendiri?" ${p.name} memegangnya hati-hati.${suka ? ' Dia juga mencintai hobi ini, jadi dia sangat terharu.' : ''}`) },
    lomba(k, i) {
      const x = Q(k), g = G(), l = D().lomba[+i]; if (sudah('lb' + k) || S().age < (+i > 1 ? 13 : x[3]) || !INTI.bayar(hrg(l[4]), 'Daftar ' + x[7].toLowerCase(), 'hobi')) return; tandai('lb' + k); const lw = B.lawan(k, +i), sg = B.orang(k).find(p => p.per === 'saing'), ada = sg && lw > l[1];
      INTI.tepat({ judul: `${x[7]} · ${l[0].toLowerCase()}`, n: 3, lebar: 15 + B.lv(k) / 7, kec: 1 + (+i) * .15, akhir: s => {
        const me = B.kuatLomba(k) + s * 6, p = me >= lw ? 1 : me >= lw - 10 ? 2 : me >= lw - 20 ? 3 : 0, h = p ? Math.round(hrg(l[2]) * [0, 1, .4, .2][p]) : 0; if (h) INTI.terima(h, `${x[7]}: juara ${p}`, 'hobi'); if (p) { g.piala.unshift({ a: S().age, t: `Juara ${p} ${x[7]} ${l[0].toLowerCase()}` }); g.piala.length = Math.min(30, g.piala.length) } KS.fx({ hap: p === 1 ? 9 : p ? 4 : -3, fame: p === 1 ? l[3] : 0 }); S().sk[k] = Math.min(100, B.lv(k) + 2);
        if (ada) { sg.rel = cl(sg.rel + (p === 1 ? 1 : 3)); KS.mem(sg, p === 1 ? 'Kukalahkan di ' + x[7].toLowerCase() : 'Mengalahkanku di ' + x[7].toLowerCase()) }
        res('crown', p === 1 ? '#fde68a' : p ? '#bfdbfe' : '#e5e7eb', p === 1 ? `Nilaiku ${me} melawan ${lw}. JUARA 1!${ada ? ` ${sg.name} menjabat tanganku. "Lain kali aku yang menang."` : ''} Hadiahnya ${rp(h)}.` : p ? `Nilaiku ${me} melawan ${lw}. Juara ${p}, hadiah ${rp(h)}.` : `Nilaiku ${me}, juaranya ${lw}. Aku pulang tanpa piala, tapi belajar banyak.`);
      } });
    },
    gabung(k) { const g = G(); if (g.org[k] || S().age < Q(k)[3]) return; g.org[k] = [['mentor', R(28, 60), Math.min(97, 60 + R(0, 25)), 45], ['saing', Math.max(8, S().age + R(-3, 4)), Math.min(90, Math.max(15, B.lv(k) + R(3, 12))), 38]].map(([per, um, ah, rel]) => { const x = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Komunitas', x, um, { rel }); p.name = ch(KS.NM[x]) + ' ' + ch(KS.SUR); p.per = per; p.ah = ah; p.hk = k; p.kerja = (per === 'mentor' ? 'Mentor ' : 'Saingan ') + Q(k)[0].toLowerCase(); p.hobi = Q(k)[8][0]; return p }); const [m, s] = g.org[k]; res(KS.av(m), '#bbf7d0', `${m.name} menyambutku dan langsung menunjukkan dasar-dasarnya. Di sudut ruangan, ${s.name} mengamatiku dengan tatapan menantang.`) },
    bareng(id) { const p = B.cari(id); if (!p || sudah('br' + id)) return; tandai('br' + id); const k = p.hk, mt = p.per === 'mentor', d = mt ? B.ajar(p) : 3; S().sk[k] = Math.min(100, B.lv(k) + d); G().h[k].n++; if (!mt) p.ah = cl(p.ah + 1, 0, 97); p.rel = cl(p.rel + (mt ? 4 : 5)); KS.fx({ hap: 2 }); KS.mem(p, 'Berlatih bersamaku'); res(KS.av(p), '#bbf7d0', ch(D().kabar).replace('{n}', p.name) + ` Keahlian +${d}.`) },
    sapa(id) { const p = B.cari(id); if (!p || sudah('sp' + id)) return; tandai('sp' + id); p.rel = cl(p.rel + 3); res(KS.av(p), '#bfdbfe', `Aku mengobrol dengan ${p.name} soal ${Q(p.hk)[0].toLowerCase()}.` + INTI.pelajari(p)) },
    teman(id) { const p = B.cari(id); if (!p || p.rel < 70 || S().people.some(z => z.id === id)) return; const q = KS.person('Teman', p.g, p.age, { rel: p.rel, name: p.name, skin: p.skin, hair: p.hair, tr: p.tr, hobi: p.hobi, suka: p.suka, benci: p.benci, tahu: (p.tahu || []).slice(), kenal: p.kenal }); q.id = id; S().people.push(q); const L = G().org[p.hk]; q.per = p.per; q.ah = p.ah; q.hk = p.hk; q.kerja = p.kerja; q.mem = p.mem; L[L.indexOf(p)] = q; q.type = 'Teman'; KS.mem(q, 'Berteman lewat hobi yang sama'); res(KS.av(q), '#fde68a', `${q.name} kini temanku, bukan hanya kenalan sesama hobi.`) }
  };
  return B;
})();

INTI.daftar({
  id: 'hobi', dunia: 'fana', norm() { HBI.fix() }, tahun(t) { HBI.tahun(t) },
  aktivitas(a) { if (a < 6) return ''; HBI.fix(); const k = Object.keys(DATA.hobi.hobi).sort((x, y) => HBI.lv(y) - HBI.lv(x))[0]; return `<div class="sec">Hobi</div>` + KS.item('hbi', 'hub', 'dice', '#fde68a', 'Hobi & karya', HBI.lv(k) ? `${DATA.hobi.hobi[k][0]}: ${HBI.gelar(HBI.lv(k)).toLowerCase()} · ${KS.S.hobi.karya.length} karya` : '11 hobi, komunitas, dan lomba', null, false, true) },
  cari(id) { return HBI.cari(id) },
  bukaOrang(id) { if (!HBI.cari(id) || KS.S.people.some(p => p.id === id)) return false; KS.open(() => HBI.v('org:' + id)); return true },
  act: { hbi: r => KS.open(() => HBI.v(r)), ho: v => { const [a, ...x] = v.split('|'); HBI.a[a] && HBI.a[a](...x) } }
});
