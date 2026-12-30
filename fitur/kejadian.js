/* ============================================================
   PENGATUR KEJADIAN ACAK
   ageUp() memanggil KJD.pilih(EV, fana) sekali setahun. Kejadian wajib dan kejadian dari pilihan pemain masuk antrean Q langsung, tidak lewat sini.
   Data di S.kej: r = {id: [umur terakhir muncul, jumlah kemunculan]}, tolak = berapa kali panggilan Kaisar Langit ditolak.
   ============================================================ */
window.KJD = (function () {
  const M = {}, D = () => DATA.kejadian, S = () => KS.S, G = () => { if (!S().kej || !S().kej.r) M.fix(); return S().kej };
  M.fix = () => { const s = S(); if (!s) return; let g = s.kej; if (!g || typeof g !== 'object' || Array.isArray(g)) g = s.kej = {}; if (!g.r || typeof g.r !== 'object' || Array.isArray(g.r)) g.r = {}; for (const id in g.r) { const x = g.r[id]; if (!Array.isArray(x) || !(x[0] >= 0) || !(x[1] >= 1)) delete g.r[id] } g.tolak = Math.max(0, Math.floor(+g.tolak) || 0) };
  M.kali = id => { const x = G().r[id]; return x ? x[1] : 0 };
  M.jeda = id => { const j = D().jeda, [a, b] = j[S().world === 'abadi' ? 'abadi' : 'fana']; return Math.min(j.maks, a + b * M.kali(id)) };
  // sudah lewat jedanya? umur yang dimudakan (cheat AWETMUDA) membuat hitungan mulai lagi dari umur sekarang
  const lewat = id => { const x = G().r[id]; if (!x) return true; if (x[0] > S().age) x[0] = S().age; return S().age - x[0] >= M.jeda(id) };
  M.boleh = id => !(D().sekali.includes(id) && M.kali(id)) && !(id === 'panggilanKaisarLangit' && G().tolak >= D().tolakKaisar) && (D().kembar.find(k => k.includes(id)) || [id]).every(lewat);
  M.catat = id => { G().r[id] = [S().age, M.kali(id) + 1]; M.tahunIni = S().age };
  const acak = L => L[Math.floor(Math.random() * L.length)];
  // mengembalikan kejadian untuk tahun ini: yang wajib, ditambah paling banyak satu kejadian acak
  M.pilih = (EV, fana) => {
    const d = D(), out = [], s = S(), dunia = e => fana ? e.w !== 'a' : e.w === 'a' || e.w === 'b', penuh = M.tahunIni === s.age && M.punya === s; M.punya = s; if (s.age < d.mulai) return out;
    EV.filter(e => d.wajib.includes(e.id) && dunia(e) && M.boleh(e.id) && e.c()).forEach(e => { M.catat(e.id); out.push(e) });
    if (penuh || !fana && Math.random() >= d.peluang.abadi) return out; const L = EV.filter(e => !d.wajib.includes(e.id) && dunia(e) && M.boleh(e.id) && e.c()); if (!L.length) return out;
    const sempit = L.filter(e => d.sempit.includes(e.id)), baru = L.filter(e => !M.kali(e.id)); if (fana && !baru.length && Math.random() >= d.peluang.ulang) return out;
    const n = Math.min(...L.map(e => M.kali(e.id))), e = acak(sempit.length ? sempit : baru.length ? baru : L.filter(x => M.kali(x.id) === n)); M.catat(e.id); out.push(e); return out;
  };
  // Gelombang Binatang Roh datang dari ekosistem; kalau jadi datang, itulah kejadian tahun ini
  M.gelombang = () => { if (window.LMP && LMP.sibuk || !M.boleh('gelombangBinatangRoh')) return false; M.catat('gelombangBinatangRoh'); M.punya = S(); return true };
  M.tolakKaisar = () => { const g = G(); g.tolak++; return g.tolak >= D().tolakKaisar ? 'Aku lebih suka mengembara bebas. Utusan itu membungkuk dan berjanji tidak akan datang lagi. Kalau aku berubah pikiran, jabatan masih bisa kukejar lewat menu Istana Langit.' : 'Aku lebih suka mengembara bebas. Utusan itu berkata dia akan datang sekali lagi suatu hari nanti.' };
  return M;
})();
INTI.daftar({ id: 'kejadian', dunia: 'keduanya', norm() { KJD.fix() } });
