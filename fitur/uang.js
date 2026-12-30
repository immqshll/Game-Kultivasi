/* ============================================================
   KEUANGAN
   Menu: Aset > Keuangan > Tabungan & deposito / Pinjaman / Kartu kredit / Saham / Reksa dana & emas / Pajak / Gaya hidup / Buku kas / Orang (RM bank, pialang, rentenir)
   Uang tunai tetap S.money, reksa dana memakai S.inv lama. Data lain di S.uang.
   Data: data/uang.js
   ============================================================ */
window.UANG = (function () {
  const U = {}, D = () => DATA.uang;
  const S = () => KS.S, G = () => KS.S.uang;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('uang', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('ug', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => KS.done(ic, bg, t);
  const sudah = k => !!S().done['g:' + k];
  const sekali = k => { if (S().done['g:' + k]) { KS.toast('Sudah dilakukan tahun ini'); return false } S().done['g:' + k] = 1; return true };
  const pc = (x, d) => (Math.round(x * 1000) / 10).toFixed(d == null ? 1 : d).replace('.', ',') + '%';
  const ep = () => KS.eco().price, ph = () => KS.eco().ph;
  const bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };

  /* ---------- data & migrasi ---------- */
  const nm = g => ch(KS.NM[g]) + ' ' + ch(KS.SUR);
  const npc = (type, kerja, rel) => { const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru(type, g, R(28, 58), { out: 'work', rel }); p.name = nm(g); p.kerja = kerja; p.ug = 1; return p };
  U.fix = () => {
    const st = S(); if (!st) return;
    if (!st.uang) st.uang = {};
    const g = st.uang;
    if (g.tab == null) g.tab = 0; if (!g.dep) g.dep = []; if (!g.pin) g.pin = []; if (!g.kk) g.kk = { aktif: 0, limit: 0, tagihan: 0, talang: 1 };
    if (st.world === 'abadi' && (g.pin.length || g.kk.tagihan || g.kk.aktif)) { g.pin = []; g.kk.tagihan = 0; g.kk.aktif = 0 } // utang dunia fana ditinggalkan saat naik
    if (g.skor == null) g.skor = st.money < 0 ? 520 : 600; if (!g.sh) g.sh = {}; if (!g.ps) g.ps = {};
    D().saham.forEach(s => { if (!g.ps[s[0]]) g.ps[s[0]] = { h: Math.round(s[3] * ep() / 5) * 5, hist: [], mom: (INTI.acak('mom' + s[0] + st.age)() * 2 - 1) * s[4] } });
    if (!g.emas) g.emas = { g: 0, h: Math.round(D().emas * ep()) };
    if (g.gaya == null) g.gaya = 1; if (!g.pajak) g.pajak = []; if (!g.cur) g.cur = {}; if (!g.nw) g.nw = []; if (!g.org) g.org = {};
    if (!g.org.rm) g.org.rm = npc('Petugas Bank', 'Relationship Manager ' + D().bank, 50);
    if (!g.org.pl) g.org.pl = npc('Pialang', 'Pialang saham', 45);
    if (!g.org.rt) g.org.rt = npc('Rentenir', 'Rentenir', 30);
  };
  U.orang = k => G().org[k];
  U.cari = id => { const g = S() && S().uang; if (!g || !g.org) return null; return Object.values(g.org).find(p => p.id === id) || null };

  /* ---------- angka ---------- */
  U.gaji = () => S().job ? S().job.s * KS.CTRY[S().country][1] : 0;
  U.endorse = () => S().fame >= 50 && S().age >= 16 ? S().fame * 3e6 : 0;
  U.labaUsaha = () => { const b = S().biz, l = b && b.hist && b.hist[b.hist.length - 1]; return l && l.laba > 0 ? l.laba : 0 };
  U.hasil = () => U.gaji() + U.endorse() + (S().retired || 0) + U.labaUsaha() + (S().pol != null && KS.POL ? KS.POL[S().pol][3] : 0);
  U.kenaPajak = () => U.gaji() + U.endorse() + (S().pol != null && KS.POL ? KS.POL[S().pol][3] : 0);
  U.pajak = dasar => {
    const P = D().pajak, e = ep(); let x = Math.max(0, dasar - P.ptkp * e), bawah = 0, t = 0;
    for (const [atas, r] of P.lapis) { const a = atas * e, porsi = Math.min(x, a) - bawah; if (porsi <= 0) break; t += porsi * r; bawah = a }
    return Math.round(t);
  };
  U.cicTotal = () => G().pin.reduce((a, p) => a + p.cic, 0);
  U.utang = () => G().pin.reduce((a, p) => a + p.sisa, 0) + G().kk.tagihan + Math.max(0, -S().money);
  U.nilaiSaham = () => Object.entries(G().sh).reduce((a, [k, v]) => a + v.lot * 100 * G().ps[k].h, 0);
  U.nilaiDep = () => G().dep.reduce((a, d) => a + d.j, 0);
  U.kekayaan = () => {
    const st = S(), g = G();
    return Math.round(st.money + g.tab + U.nilaiDep() + st.inv + U.nilaiSaham() + g.emas.g * g.emas.h + st.assets.reduce((a, x) => a + x.val, 0) + (st.biz ? st.biz.val || 0 : 0) + (window.LLG ? LLG.nilai() : 0) - g.pin.reduce((a, p) => a + p.sisa, 0) - g.kk.tagihan);
  };
  U.gradeSkor = s => s >= 750 ? ['Sangat baik', '#22c55e'] : s >= 650 ? ['Baik', '#3b82f6'] : s >= 500 ? ['Cukup', '#d4a017'] : ['Buruk', '#ef4444'];
  U.bungaTab = () => D().bungaTab[ph()] || .03;
  U.bunga = k => {
    const L = D().pinjaman.find(x => x[0] === k); if (k === 'keluarga') return 0; if (k === 'rentenir') return L[2];
    return Math.max(.03, L[2] + Math.max(0, 700 - G().skor) / 5000 - (U.orang('rm').rel >= 60 ? .01 : 0) + [-.01, 0, .01, .02][ph()]);
  };
  U.cicilan = (P, r, n) => Math.round(r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n);
  U.ruangCicil = () => Math.max(0, U.hasil() * .4 - U.cicTotal());
  // plafon maksimal pinjaman bank sesuai skor, penghasilan dan rasio cicilan
  U.plafon = k => {
    const L = D().pinjaman.find(x => x[0] === k), r = U.bunga(k), n = L[3], ruang = U.ruangCicil();
    const dasar = k === 'usaha' ? U.labaUsaha() + U.gaji() : U.hasil();
    const dariCicil = r ? ruang * (1 - Math.pow(1 + r, -n)) / r : ruang * n;
    return Math.max(0, bulat(Math.min(dasar * L[5], dariCicil)));
  };
  U.syaratBank = k => {
    const L = D().pinjaman.find(x => x[0] === k), w = [];
    if (S().age < 21) w.push('umur 21'); if (G().skor < L[4]) w.push(`skor kredit ${L[4]} (punyaku ${G().skor})`);
    if (k === 'usaha' && !U.labaUsaha()) w.push('usaha yang untung tahun lalu');
    if (k !== 'usaha' && U.hasil() <= 0) w.push('penghasilan tetap');
    if (G().pin.some(p => p.k === k && k !== 'kpr')) w.push('pinjaman sejenis masih berjalan');
    if (U.ruangCicil() <= 0) w.push('cicilan sudah 40% penghasilan');
    return w;
  };
  U.keluarga = () => S().people.filter(p => p.alive && ['Ayah', 'Ibu', 'Kakak', 'Adik', 'Kakek', 'Nenek', 'Paman', 'Bibi'].includes(p.type) && p.age >= 20 && !p.imm);
  U.batasKel = p => Math.round(20e6 * ([.5, 1, 3, 10][S().fam] || 1) * ep() * (p.rel / 70));
  U.prospek = k => { const s = D().saham.find(x => x[0] === k), g = G().ps[k], e = s[5] + U.efekSektor(s[2]) + g.mom; return D().prospek.find(x => e >= x[0]) };
  U.efekSektor = sek => sek === 'roh' ? (50 - (KS.eco().herb || 50)) / 200 : (D().sektor[sek][ph()] || 0);

  // autodebet: pakai uang tunai dulu, lalu tabungan. Mengembalikan true kalau cukup.
  U.debet = (v, ket, kat, paksa) => {
    const st = S(), g = G(), ada = Math.max(0, st.money) + Math.max(0, g.tab);
    if (ada < v && !paksa) return false;
    const dariTunai = Math.min(v, Math.max(0, st.money)), dariTab = Math.min(v - dariTunai, Math.max(0, g.tab));
    st.money -= v - dariTab; g.tab -= dariTab; INTI.catat(-v, ket + (dariTab ? ' (autodebet tabungan)' : ''), kat); return true;
  };
  U.dana = () => Math.max(0, S().money) + Math.max(0, G().tab);
  /* ---------- akhir tahun ---------- */
  U.tahun = t => {
    U.fix(); const st = S(), g = G(), skor0 = g.skor, abadi = st.world === 'abadi';
    // pajak penghasilan
    if (!abadi && st.age >= 18) {
      const dasar = g.cur.dasar != null ? g.cur.dasar : U.kenaPajak(), pj = U.pajak(dasar);
      if (pj > 0) {
        const sp = g.cur.spt; let bayar = pj, ket;
        if (!sp) { bayar = Math.round(pj * 1.1); ket = 'tidak lapor SPT, kena denda 10%'; g.skor -= 10 }
        else if (sp === 'kecil') {
          const curiga = st.karma < 50 || st.fame >= 40 || U.kekayaan() > dasar * 10;
          if (curiga) { bayar = pj * 2; ket = 'kantor pajak mengaudit dan menemukan laporan yang dikecilkan! Denda 2×'; KS.fx({ karma: -5, hap: -6 }); g.skor -= 30 }
          else { bayar = Math.round(pj * .5); ket = 'laporan dikecilkan dan lolos (untuk sekarang)'; KS.fx({ karma: -3 }) }
        } else { ket = 'lapor jujur tepat waktu'; g.skor += 3 }
        U.debet(bayar, 'Pajak penghasilan', 'pajak', true);
        g.pajak.push({ a: st.age, dasar, pj, bayar, mode: sp || '-' }); if (g.pajak.length > 30) g.pajak.shift();
        t.push(`Pajak penghasilan ${rp(bayar)} (${ket}).`);
      }
    }
    // kartu kredit: bayar tagihan tahun lalu, lalu talangi kekurangan uang
    const kk = g.kk;
    if (kk.aktif && kk.tagihan > 0) {
      const min = Math.round(kk.tagihan * D().kartu.minimal);
      if (U.debet(kk.tagihan, 'Lunasi tagihan kartu kredit', 'utang')) { t.push(`Tagihan kartu kredit ${rp(kk.tagihan)} lunas.`); kk.tagihan = 0; g.skor += 5 }
      else if (U.debet(min, 'Bayar minimum kartu kredit', 'utang')) { kk.tagihan = Math.round((kk.tagihan - min) * (1 + D().kartu.bunga)); t.push(`Aku hanya bayar minimum kartu kredit. Sisa tagihan berbunga jadi ${rp(kk.tagihan)}.`); g.skor -= 5 }
      else { kk.tagihan = Math.round(kk.tagihan * (1 + D().kartu.bunga + .05)); g.skor -= 40; t.push(`Tagihan kartu kredit tidak terbayar! Kena denda, tagihan jadi ${rp(kk.tagihan)}.`) }
    }
    if (kk.aktif && kk.talang && st.money < 0) { const x = Math.min(kk.limit - kk.tagihan, -st.money); if (x > 0) { st.money += x; kk.tagihan += x; t.push(`Kekurangan uang ${rp(x)} ditalangi kartu kredit.`) } }
    // pinjaman
    const lunas = [];
    g.pin.forEach(p => {
      p.sisa = Math.round(p.sisa * (1 + p.r)); const bayar = Math.min(p.cic, p.sisa);
      if (U.debet(bayar, 'Cicilan ' + p.n, 'utang')) {
        p.sisa -= bayar; p.sisaTh--; if (p.sisa < 1000) p.sisa = 0;
        if (p.k === 'keluarga') { const o = st.people.find(x => x.id === p.dari); if (o) o.rel = cl(o.rel + 2) }
        if (p.sisa <= 0) { lunas.push(p); g.skor += p.k === 'rentenir' || p.k === 'keluarga' ? 0 : 15 } else if (p.sisaTh <= 0) p.cic = p.sisa;
      } else {
        p.telat++; p.sisa += Math.round(p.cic * .05);
        if (p.k === 'keluarga') { const o = st.people.find(x => x.id === p.dari); if (o) { o.rel = cl(o.rel - 10); KS.mem(o, 'Kecewa aku telat bayar utang') } t.push(`Aku telat bayar utang ke keluarga. Hubungan jadi renggang.`) }
        else if (p.k === 'rentenir') { p.sisa = Math.round(p.sisa * 1.2); KS.fx({ hap: -10, hea: -3 }); t.push(`Penagih utang rentenir datang ke rumah dan membuat keributan! Utang jadi ${rp(p.sisa)}.`) }
        else { g.skor -= 40; t.push(`Cicilan ${p.n} telat (${p.telat}×). Skor kredit turun.`) }
        if (p.telat >= 3 && p.aset) {
          const i = st.assets.findIndex(a => a.kpr === p.id); if (i >= 0) { const a = st.assets.splice(i, 1)[0], sisaLelang = Math.max(0, Math.round(a.val * .7) - p.sisa); if (sisaLelang) INTI.terima(sisaLelang, 'Sisa hasil lelang ' + a.n, 'aset'); t.push(`${a.n} disita bank karena cicilan macet!` + (sisaLelang ? ` Setelah dilelang, aku menerima sisa ${rp(sisaLelang)}.` : '')); KS.fx({ hap: -15 }) }
          lunas.push(p); g.skor -= 100;
        } else if (p.telat >= 3 && (p.k === 'kta' || p.k === 'usaha' || p.k === 'toko')) { const ambil = Math.min(p.sisa, Math.max(0, g.tab)); g.tab -= ambil; p.sisa -= ambil; KS.fx({ hap: -8 }); t.push(ambil ? `Debt collector datang. Tabunganku ${rp(ambil)} dipotong untuk utang.` : 'Debt collector datang menagih ke rumah. Malu sekali.'); p.telat = 0 }
      }
    });
    g.pin = g.pin.filter(p => !lunas.includes(p) && p.sisa >= 1000);
    lunas.filter(p => p.sisa <= 0).forEach(p => t.push(`${p.n} lunas!`));
    // tabungan & deposito
    if (g.tab > 0) { const b = Math.round(g.tab * U.bungaTab()); g.tab += b; INTI.catat(b, 'Bunga tabungan', 'investasi') }
    g.dep.forEach(d => { d.sisa--; d.j = Math.round(d.j * (1 + d.r)) });
    const cair = g.dep.filter(d => d.sisa <= 0); cair.forEach(d => { g.tab += d.j; t.push(`Deposito ${d.th} tahun cair ${rp(d.j)} ke tabungan.`) }); g.dep = g.dep.filter(d => d.sisa > 0);
    // pasar saham
    let rata = 0, div = 0;
    D().saham.forEach(s => {
      const p = g.ps[s[0]], ch0 = s[5] + U.efekSektor(s[2]) + p.mom + (Math.random() * 2 - 1) * s[4] / 4;
      p.h = Math.max(50, Math.round(p.h * (1 + ch0) / 5) * 5); p.hist.push(Math.round(ch0 * 1000) / 10); if (p.hist.length > 8) p.hist.shift(); rata += ch0;
      const own = g.sh[s[0]]; if (own && own.lot) div += own.lot * 100 * p.h * s[6];
      p.mom = (INTI.acak('mom' + s[0] + st.age)() * 2 - 1) * s[4];
    });
    rata /= D().saham.length;
    if (div > 0) { div = Math.round(div); INTI.terima(div, 'Dividen saham', 'investasi'); t.push(`Dividen saham ${rp(div)}.`) }
    if (st.inv > 0) { const r = rata * .5 + .03; const d = Math.round(st.inv * r); st.inv += d; t.push(`Reksa dana ${r >= 0 ? 'naik' : 'turun'} ${pc(Math.abs(r))}. Nilainya kini ${rp(st.inv)}.`) }
    g.emas.h = Math.round(g.emas.h * (1 + .04 + [-.03, 0, .04, .1][ph()] + (Math.random() * 2 - 1) * .03));
    // gaya hidup
    if (st.age >= 18 && !abadi) { const gy = D().gaya[g.gaya]; KS.fx({ hap: gy[2], hea: gy[3], fame: g.gaya === 3 ? 1 : 0 }) }
    // skor kredit
    if (st.money < 0) { g.skor -= 20; t.push('Uangku minus di akhir tahun. Skor kredit turun.') }
    g.skor = Math.round(cl(g.skor + (650 - g.skor) * .04, 300, 850));
    if (Math.abs(g.skor - skor0) >= 20) t.push(`Skor kredit ${g.skor > skor0 ? 'naik' : 'turun'} ke ${g.skor} (${U.gradeSkor(g.skor)[0]}).`);
    g.nw.push({ a: st.age, v: U.kekayaan() }); if (g.nw.length > 40) g.nw.shift();
    g.cur = {};
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  U.v = r => { U.fix(); const [a, x] = String(r).split(':'); (V[a] || V.hub)(x) };
  const back = r => () => KS.open(() => U.v(r));
  const jml = (base, list) => list.map(f => bulat(base * f)).filter((v, i, a) => v > 0 && a.indexOf(v) === i);

  V.hub = () => {
    const st = S(), g = G(), gr = U.gradeSkor(g.skor), nw = g.nw[g.nw.length - 1];
    const masuk = st.buku.filter(x => x.a === st.age && x.n > 0).reduce((a, x) => a + x.n, 0), keluar = st.buku.filter(x => x.a === st.age && x.n < 0).reduce((a, x) => a - x.n, 0);
    let h = `<div class="wcard"><b>Kekayaan bersih ${rp(U.kekayaan())}</b><p class="sub">${nw ? `Tahun lalu ${rp(nw.v)}` : 'Belum ada catatan tahunan'} · uang tunai ${rp(st.money)}</p>` +
      KS.wbar(`Skor kredit <span style="color:${gr[1]}">${gr[0]}</span>`, Math.round((g.skor - 300) / 5.5), gr[1]) +
      INTI.baris('Skor kredit', g.skor) + INTI.baris('Penghasilan per tahun', rp(U.hasil())) + INTI.baris('Total utang', rp(U.utang())) + INTI.baris('Cicilan per tahun', rp(U.cicTotal())) +
      INTI.baris('Arus kas tercatat tahun ini', `+${rp(masuk)} / −${rp(keluar)}`) + `</div>`;
    h += `<div class="sec">Bank</div>` + nav('tab', 'money', '#bbf7d0', 'Tabungan & deposito', `Tabungan ${rp(g.tab)} · deposito ${rp(U.nilaiDep())} · bunga ${pc(U.bungaTab())}/th`) +
      nav('pin', 'scroll', '#fde68a', 'Pinjaman', g.pin.length ? `${g.pin.length} pinjaman · sisa ${rp(g.pin.reduce((a, p) => a + p.sisa, 0))}` : 'Tidak ada pinjaman') +
      nav('kk', 'ring', '#ddd6fe', 'Kartu kredit', g.kk.aktif ? `Limit ${rp(g.kk.limit)} · tagihan ${rp(g.kk.tagihan)}` : 'Belum punya');
    h += `<div class="sec">Investasi</div>` + nav('saham', 'chart', '#bfdbfe', 'Saham', `${Object.values(g.sh).filter(x => x.lot).length} saham · nilai ${rp(U.nilaiSaham())}`) +
      nav('reksa', 'bars', '#bbf7d0', 'Reksa dana & emas', `Reksa dana ${rp(st.inv)} · emas ${g.emas.g} gram`);
    h += `<div class="sec">Kewajiban & kebiasaan</div>` + nav('pajak', 'temple', '#e5e7eb', 'Pajak penghasilan', g.cur.spt ? `SPT tahun ini: ${g.cur.spt === 'jujur' ? 'lapor jujur' : 'dikecilkan'}` : `Perkiraan pajak tahun ini ${rp(U.pajak(U.kenaPajak()))} · belum lapor SPT`, null, false, !g.cur.spt && U.pajak(U.kenaPajak()) > 0) +
      nav('gaya', 'jubah', '#fde68a', 'Gaya hidup & anggaran', `${D().gaya[g.gaya][0]} · biaya hidup ×${D().gaya[g.gaya][1]}`) +
      nav('buku', 'book', '#fff', 'Buku kas', `${st.buku.length} catatan`);
    h += `<div class="sec">Orang</div>` + ['rm', 'pl', 'rt'].map(k => { const p = U.orang(k); return nav('org:' + k, KS.av(p), '', p.name, p.kerja, KS.relMood(p.rel)[0] + ' ' + p.rel + '%') }).join('');
    KS.sheet('Keuangan', h, null, () => KS.tab('aset'));
  };

  V.tab = () => {
    const st = S(), g = G(), m = Math.max(0, st.money);
    let h = `<p class="sub">Tabungan aman dan berbunga ${pc(U.bungaTab())}/tahun (ikut kondisi ekonomi). Deposito bunganya lebih besar tapi uangnya terkunci; dicairkan sebelum waktunya kena penalti 1%.</p>` + INTI.baris('Tabungan', rp(g.tab)) + INTI.baris('Uang tunai', rp(st.money));
    h += `<div class="sec">Setor ke tabungan</div>` + (m > 0 ? jml(m, [.1, .5, 1]).map(v => act('setor|' + v, 'money', '#bbf7d0', 'Setor ' + rp(Math.min(v, m)), v >= m * .99 ? 'Semua uang tunai' : '')).join('') : '<p class="story">Tidak ada uang tunai.</p>');
    h += `<div class="sec">Tarik</div>` + (g.tab > 0 ? jml(g.tab, [.25, 1]).map(v => act('tarik|' + v, 'money', '#fde68a', 'Tarik ' + rp(Math.min(v, g.tab)), '')).join('') : '<p class="story">Tabungan kosong.</p>');
    h += `<div class="sec">Buka deposito</div><p class="sub">Dari saldo tabungan.</p>` + D().deposito.map(([th, x]) => { const r = U.bungaTab() + x, v = bulat(g.tab * .5); return act(`dep|${th}|${v}`, 'hourglass', '#ddd6fe', `Deposito ${th} tahun · ${pc(r)}/th`, `Taruh ${rp(v)} (separuh tabungan) → cair ±${rp(Math.round(v * Math.pow(1 + r, th)))}`, null, v < 1e6) }).join('');
    if (g.dep.length) h += `<div class="sec">Deposito berjalan</div>` + g.dep.map((d, i) => act('cairdep|' + i, 'hourglass', '#fff', `${rp(d.j)} · ${pc(d.r)}/th`, `Sisa ${d.sisa} tahun · cairkan sekarang kena penalti 1%`, 'Cairkan')).join('');
    KS.sheet('Tabungan & deposito', h, null, back('hub'));
  };

  V.pin = () => {
    const g = G();
    let h = `<p class="sub">Cicilan dibayar otomatis tiap akhir tahun dari uang tunai. Telat bayar menurunkan skor kredit; 3× telat pada KPR berarti aset disita. Bank hanya mau memberi cicilan total maksimal 40% penghasilan.</p>` + INTI.baris('Ruang cicilan tersisa', rp(U.ruangCicil()) + '/th');
    h += `<div class="sec">Pinjaman berjalan</div>` + (g.pin.length ? g.pin.map(p => nav('pd:' + p.id, 'scroll', p.telat ? '#fecaca' : '#fde68a', p.n, `Sisa ${rp(p.sisa)} · cicilan ${rp(p.cic)}/th · bunga ${pc(p.r)} · ${Math.max(1, p.sisaTh)} tahun lagi${p.telat ? ' · telat ' + p.telat + '×' : ''}`)).join('') : '<p class="story">Tidak ada pinjaman. Bagus!</p>');
    h += `<div class="sec">Ajukan pinjaman</div>` + D().pinjaman.map(L => nav('aj:' + L[0], L[0] === 'rentenir' ? 'skull' : L[0] === 'keluarga' ? 'heart' : 'temple', L[0] === 'rentenir' ? '#fecaca' : '#bfdbfe', L[1], `${L[6]}${L[2] ? ' · bunga mulai ' + pc(L[0] === 'rentenir' ? L[2] : U.bunga(L[0])) + '/th' : ''}`)).join('');
    KS.sheet('Pinjaman', h, null, back('hub'));
  };
  V.pd = id => {
    const p = G().pin.find(x => x.id === id); if (!p) return V.pin();
    let h = `<div class="wcard"><b>${esc(p.n)}</b>` + INTI.baris('Pokok awal', rp(p.pokok)) + INTI.baris('Sisa utang', rp(p.sisa)) + INTI.baris('Bunga', pc(p.r) + '/th') + INTI.baris('Cicilan', rp(p.cic) + '/th') + INTI.baris('Sisa tenor', Math.max(1, p.sisaTh) + ' tahun') + INTI.baris('Telat bayar', p.telat + '×') + (p.aset ? INTI.baris('Jaminan', esc(p.aset)) : '') + `</div>`;
    h += `<div class="sec">Bayar lebih cepat</div>` + jml(p.sisa, [.25, .5]).map(v => act(`bayarpin|${id}|${v}`, 'money', '#bbf7d0', 'Bayar ' + rp(v), 'Mengurangi sisa utang', null, S().money < v)).join('') +
      act(`bayarpin|${id}|${p.sisa}`, 'centang', '#bbf7d0', 'Lunasi semuanya', p.k === 'kpr' || p.k === 'kta' || p.k === 'usaha' ? 'Skor kredit naik' : '', rp(p.sisa), S().money < p.sisa);
    KS.sheet(p.n, h, null, back('pin'));
  };
  V.aj = k => {
    const L = D().pinjaman.find(x => x[0] === k), g = G(); let h = `<p class="sub">${esc(L[6])}.</p>`;
    if (k === 'keluarga') {
      const kel = U.keluarga();
      h += kel.length ? kel.map(p => { const b = U.batasKel(p), aktif = g.pin.some(x => x.dari === p.id); return act(`pk|${p.id}|${b}`, KS.av(p), '', `Pinjam ke ${p.name} (${p.type})`, aktif ? 'Masih ada utang padanya' : p.rel < 60 ? 'Butuh hubungan 60' : `Maksimal ${rp(b)} · dicicil 3 tahun tanpa bunga`, rp(b), aktif || p.rel < 60) }).join('') : '<p class="story">Tidak ada keluarga dewasa yang bisa dipinjami.</p>';
    } else if (k === 'rentenir') {
      const b = bulat(50e6 * ep()), rt = U.orang('rt');
      const ada = g.pin.some(x => x.k === 'rentenir');
      h += `<p class="story">${esc(rt.name)}: "${ada ? 'Lunasi dulu utangmu yang lama, baru kita bicara lagi.' : `Butuh cepat? Tanpa syarat, tanpa ribet. Bunganya ${pc(L[2], 0)} setahun, dicicil 2 tahun.`}"</p>` + jml(b, [.2, .5, 1]).map(v => act(`pr|${v}`, 'skull', '#fecaca', 'Pinjam ' + rp(v), `Cicilan ${rp(U.cicilan(v, L[2], L[3]))}/th`, null, ada)).join('');
    } else if (k === 'kpr') {
      const w = U.syaratBank(k);
      h += w.length ? `<p class="story">Belum memenuhi syarat: ${esc(w.join(', '))}.</p>` : '';
      h += D().kprBarang.map(n => { const s = KS.SHOP.find(x => x[0] === n); if (!s) return ''; const dp = Math.round(s[1] * .2), P = s[1] - dp, kend = s[3] === 'car' || s[3] === 'motor', n2 = kend ? 5 : L[3], r = U.bunga(k) + (kend ? .01 : 0), c = U.cicilan(P, r, n2); const ok = !w.length && c <= U.ruangCicil() && S().money >= dp; return act(`kpr|${n}`, s[3], '#bbf7d0', n, `Uang muka ${rp(dp)} · cicilan ${rp(c)}/th × ${n2} th · bunga ${pc(r)}${c > U.ruangCicil() ? ' · cicilan melebihi 40% penghasilan' : ''}`, rp(s[1]), !ok) }).join('');
    } else {
      const w = U.syaratBank(k), pl = U.plafon(k), r = U.bunga(k);
      h += INTI.baris('Bunga untukku', pc(r) + '/th') + INTI.baris('Tenor', L[3] + ' tahun') + INTI.baris('Plafon maksimal', rp(pl));
      h += w.length ? `<p class="story">Belum memenuhi syarat: ${esc(w.join(', '))}.</p>` : jml(pl, [.25, .5, 1]).map(v => act(`pb|${k}|${v}`, 'temple', '#bfdbfe', 'Ajukan ' + rp(v), `Cicilan ${rp(U.cicilan(v, r, L[3]))}/th`)).join('');
      h += `<p class="story">Skor kredit dan hubungan dengan Relationship Manager memengaruhi bunga.</p>`;
    }
    KS.sheet(L[1], h, null, back('pin'));
  };

  V.kk = () => {
    const g = G(), kk = g.kk, lim = bulat(Math.max(U.gaji(), U.hasil()) / 12 * D().kartu.limit);
    let h = `<p class="sub">Kartu kredit menalangi kalau uang tunaiku minus di akhir tahun. Tagihan dibayar tahun berikutnya: lunas penuh menaikkan skor, bayar minimum (10%) membuat sisanya berbunga ${pc(D().kartu.bunga, 0)}.</p>`;
    if (!kk.aktif) h += act('kkbuat', 'ring', '#ddd6fe', 'Ajukan kartu kredit', `Butuh skor ${D().kartu.skor} & penghasilan · limit ±${rp(lim)}`, null, g.skor < D().kartu.skor || !U.hasil() || S().age < 21);
    else {
      h += INTI.baris('Limit', rp(kk.limit)) + INTI.baris('Tagihan', rp(kk.tagihan)) + INTI.baris('Sisa limit', rp(kk.limit - kk.tagihan));
      h += `<div class="sec">Atur</div>` + act('kktalang', 'bolt', '#fde68a', kk.talang ? 'Talangan otomatis: AKTIF' : 'Talangan otomatis: MATI', 'Ketuk untuk mengubah') +
        (kk.tagihan ? act('kkbayar', 'money', '#bbf7d0', 'Lunasi tagihan sekarang', '', rp(kk.tagihan), S().money < kk.tagihan) : '') +
        act('kktarik', 'money', '#fecaca', 'Tarik tunai', `Ambil sampai sisa limit · biaya 5% · skor −5`, rp(Math.max(0, bulat((kk.limit - kk.tagihan) * .5))), kk.limit - kk.tagihan < 1e5 || sudah('kktarik')) +
        act('kktutup', 'skull', '#e5e7eb', 'Tutup kartu', 'Tagihan harus lunas', null, kk.tagihan > 0);
    }
    KS.sheet('Kartu kredit', h, null, back('hub'));
  };

  V.saham = () => {
    const g = G();
    let h = `<p class="sub">Harga bergerak tiap akhir tahun: pertumbuhan perusahaan + kondisi sektor di fase ekonomi sekarang + prospek perusahaan tahun ini + sedikit kejutan. Prospek bisa dilihat lewat analisis atau tips pialang. 1 lot = 100 lembar.</p>` + INTI.baris('Nilai portofolio', rp(U.nilaiSaham())) + INTI.baris('Ekonomi', KS.ECO[ph()][0]);
    h += D().saham.map(s => { const p = g.ps[s[0]], own = g.sh[s[0]], last = p.hist[p.hist.length - 1], an = g.cur['an' + s[0]] ? U.prospek(s[0]) : null; return nav('sd:' + s[0], 'chart', own && own.lot ? '#bbf7d0' : '#fff', `${s[0]} · ${s[1]}`, `${rp(p.h)}/lembar${last != null ? ` · tahun lalu ${last >= 0 ? '+' : ''}${String(last).replace('.', ',')}%` : ''}${own && own.lot ? ` · punya ${own.lot} lot` : ''}${an ? ' · prospek ' + an[1] : ''}`) }).join('');
    KS.sheet('Saham', h, null, back('hub'));
  };
  V.sd = k => {
    const s = D().saham.find(x => x[0] === k), g = G(), p = g.ps[k], own = g.sh[k] || { lot: 0, avg: 0 }, lot = p.h * 100, an = g.cur['an' + k];
    let h = `<div class="wcard"><b>${esc(s[1])} (${k})</b><p class="sub">Sektor ${esc(D().namaSektor[s[2]])} · volatilitas ${s[4] >= .3 ? 'tinggi' : s[4] >= .18 ? 'sedang' : 'rendah'}</p>` +
      INTI.baris('Harga', rp(p.h) + '/lembar · ' + rp(lot) + '/lot') + INTI.baris('Dividen', pc(s[6]) + '/th') + INTI.baris('Pertumbuhan rata-rata', pc(s[5]) + '/th') +
      INTI.baris('Pengaruh sektor sekarang', (U.efekSektor(s[2]) >= 0 ? '+' : '') + pc(U.efekSektor(s[2]))) +
      INTI.baris('Prospek tahun ini', an ? `<span style="color:${U.prospek(k)[2]}">${U.prospek(k)[1]}</span>` : '??? (analisis dulu)') +
      INTI.baris('Riwayat', p.hist.length ? p.hist.map(x => (x >= 0 ? '+' : '') + String(x).replace('.', ',') + '%').join(' ') : '-') + `</div>`;
    if (own.lot) h += INTI.baris('Milikku', `${own.lot} lot · modal rata-rata ${rp(own.avg)}`) + INTI.baris('Untung/rugi', `${p.h >= own.avg ? '+' : '−'}${rp(Math.abs(p.h - own.avg) * own.lot * 100)}`);
    h += `<div class="sec">Analisis</div>` + act('an|' + k, 'book', '#ddd6fe', 'Beli laporan analis', 'Lihat prospek tahun ini', rp(bulat(2e6 * ep())), !!an);
    h += `<div class="sec">Beli (biaya 0,2%)</div>` + [1, 10, 100, 1000].map(n => act(`beli|${k}|${n}`, 'chart', '#bbf7d0', `Beli ${n} lot`, '', rp(Math.round(n * lot * 1.002)), S().money < n * lot * 1.002 || S().age < 17)).join('');
    if (own.lot) h += `<div class="sec">Jual (biaya 0,3%)</div>` + [1, 10, 100, own.lot].filter((n, i, a) => n <= own.lot && a.indexOf(n) === i).map(n => act(`jual|${k}|${n}`, 'money', '#fde68a', n === own.lot ? `Jual semua (${n} lot)` : `Jual ${n} lot`, '', rp(Math.round(n * lot * .997)))).join('');
    KS.sheet(k, h, null, back('saham'));
  };
  V.reksa = () => {
    const st = S(), g = G(), m = Math.max(0, st.money);
    let h = `<div class="sec">Reksa dana campuran</div><p class="sub">Dikelola manajer investasi: hasilnya separuh rata-rata pasar saham + 3%. Lebih tenang dari saham.</p>` + INTI.baris('Nilai', rp(st.inv)) +
      jml(m, [.1, .25, .5]).map(v => act('rd|' + v, 'bars', '#bbf7d0', 'Tanam ' + rp(v), '', null, st.age < 17)).join('') +
      (st.inv > 0 ? jml(st.inv, [.25]).map(v => act('rdt|' + v, 'money', '#fde68a', 'Cairkan ' + rp(v), '')).join('') + act('rdt|' + st.inv, 'money', '#fde68a', 'Cairkan semua', rp(st.inv)) : '');
    h += `<div class="sec">Emas</div><p class="sub">Naik pelan dan justru menguat saat lesu atau resesi. Harga jual kembali 97%.</p>` + INTI.baris('Harga', rp(g.emas.h) + '/gram') + INTI.baris('Punyaku', `${g.emas.g} gram (${rp(g.emas.g * g.emas.h)})`) +
      [1, 10, 100, 1000].map(n => act(`em|${n}`, 'ring', '#fde68a', `Beli ${n} gram`, '', rp(n * g.emas.h), S().money < n * g.emas.h)).join('') +
      [1, 10, 100, g.emas.g].filter((n, i, a) => n > 0 && n <= g.emas.g && a.indexOf(n) === i).map(n => act(`ej|${n}`, 'money', '#fff', n === g.emas.g ? 'Jual semua emas' : `Jual ${n} gram`, '', rp(Math.round(n * g.emas.h * .97)))).join('');
    KS.sheet('Reksa dana & emas', h, null, back('hub'));
  };
  V.pajak = () => {
    const g = G(), dasar = U.kenaPajak(), pj = U.pajak(dasar), st = S(), curiga = st.karma < 50 || st.fame >= 40 || U.kekayaan() > dasar * 10;
    let h = `<p class="sub">Pajak dihitung dari gaji, endorsement, dan gaji jabatan (laba usaha sudah dipajaki di usaha). Penghasilan tidak kena pajak ${rp(D().pajak.ptkp * ep())}, lalu tarif 5% sampai 35%. Lapor SPT sebelum akhir tahun; kalau lupa, denda 10%.</p>` +
      INTI.baris('Penghasilan kena pajak', rp(dasar)) + INTI.baris('Perkiraan pajak', rp(pj)) + INTI.baris('SPT tahun ini', g.cur.spt ? (g.cur.spt === 'jujur' ? 'Sudah lapor jujur' : 'Sudah lapor (dikecilkan)') : 'Belum');
    if (!g.cur.spt) h += `<div class="sec">Lapor SPT</div>` + act('spt|jujur', 'temple', '#bbf7d0', 'Lapor jujur', 'Bayar penuh · skor kredit +3', rp(pj), pj <= 0) +
      act('spt|kecil', 'mask', '#fecaca', 'Kecilkan penghasilan', curiga ? 'Risiko audit tinggi: karma rendah, terkenal, atau hartaku jauh di atas laporan' : 'Hemat 50% · karma turun · bisa diaudit kalau mencurigakan', null, pj <= 0);
    if (g.pajak.length) h += `<div class="sec">Riwayat</div>` + g.pajak.slice().reverse().map(x => `<p class="story"><b>Umur ${x.a}</b> · dasar ${rp(x.dasar)} · bayar ${rp(x.bayar)} · ${x.mode === 'jujur' ? 'jujur' : x.mode === 'kecil' ? 'dikecilkan' : 'tidak lapor'}</p>`).join('');
    KS.sheet('Pajak penghasilan', h, null, back('hub'));
  };
  V.gaya = () => {
    const g = G(), st = S(), dasar = Math.max(15e6, U.gaji() * .3) * KS.CTRY[st.country][2] * ep();
    let h = `<p class="sub">Gaya hidup menentukan biaya hidup tiap tahun dan memengaruhi kebahagiaan & kesehatan. Bisa diubah kapan saja.</p>`;
    h += D().gaya.map((x, i) => act('gaya|' + i, i === 0 ? 'herb' : i === 3 ? 'crown' : 'house', i === g.gaya ? '#fde68a' : '#fff', `${x[0]}${i === g.gaya ? ' (sekarang)' : ''}`, `${x[4]} · bahagia ${x[2] >= 0 ? '+' : ''}${x[2]}/th · sehat ${x[3] >= 0 ? '+' : ''}${x[3]}/th`, rp(Math.round(dasar * x[1])) + '/th', i === g.gaya)).join('');
    KS.sheet('Gaya hidup & anggaran', h, null, back('hub'));
  };
  V.buku = () => {
    const st = S(), kel = {}, ini = st.buku.filter(x => x.a === st.age || x.a === st.age - 1);
    ini.forEach(x => { kel[x.c] = (kel[x.c] || 0) + x.n });
    let h = `<p class="sub">Ringkasan per kategori (tahun ini dan tahun lalu), lalu catatan terbaru.</p>` + Object.entries(kel).sort((a, b) => a[1] - b[1]).map(([k, v]) => INTI.baris(esc(k), (v < 0 ? '−' : '+') + rp(Math.abs(v)))).join('');
    h += `<div class="sec">Catatan terbaru</div>` + st.buku.slice(0, 40).map(x => INTI.baris(`Umur ${x.a} · ${esc(x.k)}`, `<span style="color:${x.n < 0 ? 'var(--red)' : 'var(--jade)'}">${x.n < 0 ? '−' : '+'}${rp(Math.abs(x.n))}</span>`)).join('');
    KS.sheet('Buku kas', h, null, back('hub'));
  };
  V.org = k => {
    const p = U.orang(k); if (!p) return V.hub(); const md = KS.relMood(p.rel), g = G();
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${esc(p.kerja)} · ${p.age} tahun</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` + INTI.html('profil', p);
    if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    const o = (x, ic, bg, t, s2, rr, dis) => act(`o|${x}|${k}`, ic, bg, t, s2, rr, dis);
    h += `<div class="sec">Aksi</div>` + o('ngobrol', 'phone', '#bfdbfe', 'Ngobrol', 'Kenal seleranya', null, sudah('no' + k)) + KS.item('hdhPilih', p.id, 'herb', '#bbf7d0', 'Beri hadiah', 'Pilih sesuai seleranya') +
      o('traktir', 'cauldron', '#fed7aa', 'Traktir kopi', '', rp(bulat(200e3 * ep())), sudah('tr' + k));
    if (k === 'rm') h += o('konsul', 'book', '#ddd6fe', 'Konsultasi skor kredit', 'Tahu cara menaikkan skor', null, sudah('konsul')) + o('limit', 'ring', '#ddd6fe', 'Minta naik limit kartu', 'Butuh hubungan 60 & skor 650', null, !g.kk.aktif || p.rel < 60 || g.skor < 650 || sudah('limit')) + `<p class="story">Hubungan 60+ dengan ${esc(p.name)} memberi potongan bunga pinjaman bank 1%.</p>`;
    if (k === 'pl') h += o('tips', 'chart', '#bbf7d0', 'Minta rekomendasi saham', 'Butuh hubungan 50 · prospek terbaik tahun ini', null, p.rel < 50 || sudah('tips'));
    if (k === 'rt') h += o('ringan', 'heart', '#bbf7d0', 'Minta keringanan utang', 'Butuh hubungan 50 & utang padanya · bunga diturunkan', null, p.rel < 50 || !g.pin.some(x => x.k === 'rentenir') || sudah('ringan'));
    KS.sheet(p.name, h, null, back('hub'));
  };

  /* ============================================================
     AKSI
     ============================================================ */
  const pinBaru = (k, n, P, r, tenor, extra) => { const p = Object.assign({ id: Math.random().toString(36).slice(2, 8), k, n, pokok: P, sisa: P, r, tenor, sisaTh: tenor, cic: U.cicilan(P, r, tenor), telat: 0 }, extra || {}); G().pin.push(p); return p };
  U.a = {
    setor(v) { v = Math.min(+v, S().money); if (v <= 0) return; S().money -= v; G().tab += v; INTI.catat(-v, 'Setor tabungan', 'tabungan'); KS.save(); KS.toast('Disetor ' + rp(v)) },
    tarik(v) { v = Math.min(+v, G().tab); G().tab -= v; S().money += v; INTI.catat(v, 'Tarik tabungan', 'tabungan'); KS.save(); KS.toast('Ditarik ' + rp(v)) },
    dep(th, v) { th = +th; v = Math.min(+v, G().tab); if (v < 1e6) return; const x = D().deposito.find(d => d[0] === th); G().tab -= v; G().dep.push({ j: v, th, sisa: th, r: U.bungaTab() + x[1], a: S().age }); res('hourglass', '#ddd6fe', `Aku membuka deposito ${th} tahun sebesar ${rp(v)} dengan bunga ${pc(U.bungaTab() + x[1])}/tahun.`) },
    cairdep(i) { const d = G().dep.splice(+i, 1)[0]; if (!d) return; const n = Math.round(d.j * .99); G().tab += n; res('hourglass', '#fff', `Deposito dicairkan lebih awal. ${rp(n)} masuk tabungan (penalti 1%).`) },
    pb(k, v) {
      v = +v; const L = D().pinjaman.find(x => x[0] === k); if (U.syaratBank(k).length || v > U.plafon(k) * 1.001) return KS.toast('Pengajuan ditolak');
      const p = pinBaru(k, L[1], v, U.bunga(k), L[3]); INTI.terima(v, 'Pencairan ' + L[1], 'utang'); KS.mem(U.orang('rm'), 'Menyetujui ' + L[1] + ' untukku');
      res('temple', '#bfdbfe', `${L[1]} sebesar ${rp(v)} disetujui! Cicilan ${rp(p.cic)}/tahun selama ${L[3]} tahun, bunga ${pc(p.r)}.`);
    },
    pk(id, v) {
      const o = S().people.find(x => x.id === id); if (!o || o.rel < 60 || G().pin.some(x => x.dari === id)) return; v = +v;
      pinBaru('keluarga', 'Utang ke ' + o.name, v, 0, 3, { dari: id }); INTI.terima(v, 'Pinjam dari ' + o.name, 'utang'); o.rel = cl(o.rel - 3); KS.mem(o, 'Meminjamiku ' + rp(v));
      res(KS.av(o), '#fbcfe8', `${o.name}: "Pakai dulu, Nak. Kembalikan pelan-pelan saja." Aku meminjam ${rp(v)}, dicicil 3 tahun.`);
    },
    pr(v) { v = +v; if (G().pin.some(x => x.k === 'rentenir')) return KS.toast('Lunasi utang rentenir dulu'); const L = D().pinjaman.find(x => x[0] === 'rentenir'), rt = U.orang('rt'); const p = pinBaru('rentenir', 'Utang ke ' + rt.name, v, L[2], L[3]); INTI.terima(v, 'Pinjaman rentenir', 'utang'); KS.fx({ karma: -1 }); rt.rel = cl(rt.rel + 3); res('skull', '#fecaca', `${rt.name} menyerahkan ${rp(v)} tunai. "Ingat, ${rp(p.cic)} setiap tahun. Jangan sampai aku datang menagih."`) },
    kpr(n) {
      const s = KS.SHOP.find(x => x[0] === n); if (!s || U.syaratBank('kpr').length) return KS.toast('Pengajuan ditolak');
      const dp = Math.round(s[1] * .2), P = s[1] - dp, kend = s[3] === 'car' || s[3] === 'motor', n2 = kend ? 5 : 15, r = U.bunga('kpr') + (kend ? .01 : 0);
      if (U.cicilan(P, r, n2) > U.ruangCicil()) return KS.toast('Cicilan melebihi kemampuan');
      if (!INTI.bayar(dp, 'Uang muka ' + n, 'aset')) return;
      const p = pinBaru('kpr', (kend ? 'Kredit ' : 'KPR ') + n, P, r, n2, { aset: n });
      S().assets.push({ n: s[0], val: s[1], cost: s[1], k: s[3], kpr: p.id }); KS.fx({ hap: s[2] });
      res(s[3], '#bbf7d0', `Aku membeli ${n} dengan kredit: uang muka ${rp(dp)}, cicilan ${rp(p.cic)}/tahun selama ${n2} tahun. Selama belum lunas, ${n} jadi jaminan bank.`);
    },
    bayarpin(id, v) { const p = G().pin.find(x => x.id === id); if (!p) return; v = Math.min(+v, p.sisa); if (!INTI.bayar(v, 'Bayar ' + p.n, 'utang')) return; p.sisa -= v; let t = `Aku membayar ${rp(v)} untuk ${p.n}.`; if (p.sisa < 1000) { G().pin = G().pin.filter(x => x !== p); if (p.k !== 'rentenir' && p.k !== 'keluarga') G().skor = Math.min(850, G().skor + 15); if (p.dari) { const o = S().people.find(x => x.id === p.dari); if (o) { o.rel = cl(o.rel + 8); KS.mem(o, 'Utangku padanya lunas') } } t += ' Lunas!' } else p.cic = Math.min(p.cic, U.cicilan(p.sisa, p.r, Math.max(1, p.sisaTh))); KS.setLast(() => U.v('pin')); res('money', '#bbf7d0', t) },
    kkbuat() { const g = G(); if (g.skor < D().kartu.skor || !U.hasil()) return KS.toast('Ditolak'); g.kk.aktif = 1; g.kk.limit = bulat(Math.max(U.gaji(), U.hasil()) / 12 * D().kartu.limit); g.kk.talang = 1; res('ring', '#ddd6fe', `Kartu kredit ${D().bank} disetujui dengan limit ${rp(g.kk.limit)}.`) },
    kktalang() { G().kk.talang = G().kk.talang ? 0 : 1; KS.save(); KS.toast('Talangan otomatis ' + (G().kk.talang ? 'aktif' : 'mati')) },
    kkbayar() { const kk = G().kk; if (!INTI.bayar(kk.tagihan, 'Lunasi kartu kredit', 'utang')) return; kk.tagihan = 0; G().skor = Math.min(850, G().skor + 3); res('money', '#bbf7d0', 'Tagihan kartu kredit lunas.') },
    kktarik() { const kk = G().kk, v = Math.max(0, bulat((kk.limit - kk.tagihan) * .5)); if (!v || !sekali('kktarik')) return; kk.tagihan += Math.round(v * 1.05); INTI.terima(v, 'Tarik tunai kartu kredit', 'utang'); G().skor -= 5; res('money', '#fecaca', `Aku tarik tunai ${rp(v)} dari kartu kredit. Tagihan jadi ${rp(kk.tagihan)}.`) },
    kktutup() { const kk = G().kk; if (kk.tagihan > 0) return; kk.aktif = 0; kk.limit = 0; res('ring', '#e5e7eb', 'Kartu kredit ditutup.') },
    an(k) { if (G().cur['an' + k]) return; if (!INTI.bayar(bulat(2e6 * ep()), 'Laporan analis ' + k, 'investasi')) return; G().cur['an' + k] = 1; const pr = U.prospek(k); res('book', '#ddd6fe', `Menurut analis, prospek ${k} tahun ini: ${pr[1]}.`) },
    beli(k, n) { n = +n; const p = G().ps[k], c = Math.round(n * p.h * 100 * 1.002); if (!INTI.bayar(c, `Beli ${n} lot ${k}`, 'investasi')) return; const o = G().sh[k] || (G().sh[k] = { lot: 0, avg: 0 }); o.avg = Math.round((o.avg * o.lot + p.h * n) / (o.lot + n)); o.lot += n; KS.save(); KS.toast(`Beli ${n} lot ${k} (${rp(c)})`) },
    jual(k, n) { n = +n; const o = G().sh[k], p = G().ps[k]; if (!o || o.lot < n) return; const v = Math.round(n * p.h * 100 * .997); o.lot -= n; INTI.terima(v, `Jual ${n} lot ${k}`, 'investasi'); if (!o.lot) delete G().sh[k]; KS.setLast(() => U.v(G().sh[k] ? 'sd:' + k : 'saham')); res('money', '#fde68a', `Aku menjual ${n} lot ${k} seharga ${rp(v)}.`) },
    rd(v) { v = Math.min(+v, S().money); if (v <= 0) return; S().money -= v; S().inv += v; INTI.catat(-v, 'Tanam reksa dana', 'investasi'); KS.save(); KS.toast('Reksa dana +' + rp(v)) },
    rdt(v) { v = Math.min(+v, S().inv); S().inv -= v; S().money += v; INTI.catat(v, 'Cairkan reksa dana', 'investasi'); KS.save(); KS.toast('Cair ' + rp(v)) },
    em(n) { n = +n; const g = G(); if (!INTI.bayar(n * g.emas.h, `Beli ${n} gram emas`, 'investasi')) return; g.emas.g += n; KS.save(); KS.toast(`+${n} gram emas`) },
    ej(n) { n = Math.min(+n, G().emas.g); const v = Math.round(n * G().emas.h * .97); G().emas.g -= n; INTI.terima(v, `Jual ${n} gram emas`, 'investasi'); KS.save(); KS.toast(`Jual ${n} gram (${rp(v)})`) },
    spt(m) { const g = G(); if (g.cur.spt) return; g.cur.spt = m; g.cur.dasar = U.kenaPajak(); res('temple', m === 'jujur' ? '#bbf7d0' : '#fecaca', m === 'jujur' ? `SPT dilaporkan dengan jujur. Pajak ${rp(U.pajak(g.cur.dasar))} akan dibayar di akhir tahun.` : 'Aku melaporkan penghasilan lebih kecil dari sebenarnya. Semoga tidak diaudit...') },
    gaya(i) { G().gaya = +i; res('jubah', '#fde68a', `Gaya hidup diubah ke ${D().gaya[+i][0]}.`) },
    o(x, k) {
      const p = U.orang(k), g = G(); if (!p) return; let t = '';
      if (x === 'ngobrol') { if (!sekali('no' + k)) return; p.rel = cl(p.rel + 3); t = `Aku ngobrol dengan ${p.name}.` + INTI.pelajari(p) }
      else if (x === 'traktir') { if (sudah('tr' + k)) return; if (!INTI.bayar(bulat(200e3 * ep()), 'Traktir ' + p.name, 'makan')) return; S().done['g:tr' + k] = 1; p.rel = cl(p.rel + 5); t = `Aku mentraktir ${p.name} kopi. Obrolan jadi akrab.` }
      else if (x === 'konsul') {
        if (!sekali('konsul')) return; p.rel = cl(p.rel + 2); const tips = [];
        if (S().money < 0) tips.push('jangan biarkan uang minus di akhir tahun'); if (g.pin.some(x => x.telat)) tips.push('lunasi cicilan yang telat'); if (g.kk.tagihan) tips.push('bayar tagihan kartu kredit penuh');
        if (!g.pin.some(x => x.k === 'kta' || x.k === 'kpr')) tips.push('punya pinjaman bank yang dibayar lancar akan membangun riwayat'); if (!g.cur.spt) tips.push('lapor SPT dengan jujur');
        t = `${p.name}: "Skor kreditmu ${g.skor}, kategori ${U.gradeSkor(g.skor)[0].toLowerCase()}. Saranku: ${tips.length ? tips.join('; ') : 'pertahankan, sudah bagus'}."`;
      }
      else if (x === 'limit') { if (!g.kk.aktif || p.rel < 60 || g.skor < 650 || !sekali('limit')) return; g.kk.limit = bulat(g.kk.limit * 1.5); t = `Limit kartu kreditku dinaikkan jadi ${rp(g.kk.limit)}.` }
      else if (x === 'tips') {
        if (p.rel < 50 || !sekali('tips')) return; const best = D().saham.map(s => [s, s[5] + U.efekSektor(s[2]) + g.ps[s[0]].mom]).sort((a, b) => b[1] - a[1])[0][0];
        g.cur['an' + best[0]] = 1; p.rel = cl(p.rel + 1); t = `${p.name} berbisik: "Tahun ini aku jagokan ${best[1]} (${best[0]}). Prospeknya ${U.prospek(best[0])[1].toLowerCase()}."`;
      }
      else if (x === 'ringan') { const l = g.pin.find(x => x.k === 'rentenir'); if (!l || p.rel < 50 || !sekali('ringan')) return; l.r = .35; l.cic = U.cicilan(l.sisa, l.r, Math.max(1, l.sisaTh)); KS.mem(p, 'Memberiku keringanan bunga'); t = `${p.name} mendengus. "Ya sudah, bungamu kuturunkan jadi 35%. Jangan bilang siapa-siapa."` }
      KS.save(); res(KS.av(p), '#bfdbfe', t);
    }
  };
  U.gayaK = () => { const g = S() && S().uang; return g ? D().gaya[g.gaya || 1][1] : 1 };
  return U;
})();

INTI.daftar({
  id: 'uang', dunia: 'fana',
  norm(S) { UANG.fix() },
  tahun(t) { UANG.tahun(t) },
  aset() {
    UANG.fix(); const g = KS.S.uang;
    return `<div class="sec">Keuangan</div>` + KS.item('uang', 'hub', 'money', '#bbf7d0', 'Buka keuangan', `Kekayaan bersih ${KS.rp(UANG.kekayaan())} · skor kredit ${g.skor}${g.pin.length ? ' · ' + g.pin.length + ' pinjaman' : ''}`, null, false, true);
  },
  cari(id) { return UANG.cari(id) },
  bukaOrang(id) { const g = KS.S.uang; if (!g || !g.org) return false; const k = Object.keys(g.org).find(k => g.org[k].id === id); if (k) { KS.open(() => UANG.v('org:' + k)); return true } return false },
  act: {
    uang: r => KS.open(() => UANG.v(r)),
    ug: v => { const [a, ...x] = v.split('|'); UANG.a[a] && UANG.a[a](...x) }
  }
});
