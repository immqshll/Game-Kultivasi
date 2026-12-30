/* ============================================================
   SEKOLAH & KULIAH
   Menu: Karier > [nama sekolah] > Pelajaran / Teman / Guru / Ekskul / Tempat / OSIS / Jurusan / Beasiswa / Tugas akhir / Rapor
   Data: data/sekolah.js · Status tersimpan di S.sek (kelas sekarang), S.rapor, S.prestasi, S.alumni
   ============================================================ */
window.SKL = (function () {
  const SK = {}, D = () => DATA.sekolah;
  const S = () => KS.S, sek = () => KS.S.sek, E = () => KS.S.edu;
  const LEN = [0, 6, 3, 3, 4, 2];
  const kampus = () => sek() && sek().jen >= 4;
  const ist = () => D().istilah[kampus() ? 'kampus' : 'sekolah'];
  const lvSoal = () => { const j = sek().jen; return j === 1 ? 1 : j === 2 ? 2 : 3 };
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b);
  const R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const harga = n => Math.round(n * [0, .5, .8, 1, 1.6, 2][sek() ? sek().jen : 3]);
  const nav = (r, ic, bg, t, s, rr, dis) => KS.item('skl', r, ic, bg, t, s, rr, dis);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('sk', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => KS.done(ic, bg, t);
  const sekali = k => { if (S().done[k]) { KS.toast('Sudah dilakukan tahun ini'); return false } S().done[k] = 1; return true };
  const sudah = k => !!S().done[k];
  SK.thn = () => LEN[sek().jen] - E().yrs + 1;
  SK.kls = () => {
    const s = sek(), t = SK.thn();
    if (s.jen === 1) return `Kelas ${t}${s.huruf}`;
    if (s.jen === 2) return `Kelas ${6 + t}${s.huruf}`;
    if (s.jen === 3) return `Kelas ${9 + t} ${s.jur != null ? D().jurusan[s.jur][0] : ''}${s.huruf}`.replace('  ', ' ');
    return `Tahun ke-${t} (semester ${t * 2 - 1}–${t * 2})`;
  };

  /* ---------- mapel ---------- */
  SK.mapel = () => {
    const s = sek(), M = D().mapel;
    if (s.jen >= 4) return (D().matkul[E().major] || D().matkul['Bisnis']).map((m, i) => ({ k: 'mk' + i, n: m[0], t: m[1], ic: m[2] }));
    let ks = s.jen === 3 ? D().mapelSMA.concat(s.jur != null ? D().jurusan[s.jur][1] : ['ipa', 'ips', 'ing']) : D().jadwalMapel[s.jen];
    return ks.map(k => ({ k, n: M[k][0], t: M[k][1], ic: M[k][2] }));
  };
  SK.mp = k => SK.mapel().find(m => m.k === k);
  SK.guru = k => SK.org(sek().gr[k]);
  SK.org = id => id && (sek().org[id] || S().people.find(p => p.id === id && p.alive)) || null;

  /* ---------- membuat NPC sekolah ---------- */
  const namaLengkap = g => ch(KS.NM[g]) + ' ' + ch(KS.SUR);
  const buatTeman = () => {
    const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Teman Sekelas', g, cl(S().age + R(-1, 1), 5, 99), { rel: R(25, 55) });
    p.name = namaLengkap(g); const r = INTI.acak(p.id + 'n');
    p.nl = Math.round(45 + r() * 42 + (p.tr === 'Ambisius' ? 8 : 0)); p.st = ''; p.kls = 1;
    sek().org[p.id] = p; return p;
  };
  const buatGuru = k => {
    const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru(kampus() ? 'Dosen' : 'Guru', g, R(28, 60), { out: 'work' });
    const nm = ch(KS.NM[g]); p.name = kampus() ? 'Dr. ' + nm + ' ' + ch(KS.SUR) : (g === 'm' ? 'Pak ' : 'Bu ') + nm;
    p.mp = k; p.op = Math.round(cl(50 + (S().sma - 50) / 5, 30, 70)); p.guru = 1;
    sek().org[p.id] = p; sek().gr[k] = p.id; return p;
  };
  const buatAnggota = ci => {
    const g = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Anggota ' + KS.CLUBS[ci][0], g, cl(S().age + R(-2, 2), 6, 99), { rel: R(30, 55) });
    p.name = namaLengkap(g); p.nl = R(50, 85); p.st = ''; sek().org[p.id] = p; return p.id;
  };
  const nilaiAwal = () => Math.round(cl(S().sma * .5 + R(25, 40), 30, 98));
  const lengkapiMapel = () => {
    const s = sek();
    SK.mapel().forEach(m => { if (s.nil[m.k] == null) s.nil[m.k] = nilaiAwal(); if (!s.gr[m.k] || !SK.org(s.gr[m.k])) buatGuru(m.k) });
    if (!s.wali || !SK.org(s.wali)) s.wali = s.gr[SK.mapel()[0].k];
  };
  const buatPR = () => { const s = sek(); s.pr = SK.mapel().map(m => ({ mp: m.k, j: ch(D().judulPR) + ' ' + R(1, 9), done: 0, skor: 0 })) };

  SK.baru = jen => {
    const s = S().sek = { jen, nm: ch(D().nama[jen]), huruf: 'ABCD'[R(0, 3)], jur: null, org: {}, tm: [], gr: {}, wali: null, nil: {}, uj: {}, siap: {}, pr: [], rap: [], club: null, osis: { jab: 0, kin: 0, kmp: 0 }, rek: null, ta: 0, rem: {} };
    if (jen === 3 && S().jurSMA != null) s.jur = S().jurSMA;
    for (let i = 0; i < 8; i++) s.tm.push(buatTeman().id);
    lengkapiMapel(); buatPR();
    if (jen >= 4 && E().yrs <= 1) s.ta = 2;
    S().club = null;
    return s;
  };
  // Pastikan data kelas cocok dengan jenjang yang sedang ditempuh.
  SK.ensure = () => {
    const st = S(); if (!st || !st.edu) return;
    const c = st.edu.cur;
    if (st.sek && st.sek.jen !== c) SK.lulus(null);
    if (c && !st.sek && st.world !== 'abadi') SK.baru(c);
    if (st.sek) {
      const s = st.sek;
      ['org', 'gr', 'nil', 'uj', 'siap', 'rem'].forEach(k => { if (!s[k]) s[k] = {} });
      ['tm', 'pr', 'rap'].forEach(k => { if (!s[k]) s[k] = [] });
      if (!s.osis) s.osis = { jab: 0, kin: 0, kmp: 0 };
      lengkapiMapel();
      // sinkron dengan ekskul lama (dipilih dari menu Karier lama)
      if (st.club != null && (!s.club || s.club.i !== st.club)) SK.gabungClub(st.club, true);
      if (st.club == null && s.club) s.club = null;
    }
  };

  /* ---------- statistik turunan ---------- */
  SK.teman = () => sek().tm.map(SK.org).filter(Boolean);
  SK.pop = () => { const t = SK.teman(); const r = t.length ? t.reduce((a, p) => a + p.rel, 0) / t.length : 40; return Math.round(cl(r * .6 + S().fame * .2 + S().loo * .2, 0, 100)) };
  SK.rival = () => SK.teman().find(p => p.st === 'rival');
  SK.rata = () => { const m = SK.mapel(); return Math.round(m.reduce((a, x) => a + (sek().nil[x.k] || 0), 0) / m.length) };
  SK.lastRap = () => { const r = S().rapor; return r.length ? r[r.length - 1] : null };
  SK.rank = rata => { const lain = SK.teman().map(p => p.nl); for (let i = 0; i < 21; i++)lain.push(44 + i * 1.7); return 1 + lain.filter(v => v > rata).length };
  SK.opLabel = v => v >= 85 ? 'Murid kesayangan' : v >= 65 ? 'Suka padamu' : v >= 40 ? 'Biasa saja' : 'Kurang suka';
  SK.statusTeman = p => p.type === 'Pacar' ? 'Pacar' : p.type === 'Sahabat' ? 'Sahabat' : p.st === 'rival' ? 'Rival' : ist().teman;
  // Jurusan kuliah yang boleh dipilih setelah lulus SMA (dipakai event pilih kuliah di game utama).
  SK.jurOK = m => { const j = S().jurSMA; if (j == null) return true; if (D().jurusan[j][2].includes(m)) return true; const r = S().rapor.filter(x => x.jen === 3).pop(); return !!(r && r.rata >= 85) };
  SK.ipk = r => (Math.min(100, r) / 25).toFixed(2);

  /* ---------- menjalankan soal/mini-game sesuai jenis mapel ---------- */
  SK.uji = (m, n, judul, cb) => {
    const s = S();
    if (m.t === 'pjok') return INTI.tepat({ judul, n, lebar: 12 + s.hea / 5, kec: 1 + lvSoal() * .15, akhir: (b, nn) => cb(b / nn * 100, b, nn) });
    if (m.t === 'seni') return INTI.ingat({ judul, n, mulai: 2 + lvSoal(), tampil: 450 + s.sma * 3, akhir: (b, nn) => cb(b / nn * 100, b, nn) });
    INTI.kuis({ judul, topik: m.t, n, lv: lvSoal(), akhir: (b, nn) => cb(b / nn * 100, b, nn) });
  };

  /* ============================================================
     TAMPILAN (router). Rute: hub, mapel, mp:K, jadwal, tm, org:ID, gr, club, tempat, kantin, perpus, lapangan, uks,
     osis, jur, beasiswa, rapor, ta, contek:K
     ============================================================ */
  SK.v = r => {
    SK.ensure();
    if (r === 'rapor') return V.rapor();
    if (!sek()) return KS.tab('karier');
    if (S().jail) return KS.sheet('Sekolah', '<p class="sub">Aku sedang di penjara dan tidak bisa bersekolah.</p>', null, () => KS.tab('karier'));
    const [a, b] = r.split(':');
    (V[a] || V.hub)(b);
  };
  const back = r => () => KS.open(() => SK.v(r));
  const V = {};

  V.hub = () => {
    const s = sek(), I = ist(), lr = s.rap[s.rap.length - 1], belum = s.pr.filter(p => !p.done).length, wali = SK.org(s.wali);
    let h = `<div class="wcard"><b>${esc(s.nm)}</b><p class="sub">${esc(SK.kls())}${kampus() ? ' · ' + esc(E().major || '') : ''}</p>` +
      INTI.baris(I.wali, esc(wali ? wali.name : '-')) +
      INTI.baris('Nilai rata-rata sekarang', SK.rata() + (kampus() ? ` (IPK ${SK.ipk(SK.rata())})` : '')) +
      INTI.baris('Rapor terakhir', lr ? `${lr.rata} · ranking ${lr.rank}/30` : 'belum ada') +
      INTI.baris('Popularitas', SK.pop()) +
      (s.jen >= 2 ? INTI.baris(I.osis, D().jabatanOsis[s.osis.jab]) : '') +
      INTI.baris(I.club, s.club ? `${KS.CLUBS[s.club.i][0]} · ${D().jabatanClub[s.club.jab]}` : 'belum ikut') +
      (E().schol ? INTI.baris('Beasiswa', 'Penerima beasiswa ✓') : '') + `</div>`;
    h += `<div class="sec">Belajar</div>` +
      nav('mapel', 'book', '#bfdbfe', kampus() ? 'Mata kuliah & nilai' : 'Pelajaran & nilai', `${SK.mapel().length} ${kampus() ? 'mata kuliah' : 'mapel'} · ${belum ? belum + ' tugas belum dikerjakan' : 'semua tugas selesai'}`) +
      nav('jadwal', 'hourglass', '#fef3c7', 'Jadwal', 'Jadwal mingguan') +
      (s.jen === 3 ? nav('jur', 'gate', '#ddd6fe', 'Jurusan', s.jur != null ? D().jurusan[s.jur][0] : 'Belum memilih jurusan!', null, false) : '') +
      (s.jen >= 4 && E().yrs <= 2 ? nav('ta', 'scroll', '#fde68a', s.jen === 5 ? 'Tesis' : 'Skripsi', `Progres ${s.ta}/4 bab`) : '') +
      nav('rapor', 'chart', '#bbf7d0', 'Rapor & ranking', `${S().rapor.length} rapor tersimpan`);
    h += `<div class="sec">Orang-orang</div>` +
      nav('tm', 'heart', '#fbcfe8', I.teman, `${s.tm.length} orang · ${SK.teman().filter(p => p.type === 'Sahabat').length} sahabat`) +
      nav('gr', 'scroll', '#fef3c7', I.guru, `${Object.keys(s.gr).length} orang`);
    h += `<div class="sec">Kegiatan</div>` +
      nav('club', 'panji', '#bfdbfe', I.club, s.club ? `${KS.CLUBS[s.club.i][0]} · skill ${s.club.sk}` : 'Pilih dan bergabung') +
      (s.jen >= 2 ? nav('osis', 'crown', '#fde68a', I.osis, D().jabatanOsis[s.osis.jab]) : '') +
      nav('tempat', 'house', '#fed7aa', kampus() ? 'Tempat di kampus' : 'Tempat di sekolah', 'Kantin, perpustakaan, lapangan, ' + (kampus() ? 'klinik' : 'UKS')) +
      (s.jen >= 3 ? nav('beasiswa', 'crown', '#bbf7d0', 'Beasiswa', E().schol ? 'Sudah menerima beasiswa' : 'Lihat syarat & ikut seleksi') : '');
    if (kampus() && window.ASR) h += KS.item('asr', 'hub', 'house', '#ddd6fe', 'Asrama & organisasi', ASR.ket());
    KS.sheet(s.nm, h, null, () => KS.tab('karier'));
  };

  V.mapel = () => {
    const s = sek();
    let h = `<p class="sub">Nilai harian naik dari PR dan belajar. Nilai akhir di rapor = 40% nilai harian + 60% ujian. Ujian yang tidak diikuti dinilai otomatis dari kecerdasanmu.</p>`;
    h += SK.mapel().map(m => {
      const pr = s.pr.find(x => x.mp === m.k), g = SK.guru(m.k);
      return nav('mp:' + m.k, m.ic, '#bfdbfe', m.n, `${g ? g.name : '-'} · PR ${pr && pr.done ? '✓' : 'belum'} · ujian ${s.uj[m.k] != null ? s.uj[m.k] : 'belum'}`, s.nil[m.k]);
    }).join('');
    KS.sheet(kampus() ? 'Mata kuliah' : 'Pelajaran', h, null, back('hub'));
  };

  V.mp = k => {
    const s = sek(), m = SK.mp(k); if (!m) return V.mapel();
    const g = SK.guru(k), pr = s.pr.find(x => x.mp === k), uj = s.uj[k], siap = s.siap[k] || 0;
    const jenis = m.t === 'pjok' ? 'mini-game ketangkasan' : m.t === 'seni' ? 'mini-game ingat pola' : 'soal pilihan ganda';
    let h = `<p class="sub">Tugas dan ujian berupa ${jenis}.</p>` +
      INTI.baris('Nilai harian', s.nil[k]) + INTI.baris('Persiapan ujian', siap + '/100') + INTI.baris('Ujian akhir tahun', uj != null ? uj : 'belum') +
      INTI.baris(ist().guru, g ? `${esc(g.name)} · ${SK.opLabel(g.op)}` : '-');
    h += `<div class="sec">Tugas</div>` + (pr && !pr.done ? act('pr|' + k, 'book', '#bfdbfe', 'Kerjakan: ' + pr.j, 'Nilai harian naik sesuai hasil', null, false) + nav('contek:' + k, 'mask', '#e5e7eb', 'Contek tugas teman', 'Berisiko ketahuan guru') : `<p class="story">${pr ? `"${esc(pr.j)}" sudah dikumpulkan · skor ${pr.skor}` : '-'}</p>`);
    h += `<div class="sec">Persiapan</div>` +
      act('bel|' + k, 'book', '#ddd6fe', 'Belajar mandiri', `Persiapan +, cerdas + · sisa ${INTI.sisa('bel', 4)}× tahun ini`, null, !INTI.sisa('bel', 4)) +
      act('les|' + k, 'scroll', '#fef3c7', 'Ikut les / bimbel', 'Persiapan naik banyak', rp(harga(600e3)), sudah('les' + k)) +
      (g ? nav('org:' + g.id, 'scroll', '#fef3c7', 'Temui ' + g.name, 'Tanya materi, minta remedial, dll.') : '');
    h += `<div class="sec">Ujian</div>` + (uj == null ? act('uj|' + k, 'scroll', '#fde68a', 'Ikut ujian akhir', `4 ${m.t === 'pjok' || m.t === 'seni' ? 'putaran' : 'soal'} · persiapan ikut dihitung`) : `<p class="story">Nilai ujianmu ${uj}.</p>` + (uj < 70 && !s.rem[k] ? act('rem|' + k, 'book', '#fecaca', 'Remedial', 'Ulang ujian, nilai maksimal 70') : ''));
    KS.sheet(m.n, h, null, back('mapel'));
  };

  V.contek = k => {
    const m = SK.mp(k), ok = SK.teman().filter(p => p.rel >= 50 && p.nl >= 60);
    let h = `<p class="sub">Pilih teman yang mau meminjamkan tugasnya (butuh kedekatan 50+). Makin rendah penilaian ${ist().guru.toLowerCase()} padamu, makin mudah ketahuan.</p>`;
    h += ok.length ? ok.map(p => act(`ctk|${k}|${p.id}`, KS.av(p), '', p.name, `Nilai rata-rata ${p.nl} · kedekatan ${p.rel}`)).join('') : '<p class="story">Belum ada teman yang cukup dekat dan pintar untuk dimintai contekan.</p>';
    KS.sheet('Contek: ' + m.n, h, null, back('mp:' + k));
  };

  V.jadwal = () => {
    const ms = SK.mapel(); let h = `<p class="sub">${esc(SK.kls())}</p>`;
    D().hari.forEach((d, i) => { const sl = [0, 1, 2].map(j => ms[(i * 3 + j + i) % ms.length]); h += `<div class="sec">${d}</div><p class="story">${sl.map(m => INTI.chip(esc(m.n))).join('')}</p>` });
    KS.sheet('Jadwal', h, null, back('hub'));
  };

  V.tm = () => {
    const rv = SK.rival();
    let h = `<p class="sub">Popularitasmu: ${SK.pop()}. Teman dekat bisa jadi sahabat, pacar, atau anggota ekskulmu.${rv ? ` Rivalmu: ${esc(rv.name)}.` : ''}</p>`;
    h += SK.teman().sort((a, b) => b.rel - a.rel).map(p => nav('org:' + p.id, KS.av(p), '', p.name, `${SK.statusTeman(p)} · ${p.tr} · hobi ${p.hobi} · nilai ${p.nl}`, `${KS.relMood(p.rel)[0]} ${p.rel}%`)).join('');
    KS.sheet(ist().teman, h, null, back('hub'));
  };

  V.gr = () => {
    const s = sek();
    let h = `<p class="sub">Penilaian ${ist().guru.toLowerCase()} memengaruhi nilai tugas, risiko ketahuan menyontek, dan surat rekomendasi beasiswa.</p>`;
    h += Object.entries(s.gr).filter(([k]) => SK.mp(k)).map(([k, id]) => { const g = SK.org(id); return g ? nav('org:' + id, KS.av(g), '', g.name, `${SK.mp(k).n}${id === s.wali ? ' · ' + ist().wali : ''} · ${g.tr}`, SK.opLabel(g.op)) : '' }).join('');
    KS.sheet(ist().guru, h, null, back('hub'));
  };

  V.org = id => {
    const s = sek(), p = SK.org(id); if (!p) return V.hub();
    if (p.guru) return V.guruOrang(p);
    const md = KS.relMood(p.rel), inClub = s.club && s.club.ang.includes(id), kelas = s.tm.includes(id);
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${kelas ? SK.statusTeman(p) : 'Anggota ' + esc(KS.CLUBS[s.club ? s.club.i : 0][0])} · ${p.age} tahun · nilai rata-rata ${p.nl}</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>`;
    h += `<p class="qt">“${esc(ch(D().obrolan[p.tr] || ['Hai!']))}”</p>` + INTI.html('profil', p);
    if (inClub) h += `<p class="story">Satu ekskul denganku di ${esc(KS.CLUBS[s.club.i][0])}.</p>`;
    if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    const o = (k, ic, bg, t, s2, rr, dis) => act(`t|${k}|${id}`, ic, bg, t, s2, rr, dis);
    h += `<div class="sec">Interaksi</div>` +
      o('ngobrol', 'phone', '#bfdbfe', 'Ngobrol', 'Kenal seleranya lebih jauh', null, sudah('skt' + id)) +
      o('belajar', 'book', '#ddd6fe', 'Belajar bareng', p.nl > SK.rata() ? 'Dia lebih pintar, kamu ikut terbantu' : 'Kamu membantunya belajar', null, sudah('skb' + id)) +
      o('traktir', 'cauldron', '#fed7aa', 'Traktir di kantin', p.tr === 'Pelit' ? 'Dia paling senang ditraktir' : '', rp(harga(25e3)), sudah('skr' + id)) +
      KS.item('hdhPilih', id, 'herb', '#bbf7d0', 'Beri hadiah', 'Pilih sesuai seleranya');
    h += `<div class="sec">Hubungan</div>`;
    if (s.club && !inClub && kelas) h += o('ajak', 'panji', '#bfdbfe', 'Ajak masuk ' + KS.CLUBS[s.club.i][0], 'Butuh kedekatan 50 · lebih mudah kalau hobinya cocok', null, p.rel < 50);
    if (p.type !== 'Sahabat' && p.type !== 'Pacar') h += o('sahabat', 'heart', '#fbcfe8', 'Jadikan sahabat', 'Butuh kedekatan 80 · masuk daftar Relasi', null, p.rel < 80);
    if (S().age >= 13 && p.g !== S().g && p.type !== 'Pacar' && !KS.partner()) h += o('tembak', 'ring', '#fbcfe8', 'Nyatakan perasaan', 'Butuh kedekatan 70 · rupawan membantu', null, p.rel < 70);
    if (kelas && p.st === 'rival') h += o('damai', 'lotus', '#bbf7d0', 'Berdamai', 'Akhiri persaingan');
    else if (kelas && !SK.rival() && p.type !== 'Pacar') h += o('rival', 'sword', '#fecaca', 'Tantang jadi rival nilai', 'Kalahkan nilainya di rapor untuk bonus bahagia');
    KS.sheet(p.name, h, null, back(kelas ? 'tm' : 'club'));
  };

  V.guruOrang = g => {
    const s = sek(), id = g.id, m = SK.mp(g.mp), uj = s.uj[g.mp];
    let h = `<div class="pv"><div class="pva">${KS.av(g)}</div><div><b>${esc(g.name)}</b><p class="sub">${ist().guru} ${esc(m ? m.n : '')}${id === s.wali ? ' · ' + ist().wali : ''} · ${g.age} tahun</p>${KS.wbar(SK.opLabel(g.op), g.op, '#a855f7')}</div></div>`;
    h += `<p class="qt">“${esc(D().guruKata[g.tr] || '')}”</p>` + INTI.baris('Sifat', esc(g.tr)) + `<p class="story">${esc(DATA.npc.sifat[g.tr] || '')}</p>` +
      INTI.baris('Nilaimu di mapel ini', m ? s.nil[g.mp] : '-') + INTI.baris('Ujianmu', uj != null ? uj : 'belum');
    const o = (k, ic, bg, t, s2, rr, dis) => act(`g|${k}|${id}`, ic, bg, t, s2, rr, dis);
    h += `<div class="sec">Interaksi</div>` +
      o('tanya', 'book', '#bfdbfe', 'Tanya materi', 'Persiapan ujian & nilai harian naik', null, sudah('sgt' + id)) +
      o('bantu', 'heart', '#fbcfe8', 'Bantu ' + (kampus() ? 'siapkan kuliah' : 'bawakan buku & rapikan kelas'), 'Penilaian naik, karma naik', null, sudah('sgb' + id)) +
      o('oleh', 'cauldron', '#fed7aa', 'Bawakan oleh-oleh', g.tr === 'Pelit' ? 'Dia sangat menghargainya' : 'Sedikit menaikkan penilaian', rp(harga(60e3)), sudah('sgo' + id)) +
      (uj != null && uj < 70 && !s.rem[g.mp] ? act('rem|' + g.mp, 'book', '#fecaca', 'Minta remedial', 'Ulang ujian, nilai maksimal 70') : '') +
      (uj != null ? o('protes', 'fist', '#fecaca', 'Protes nilai ujian', 'Berhasil kalau dia suka padamu · bisa membuatnya kesal', null, sudah('sgp' + id)) : '') +
      (s.jen >= 3 ? o('rek', 'scroll', '#fde68a', 'Minta surat rekomendasi', s.rek ? 'Sudah punya dari ' + s.rek : 'Butuh penilaian 70 · syarat beasiswa', null, !!s.rek || g.op < 70) : '');
    KS.sheet(g.name, h, null, back('gr'));
  };

  V.club = () => {
    const s = sek(), I = ist();
    if (!s.club) {
      let h = `<p class="sub">Pilih ${I.club.toLowerCase()}. Skill ekskul naik lewat latihan dan menentukan hasil lomba. Hanya bisa ikut satu.</p>`;
      h += KS.CLUBS.map((c, i) => { const inf = D().clubInfo[i]; return inf ? act('club|' + i, inf[3], '#bfdbfe', c[0], `${inf[0]} Andalan: ${({ hea: 'sehat', sma: 'cerdas', hap: 'bahagia', karma: 'karma' })[inf[1]]}.`, null, S().age < 8) : '' }).join('');
      return KS.sheet(I.club, h, null, back('hub'));
    }
    const c = s.club, inf = D().clubInfo[c.i], L = D().lomba, nx = L[c.tier];
    let h = `<div class="wcard"><b>${esc(KS.CLUBS[c.i][0])}</b><p class="sub">${esc(inf[0])}</p>${KS.wbar('Skill', c.sk, '#3b82f6')}` +
      INTI.baris('Jabatan', D().jabatanClub[c.jab]) + INTI.baris('Lama bergabung', c.th + ' tahun') +
      INTI.baris('Juara tertinggi', c.tier ? L[c.tier - 1][0] : 'belum pernah') + `</div>`;
    h += `<div class="sec">Latihan & lomba</div>` +
      act('clat', 'gym', '#fecaca', 'Latihan rutin', `Skill naik sesuai ${({ hea: 'kesehatan', sma: 'kecerdasan', hap: 'kebahagiaan', karma: 'karma' })[inf[1]]} · sisa ${INTI.sisa('clat', 3)}×`, null, !INTI.sisa('clat', 3)) +
      act('clint', 'fist', '#fed7aa', 'Latihan intensif', 'Skill naik banyak · sehat turun', rp(harga(300e3)), sudah('clint')) +
      (nx ? act('clom', 'crown', '#fde68a', `Ikut ${inf[2]} tingkat ${nx[0]}`, `Butuh skill ${Math.max(0, nx[1] - 15)}+ · hadiah ${rp(nx[2])}`, null, sudah('clom') || c.sk < nx[1] - 15) : '<p class="story">Sudah juara tingkat internasional!</p>');
    h += `<div class="sec">Jabatan</div>`;
    if (c.jab === 0) h += act('cjab', 'medali', '#bfdbfe', 'Ajukan diri jadi pengurus', 'Butuh skill 30 & 1 tahun', null, sudah('cjab') || c.sk < 30 || c.th < 1);
    else if (c.jab === 1) h += act('cjab', 'medali', '#bfdbfe', 'Ajukan diri jadi wakil ketua', 'Butuh skill 50', null, sudah('cjab') || c.sk < 50);
    else if (c.jab === 2) h += act('cjab', 'crown', '#fde68a', 'Ikut pemilihan ketua', 'Suara anggota tergantung kedekatan & skill', null, sudah('cjab') || c.sk < 60);
    else h += `<p class="story">Aku ketua ${esc(KS.CLUBS[c.i][0])}.</p>` + act('cacara', 'music', '#fbcfe8', 'Adakan acara ekskul', 'Anggota makin akrab, ketenaran naik', rp(harga(400e3)), sudah('cacara'));
    h += `<div class="sec">Anggota (${c.ang.length})</div>` + c.ang.map(SK.org).filter(Boolean).map(p => nav('org:' + p.id, KS.av(p), '', p.name, `${s.tm.includes(p.id) ? 'Teman sekelas · ' : ''}${p.tr} · hobi ${p.hobi}`, `${p.rel}%`)).join('');
    if (c.win.length) h += `<div class="sec">Riwayat lomba</div>` + c.win.map(w => `<p class="story"><b>Umur ${w.a}</b> · ${esc(w.t)}</p>`).join('');
    h += `<div class="sec">Lainnya</div>` + act('ckel', 'skull', '#e5e7eb', 'Keluar dari ekskul', 'Skill dan jabatan hilang');
    KS.sheet(KS.CLUBS[c.i][0], h, null, back('hub'));
  };

  V.tempat = () => {
    const k = kampus();
    KS.sheet(k ? 'Tempat di kampus' : 'Tempat di sekolah',
      nav('kantin', 'cauldron', '#fed7aa', k ? 'Kantin kampus' : 'Kantin', 'Jajan & dengar gosip') +
      nav('perpus', 'book', '#bfdbfe', 'Perpustakaan', `Belajar & pinjam buku · ${S().bukuTot} buku dibaca`) +
      nav('lapangan', 'gym', '#fecaca', k ? 'Lapangan olahraga' : 'Lapangan', 'Olahraga & main bareng') +
      nav('uks', 'cross', '#fff', k ? 'Klinik kampus' : 'UKS', 'Istirahat & piket kesehatan'), null, back('hub'));
  };
  V.kantin = () => {
    let h = `<p class="sub">Uangku: ${rp(S().money)} · jajan sisa ${INTI.sisa('kan', 3)}× tahun ini</p><div class="sec">Menu</div>`;
    h += D().kantin.map((m, i) => act('jajan|' + i, 'cauldron', '#fed7aa', m[0], m[3], rp(harga(m[1])), !INTI.sisa('kan', 3))).join('');
    h += `<div class="sec">Lainnya</div>` + act('gosip', 'phone', '#fbcfe8', 'Dengar gosip', 'Tahu kesukaan seorang teman', null, sudah('gosip'));
    KS.sheet('Kantin', h, null, back('tempat'));
  };
  V.perpus = () => {
    let h = `<p class="sub">Buku dibaca: ${S().bukuTot}. Tiap 5 buku membuka gelar baru.</p>` +
      act('pinjam', 'book', '#bfdbfe', 'Pinjam & baca buku', `Cerdas naik, persiapan mapel terkait naik · sisa ${INTI.sisa('buk', 2)}×`, null, !INTI.sisa('buk', 2));
    h += `<div class="sec">Belajar mapel (sisa ${INTI.sisa('bel', 4)}×)</div>` + SK.mapel().map(m => act('bel|' + m.k, m.ic, '#ddd6fe', 'Belajar ' + m.n, `Persiapan ${sek().siap[m.k] || 0}/100`, null, !INTI.sisa('bel', 4))).join('');
    KS.sheet('Perpustakaan', h, null, back('tempat'));
  };
  V.lapangan = () => {
    const pj = SK.mapel().find(m => m.t === 'pjok');
    KS.sheet('Lapangan',
      act('olah', 'gym', '#fecaca', 'Olahraga', 'Sehat naik' + (pj ? `, nilai ${pj.n} naik` : ''), null, sudah('lap')) +
      act('bola', 'bola', '#bfdbfe', 'Main bareng teman', 'Akrab dengan 3 teman, sehat & bahagia naik', null, sudah('lbb')) +
      act('lari', 'hourglass', '#fde68a', 'Tes kebugaran', 'Mini-game · makin tepat makin sehat', null, sudah('ltb')), null, back('tempat'));
  };
  V.uks = () => {
    KS.sheet(kampus() ? 'Klinik kampus' : 'UKS',
      `<p class="sub">Kesehatanku ${S().hea}%.${S().ill ? ' Aku sedang sakit, sebaiknya juga ke dokter.' : ''}</p>` +
      act('rehat', 'cross', '#fff', 'Istirahat', S().hea < 60 ? 'Sehat naik' : 'Sekadar tiduran sebentar', null, sudah('uks')) +
      act('piket', 'heart', '#fbcfe8', 'Piket kesehatan', 'Karma naik, wali kelas senang', null, sudah('pmr')), null, back('tempat'));
  };

  V.osis = () => {
    const s = sek(), o = s.osis, I = ist();
    let h = `<div class="wcard"><b>${I.osis}</b>` + INTI.baris('Jabatan', D().jabatanOsis[o.jab]) + INTI.baris('Kinerja program', o.kin) + INTI.baris('Popularitas', SK.pop()) + (o.jab ? INTI.baris('Persiapan kampanye', o.kmp + '/3') : '') + `</div>`;
    if (!o.jab) h += act('odaftar', 'scroll', '#bfdbfe', 'Daftar jadi anggota', 'Ikut seleksi wawancara (3 soal)', null, sudah('odaftar'));
    else {
      h += `<div class="sec">Program kerja</div>` + act('oprog', 'heart', '#fbcfe8', 'Jalankan program kerja', `Karma & kinerja naik, teman makin kenal · sisa ${INTI.sisa('opk', 2)}×`, null, !INTI.sisa('opk', 2));
      if (o.jab < 3) h += act('onaik', 'medali', '#bfdbfe', `Ajukan jadi ${D().jabatanOsis[o.jab + 1].toLowerCase()}`, `Butuh kinerja ${o.jab === 1 ? 20 : 40}`, null, sudah('onaik') || o.kin < (o.jab === 1 ? 20 : 40));
      if (o.jab < 4) h += `<div class="sec">Pemilihan ketua</div>` +
        act('oposter', 'scroll', '#fef3c7', 'Pasang poster kampanye', 'Persiapan kampanye +1', rp(harga(150e3)), o.kmp >= 3 || sudah('oposter')) +
        act('opidato', 'music', '#ddd6fe', 'Latihan pidato', 'Soal bahasa · persiapan kampanye +1 kalau bagus', null, o.kmp >= 3 || sudah('opidato')) +
        act('ovote', 'crown', '#fde68a', 'Maju pemilihan ketua', 'Suara dari popularitas, karma, kampanye', null, sudah('ovote'));
      else h += `<p class="story">Aku ketua ${I.osis}. Setiap tahun karma dan ketenaran naik.</p>`;
      h += act('okeluar', 'skull', '#e5e7eb', 'Mundur dari ' + I.osis, '');
    }
    KS.sheet(I.osis, h, null, back('hub'));
  };

  V.jur = () => {
    const s = sek(), J = D().jurusan;
    if (s.jur != null) return KS.sheet('Jurusan', `<p class="sub">Jurusanku: <b>${J[s.jur][0]}</b>. ${esc(J[s.jur][3])}</p><p class="story">Jurusan kuliah yang cocok: ${J[s.jur][2].map(x => INTI.chip(esc(x))).join('')}</p><p class="story">Jurusan kuliah lain hanya bisa dipilih kalau rapor terakhir SMA-mu 85 ke atas.</p>`, null, back('hub'));
    const skor = j => { const ks = [['ipa'], ['ips'], ['bhs', 'ing']][j]; const v = ks.map(k => s.nil[k]).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : '-' };
    let h = `<p class="sub">Pilih jurusan SMA. Pilihan ini permanen dan menentukan mapel serta jurusan kuliah yang terbuka.</p>`;
    h += J.map((j, i) => act('jur|' + i, ['herb', 'money', 'book'][i], '#ddd6fe', j[0], j[3], 'nilai ' + skor(i))).join('');
    KS.sheet('Pilih jurusan', h, null, back('hub'));
  };

  SK.syaratBeasiswa = () => {
    const lr = sek().rap[sek().rap.length - 1] || SK.lastRap(), juara = S().prestasi.some(p => /tingkat (Provinsi|Nasional|Internasional)/.test(p.t));
    return { rata: lr && lr.rata >= 85, rank: lr && lr.rank <= 3, juara, rek: !!sek().rek };
  };
  V.beasiswa = () => {
    const s = sek(), q = SK.syaratBeasiswa(), ok = (q.rata || q.rank || q.juara) && q.rek, c = x => x ? '✓' : '✗';
    let h = E().schol ? `<p class="sub">Aku penerima beasiswa penuh. ${kampus() ? 'Pertahankan IPK minimal 3.00 (nilai rata-rata 75) atau beasiswa dicabut.' : 'Biaya kuliahku nanti gratis.'}</p>` :
      `<p class="sub">Beasiswa penuh membebaskan biaya kuliah (Rp 40 jt/tahun). Penuhi salah satu prestasi dan punya surat rekomendasi, lalu ikut seleksi 5 soal (minimal benar 4).</p>` +
      INTI.baris('Rapor terakhir rata-rata 85+', c(q.rata)) + INTI.baris('Atau ranking 3 besar', c(q.rank)) + INTI.baris('Atau juara lomba tingkat provinsi+', c(q.juara)) +
      INTI.baris('Surat rekomendasi ' + ist().guru.toLowerCase(), q.rek ? '✓ ' + esc(s.rek) : '✗ (minta ke ' + ist().guru.toLowerCase() + ' yang menilaimu 70+)') +
      act('bsw', 'crown', '#fde68a', 'Ikut seleksi beasiswa', ok ? 'Sekali setahun' : 'Syarat belum terpenuhi', null, !ok || sudah('bsw'));
    KS.sheet('Beasiswa', h, null, back('hub'));
  };

  V.ta = () => {
    const s = sek(), g = SK.org(s.gr[SK.mapel()[0].k]), B = ['Proposal', 'Penelitian', 'Analisis & penulisan', 'Sidang'];
    let h = `<p class="sub">Selesaikan 4 tahap sebelum akhir tahun terakhir, atau kelulusan molor setahun.</p>` +
      B.map((b, i) => INTI.baris(b, s.ta > i ? '✓ selesai' : s.ta === i ? 'sedang dikerjakan' : '-')).join('') +
      INTI.baris('Pembimbing', g ? `${esc(g.name)} · ${SK.opLabel(g.op)}` : '-');
    h += s.ta < 4 ? act('ta', 'scroll', '#fde68a', 'Kerjakan: ' + B[s.ta], `3 soal (minimal benar 2) · sisa ${INTI.sisa('ta', 3)}×`, null, !INTI.sisa('ta', 3)) +
      act('bimb', 'book', '#bfdbfe', 'Bimbingan dengan pembimbing', 'Kalau dia suka padamu, satu tahap langsung beres', null, sudah('bimb')) : '<p class="story">Tugas akhir selesai! Tinggal menunggu wisuda.</p>';
    KS.sheet(s.jen === 5 ? 'Tesis' : 'Skripsi', h, null, back('hub'));
  };

  V.rapor = () => {
    const r = S().rapor;
    let h = r.length ? '' : '<p class="sub">Belum ada rapor.</p>';
    if (sek()) h += `<p class="sub">Nilai sementara tahun ini: ${SK.rata()}${kampus() ? ' · IPK ' + SK.ipk(SK.rata()) : ''}</p>` + SK.mapel().map(m => INTI.baris(esc(m.n), sek().nil[m.k] + (sek().uj[m.k] != null ? ` · ujian ${sek().uj[m.k]}` : ''))).join('');
    if (r.length) h += `<div class="sec">Riwayat rapor</div>` + r.slice().reverse().map(x => `<p class="story"><b>Umur ${x.a}</b> · ${esc(x.sk)} ${esc(x.kls)} · rata-rata ${x.rata}${x.jen >= 4 ? ' (IPK ' + SK.ipk(x.rata) + ')' : ''} · ranking ${x.rank}/30</p>`).join('');
    if (S().prestasi.length) h += `<div class="sec">Prestasi</div>` + S().prestasi.slice().reverse().map(p => `<p class="story"><b>Umur ${p.a}</b> · ${esc(p.t)}</p>`).join('');
    KS.sheet('Rapor & prestasi', h, null, sek() ? back('hub') : () => KS.tab('karier'));
  };

  /* ============================================================
     AKSI
     ============================================================ */
  const prestasi = t => S().prestasi.push({ a: S().age, t });
  SK.gabungClub = (i, diam) => {
    const s = sek(); S().club = i;
    s.club = { i, sk: Math.round(cl(S()[D().clubInfo[i][1]] / 5, 0, 30)), jab: 0, th: 0, tier: 0, ang: [], win: [] };
    for (let k = 0; k < 5; k++) s.club.ang.push(buatAnggota(i));
    SK.teman().forEach(p => { if (p.hobi && KS.CLUBS[i][0].split(' ').some(w => p.hobi.includes(w)) && Math.random() < .7) s.club.ang.push(p.id) });
    if (!diam) return res(D().clubInfo[i][3], '#bfdbfe', `Aku bergabung dengan ${ist().club.toLowerCase()} ${KS.CLUBS[i][0]}. Ada ${s.club.ang.length} anggota yang menyambutku.`);
  };
  const statClub = () => S()[D().clubInfo[sek().club.i][1]];

  SK.a = {
    /* --- pelajaran --- */
    pr(k) {
      const s = sek(), m = SK.mp(k), pr = s.pr.find(x => x.mp === k); if (!pr || pr.done) return;
      SK.uji(m, 3, pr.j + ' · ' + m.n, (pct, b, n) => {
        const g = SK.guru(k); pr.done = 1; pr.skor = Math.round(pct);
        s.nil[k] = Math.round(cl(s.nil[k] * .7 + pct * .3 + (g && g.op >= 70 ? 2 : 0)));
        if (g) g.op = cl(g.op + (pct >= 67 ? 3 : pct >= 34 ? 0 : -3));
        res('book', '#bfdbfe', `Aku mengerjakan "${pr.j}" (${m.n}): benar ${b} dari ${n}. Nilai harian ${m.n} sekarang ${s.nil[k]}.` + (g && g.op >= 70 ? ` ${g.name} memberi nilai plus.` : ''));
      });
    },
    ctk(k, id) {
      const s = sek(), m = SK.mp(k), pr = s.pr.find(x => x.mp === k), f = SK.org(id), g = SK.guru(k); if (!pr || pr.done || !f) return;
      const pk = cl(.15 + (60 - (g ? g.op : 50)) / 150 + (g && g.tr === 'Pemarah' ? .1 : 0) - (g && g.tr === 'Penyayang' ? .05 : 0), .05, .6);
      pr.done = 1; KS.fx({ karma: -1 });
      if (Math.random() < pk) {
        pr.skor = 0; s.nil[k] = cl(s.nil[k] - 8); if (g) { g.op = cl(g.op - 15); KS.mem(g, 'Memergokiku menyontek') } f.rel = cl(f.rel - 5); KS.fx({ hap: -4 });
        return res('skull', '#fecaca', `Ketahuan! ${g ? g.name : 'Guru'} melihat tugasku sama persis dengan punya ${f.name}. Nilai tugasku nol dan kami berdua dimarahi.`);
      }
      pr.skor = cl(f.nl - 5); s.nil[k] = Math.round(cl(s.nil[k] * .7 + pr.skor * .3)); f.rel = cl(f.rel - 1);
      res('mask', '#e5e7eb', `Aku menyalin tugas ${m.n} milik ${f.name}. Lolos, skor ${pr.skor}. Tapi aku tidak benar-benar paham materinya.`);
    },
    bel(k) {
      const s = sek(), m = SK.mp(k); if (!m || !INTI.kuota('bel', 4, 'Sudah 4× belajar tahun ini. Istirahat dulu.')) return;
      const n = Math.round(12 + S().sma / 10); s.siap[k] = cl((s.siap[k] || 0) + n); s.nil[k] = cl(s.nil[k] + 1); KS.fx({ sma: 1, hap: -1 });
      res('book', '#ddd6fe', `Aku belajar ${m.n} dengan serius. Persiapan ujian ${m.n} sekarang ${s.siap[k]}/100.`);
    },
    les(k) {
      const s = sek(), m = SK.mp(k); if (sudah('les' + k)) return KS.toast('Sudah ikut les mapel ini tahun ini');
      if (!INTI.bayar(harga(600e3), 'Les ' + m.n, 'sekolah')) return; S().done['les' + k] = 1;
      s.siap[k] = cl((s.siap[k] || 0) + 30); s.nil[k] = cl(s.nil[k] + 2);
      res('scroll', '#fef3c7', `Aku ikut les ${m.n}. Persiapan ujian naik jadi ${s.siap[k]}/100.`);
    },
    uj(k) {
      const s = sek(), m = SK.mp(k); if (s.uj[k] != null) return;
      SK.uji(m, 4, 'Ujian ' + m.n, (pct, b, n) => {
        const g = SK.guru(k); s.uj[k] = Math.round(cl(pct * .75 + (s.siap[k] || 0) * .25)); if (g) g.op = cl(g.op + (s.uj[k] >= 80 ? 4 : s.uj[k] < 50 ? -3 : 0));
        res(s.uj[k] >= 70 ? 'medali' : 'book', s.uj[k] >= 70 ? '#bbf7d0' : '#fecaca', `Ujian ${m.n}: benar ${b} dari ${n}, ditambah persiapan ${s.siap[k] || 0}. Nilai ujianku ${s.uj[k]}.` + (s.uj[k] < 70 ? ' Aku bisa minta remedial.' : ''));
      });
    },
    rem(k) {
      const s = sek(), m = SK.mp(k); if (s.rem[k]) return; s.rem[k] = 1;
      SK.uji(m, 3, 'Remedial ' + m.n, (pct, b, n) => {
        const lama = s.uj[k]; if (b >= 2) s.uj[k] = Math.max(lama, 70);
        res('book', '#bfdbfe', b >= 2 ? `Remedial ${m.n} berhasil (benar ${b}/${n}). Nilai ujian naik dari ${lama} ke ${s.uj[k]}.` : `Remedial ${m.n} gagal (benar ${b}/${n}). Nilai tetap ${lama}.`);
      });
    },
    /* --- teman --- */
    t(k, id) {
      const s = sek(), p = SK.org(id); if (!p) return; let t = '';
      if (k === 'ngobrol') {
        if (!sekali('skt' + id)) return;
        const d = { Ceria: 7, Humoris: 6, Penyayang: 6, Pendiam: 3, Pemarah: 3 }[p.tr] || 5; p.rel = cl(p.rel + d); KS.fx({ hap: 2 });
        t = `Aku ngobrol dengan ${p.name}. "${ch(D().obrolan[p.tr] || ['Hai!'])}"` + INTI.pelajari(p);
      } else if (k === 'belajar') {
        if (!sekali('skb' + id)) return;
        const lemah = SK.mapel().slice().sort((a, b) => s.nil[a.k] - s.nil[b.k])[0];
        p.rel = cl(p.rel + 4); s.siap[lemah.k] = cl((s.siap[lemah.k] || 0) + (p.nl > SK.rata() ? 15 : 8));
        if (p.nl > SK.rata()) KS.fx({ sma: 2 }); else { p.nl = cl(p.nl + 2); KS.fx({ karma: 1 }) }
        if (p.rel >= 60 && !(p.mem || []).length) KS.mem(p, 'Belajar bareng sampai sore');
        t = p.nl > SK.rata() ? `${p.name} mengajariku ${lemah.n}. Persiapan ujianku naik.` : `Aku mengajari ${p.name}. Sambil mengajar, aku ikut mengulang ${lemah.n}.`;
      } else if (k === 'traktir') {
        if (sudah('skr' + id)) return KS.toast('Sudah mentraktirnya tahun ini');
        if (!INTI.bayar(harga(25e3), 'Traktir ' + p.name, 'sekolah')) return; S().done['skr' + id] = 1;
        p.rel = cl(p.rel + (p.tr === 'Pelit' ? 10 : 6)); t = `Aku mentraktir ${p.name} di kantin. ` + (p.tr === 'Pelit' ? '"Wah, serius? Makasih banget!"' : '"Makasih ya, lain kali gantian."');
      } else if (k === 'ajak') {
        const c = s.club; if (!c || c.ang.includes(id)) return;
        const cocok = KS.CLUBS[c.i][0].split(' ').some(w => p.hobi.includes(w));
        if (p.rel >= 60 || (cocok && p.rel >= 50)) { c.ang.push(id); p.rel = cl(p.rel + 3); KS.mem(p, 'Kuajak masuk ' + KS.CLUBS[c.i][0]); t = `${p.name} setuju masuk ${KS.CLUBS[c.i][0]}!` + (cocok ? ' Kebetulan memang hobinya.' : '') }
        else t = `${p.name}: "Hmm, nanti aku pikir-pikir dulu ya." (Butuh kedekatan 60, atau 50 kalau hobinya cocok.)`;
      } else if (k === 'sahabat') {
        if (p.rel < 80) return KS.toast('Butuh kedekatan 80');
        SK.pindah(p, 'Sahabat'); KS.mem(p, 'Resmi jadi sahabatku'); KS.fx({ hap: 8 });
        t = `${p.name} dan aku resmi bersahabat! Dia sekarang ada di daftar Relasi.`;
      } else if (k === 'tembak') {
        if (KS.partner()) return KS.toast('Kamu sudah punya pasangan');
        const skor = p.rel + S().loo / 3 + (p.tr === 'Penyayang' ? 10 : 0) + (p.tr === 'Pemarah' ? -5 : 0);
        if (skor >= 95) { SK.pindah(p, 'Pacar'); p.rel = cl(p.rel + 10); KS.mem(p, 'Jadian denganku di sekolah'); KS.fx({ hap: 15 }); t = `Aku menyatakan perasaan ke ${p.name}... dan dia bilang "Aku juga suka kamu"! Kami resmi pacaran.` }
        else { p.rel = cl(p.rel - 10); KS.mem(p, 'Menolak pernyataan cintaku'); KS.fx({ hap: -8 }); t = `Aku menyatakan perasaan ke ${p.name}. "Maaf... aku anggap kamu teman." (Kedekatan dan penampilan menentukan peluangnya.)` }
      } else if (k === 'rival') {
        p.st = 'rival'; p.rel = cl(p.rel - 10); KS.mem(p, 'Jadi rival nilaiku'); t = `Aku menantang ${p.name} bersaing nilai di rapor. "Oke, siapa takut!"`;
      } else if (k === 'damai') {
        p.st = ''; p.rel = cl(p.rel + 10); KS.mem(p, 'Berdamai setelah bersaing'); t = `Aku dan ${p.name} sepakat berhenti bersaing. Rasanya lega.`;
      }
      res(KS.av(p), '#fbcfe8', t);
    },
    /* --- guru --- */
    g(k, id) {
      const s = sek(), g = SK.org(id); if (!g) return; const m = SK.mp(g.mp); let t = '';
      if (k === 'tanya') {
        if (!sekali('sgt' + id)) return;
        if (m) { s.siap[g.mp] = cl((s.siap[g.mp] || 0) + 20); s.nil[g.mp] = cl(s.nil[g.mp] + 2) }
        g.op = cl(g.op + (g.tr === 'Pemarah' ? 1 : 3)); t = `Aku bertanya materi ${m ? m.n : ''} ke ${g.name}. ` + (g.tr === 'Pemarah' ? '"Makanya, perhatikan waktu saya menjelaskan." Tapi dia tetap menjelaskan.' : '"Pertanyaan bagus!" Aku jadi lebih paham.');
      } else if (k === 'bantu') {
        if (!sekali('sgb' + id)) return; g.op = cl(g.op + 5); KS.fx({ karma: 1 }); t = `Aku membantu ${g.name}. "Terima kasih, kamu anak yang baik."`;
      } else if (k === 'oleh') {
        if (sudah('sgo' + id)) return KS.toast('Sudah tahun ini'); if (!INTI.bayar(harga(60e3), 'Oleh-oleh untuk ' + g.name, 'sekolah')) return; S().done['sgo' + id] = 1;
        const d = g.tr === 'Pelit' ? 8 : g.tr === 'Pemarah' ? 2 : 4; g.op = cl(g.op + d); t = `Aku membawakan oleh-oleh untuk ${g.name}. ` + (d >= 8 ? 'Dia tersenyum lebar.' : d <= 2 ? '"Tidak perlu repot-repot," katanya datar.' : '"Wah, terima kasih."');
      } else if (k === 'protes') {
        if (!sekali('sgp' + id)) return;
        if (g.op >= 60 && g.tr !== 'Pemarah') { s.uj[g.mp] = cl(s.uj[g.mp] + 5); t = `Aku menjelaskan jawabanku dengan sopan. ${g.name} memeriksa ulang dan menambah 5 poin. Nilai ujianku jadi ${s.uj[g.mp]}.` }
        else { g.op = cl(g.op - 8); t = `${g.name} menolak protesku. "Nilai itu sudah final." Sepertinya dia jadi agak kesal.` }
      } else if (k === 'rek') {
        if (g.op < 70) return KS.toast('Butuh penilaian 70'); s.rek = g.name; KS.mem(g, 'Menulis surat rekomendasi untukku'); t = `${g.name} menuliskan surat rekomendasi beasiswa untukku. "Saya percaya kamu bisa."`;
      }
      res(KS.av(g), '#fef3c7', t);
    },
    /* --- ekskul --- */
    club(i) { if (sek().club) return; SK.gabungClub(+i) },
    clat() {
      const c = sek().club; if (!c || !INTI.kuota('clat', 3, 'Sudah 3× latihan tahun ini')) return;
      const n = Math.round(3 + statClub() / 25 + (c.jab >= 3 ? 1 : 0)); c.sk = cl(c.sk + n); c.ang.map(SK.org).filter(Boolean).forEach(p => p.rel = cl(p.rel + 1)); KS.fx({ hap: -1 });
      res(D().clubInfo[c.i][3], '#bfdbfe', `Aku latihan ${KS.CLUBS[c.i][0]} bersama anggota lain. Skill naik ${n} jadi ${c.sk}.`);
    },
    clint() {
      const c = sek().club; if (!c || sudah('clint')) return; if (!INTI.bayar(harga(300e3), 'Latihan intensif ' + KS.CLUBS[c.i][0], 'sekolah')) return; S().done.clint = 1;
      const n = Math.round(8 + statClub() / 20); c.sk = cl(c.sk + n); KS.fx({ hea: -3 });
      res('fist', '#fed7aa', `Latihan intensif seminggu penuh. Badan pegal, tapi skill ${KS.CLUBS[c.i][0]} naik ${n} jadi ${c.sk}.`);
    },
    clom() {
      const c = sek().club, L = D().lomba, t = L[c.tier], inf = D().clubInfo[c.i]; if (!t || !sekali('clom')) return;
      const skor = c.sk * .6 + statClub() * .3 + (c.jab >= 3 ? 5 : 0) + R(0, 20);
      if (skor >= t[1]) {
        c.tier++; INTI.terima(t[2], `Hadiah ${inf[2]} tingkat ${t[0]}`, 'hadiah'); KS.fx({ fame: t[3], hap: 8 });
        const nm = `Juara ${inf[2]} tingkat ${t[0]}`; c.win.push({ a: S().age, t: nm }); prestasi(nm);
        c.ang.map(SK.org).filter(Boolean).forEach(p => { p.rel = cl(p.rel + 3) });
        return res('crown', '#fde68a', `${nm}! Kami membawa pulang piala dan hadiah ${rp(t[2])}. Tingkat berikutnya terbuka.`);
      }
      KS.fx({ hap: -3 }); res('medali', '#e5e7eb', `Aku ikut ${inf[2]} tingkat ${t[0]}, tapi kalah di babak akhir. Skill ${c.sk} masih kurang, latihan lagi!`);
    },
    cjab() {
      const c = sek().club; if (!c || !sekali('cjab')) return; const J = D().jabatanClub;
      if (c.jab < 2) { c.jab++; KS.fx({ karma: 1 }); return res('medali', '#bfdbfe', `Aku diangkat jadi ${J[c.jab].toLowerCase()} ${KS.CLUBS[c.i][0]}.`) }
      const ang = c.ang.map(SK.org).filter(Boolean), rr = ang.reduce((a, p) => a + p.rel, 0) / Math.max(1, ang.length);
      const suara = Math.round(cl(35 + (rr - 50) * .5 + c.sk / 5 + R(-10, 10), 5, 95));
      if (suara >= 50) { c.jab = 3; KS.fx({ fame: 2, hap: 8 }); prestasi('Ketua ' + KS.CLUBS[c.i][0]); return res('crown', '#fde68a', `Aku terpilih jadi ketua ${KS.CLUBS[c.i][0]} dengan ${suara}% suara!`) }
      KS.fx({ hap: -4 }); res('skull', '#e5e7eb', `Aku kalah dalam pemilihan ketua, hanya dapat ${suara}% suara. Dekati anggota lain dan tingkatkan skill.`);
    },
    cacara() {
      const c = sek().club; if (!c || c.jab < 3 || sudah('cacara')) return; if (!INTI.bayar(harga(400e3), 'Acara ' + KS.CLUBS[c.i][0], 'sekolah')) return; S().done.cacara = 1;
      c.ang.map(SK.org).filter(Boolean).forEach(p => p.rel = cl(p.rel + 5)); KS.fx({ fame: 1, karma: 1, hap: 4 });
      res('music', '#fbcfe8', `Aku mengadakan acara ${KS.CLUBS[c.i][0]}. Semua anggota senang dan makin kompak.`);
    },
    ckel() { const c = sek().club; if (!c) return; const n = KS.CLUBS[c.i][0]; sek().club = null; S().club = null; res('skull', '#e5e7eb', `Aku keluar dari ${n}.`) },
    /* --- tempat --- */
    jajan(i) {
      const m = D().kantin[+i]; if (!INTI.sisa('kan', 3)) return KS.toast('Sudah 3× jajan tahun ini'); if (!INTI.bayar(harga(m[1]), 'Jajan ' + m[0], 'makan')) return; INTI.kuota('kan', 3);
      KS.fx(m[2]); res('cauldron', '#fed7aa', `Aku makan ${m[0].toLowerCase()} di kantin. ${m[3]}`);
    },
    gosip() {
      if (!sekali('gosip')) return; const p = ch(SK.teman().filter(x => x.suka)); if (!p) return res('phone', '#fbcfe8', 'Kantin sepi, tidak ada gosip.');
      const t = INTI.pelajari(p); res('phone', '#fbcfe8', `Aku menguping obrolan di meja sebelah tentang ${p.name}.` + (t || ' Tapi aku tidak dapat info baru.'));
    },
    pinjam() {
      if (!INTI.kuota('buk', 2, 'Sudah pinjam 2 buku tahun ini')) return; const b = ch(D().buku), s = sek();
      const m = SK.mapel().find(x => x.t === b[1]); if (m) s.siap[m.k] = cl((s.siap[m.k] || 0) + 10);
      S().bukuTot++; KS.fx({ sma: 1, hap: 1 }); let t = `Aku membaca "${b[0]}".` + (m ? ` Persiapan ujian ${m.n} ikut naik.` : '');
      if (S().bukuTot % 5 === 0) { const gl = ['Pembaca Pemula', 'Kutu Buku', 'Penjelajah Pustaka', 'Sang Pustakawan', 'Lautan Ilmu'][Math.min(4, S().bukuTot / 5 - 1)]; KS.fx({ sma: 3 }); prestasi(`Gelar perpustakaan: ${gl} (${S().bukuTot} buku)`); t += ` Aku sudah membaca ${S().bukuTot} buku dan mendapat gelar "${gl}"!` }
      res('book', '#bfdbfe', t);
    },
    olah() {
      if (!sekali('lap')) return; const s = sek(), pj = SK.mapel().find(m => m.t === 'pjok'); KS.fx({ hea: 3 }); if (pj) s.nil[pj.k] = cl(s.nil[pj.k] + 3);
      res('gym', '#fecaca', 'Aku lari keliling lapangan dan latihan fisik.' + (pj ? ` Nilai ${pj.n} naik.` : ''));
    },
    bola() {
      if (!sekali('lbb')) return; const ts = SK.teman().sort(() => Math.random() - .5).slice(0, 3); ts.forEach(p => p.rel = cl(p.rel + 3)); KS.fx({ hea: 2, hap: 3 });
      res('bola', '#bfdbfe', `Aku main bareng ${ts.map(p => p.name.split(' ')[0]).join(', ')} sampai sore. Seru!`);
    },
    lari() {
      if (!sekali('ltb')) return;
      INTI.tepat({ judul: 'Tes kebugaran', n: 3, lebar: 12 + S().hea / 5, akhir: b => { KS.fx({ hea: b * 2, hap: b >= 2 ? 2 : 0 }); res('hourglass', '#fde68a', `Tes kebugaran: ${b}/3 tepat. ` + (b === 3 ? 'Fisikku prima!' : b ? 'Lumayan.' : 'Napasku ngos-ngosan.')) } });
    },
    rehat() { if (!sekali('uks')) return; if (S().hea < 60) { KS.fx({ hea: 5 }); res('cross', '#fff', 'Aku beristirahat di ruang kesehatan. Badan terasa lebih baik.') } else { KS.fx({ hap: 1 }); res('cross', '#fff', 'Aku tiduran sebentar di ruang kesehatan. Lumayan, kabur dari pelajaran membosankan.') } },
    piket() { if (!sekali('pmr')) return; const w = SK.org(sek().wali); KS.fx({ karma: 2 }); if (w) w.op = cl(w.op + 2); res('heart', '#fbcfe8', `Aku piket kesehatan dan membantu teman yang pusing saat upacara.${w ? ' ' + w.name + ' memujiku.' : ''}`) },
    /* --- OSIS --- */
    odaftar() {
      if (!sekali('odaftar')) return; const s = sek();
      INTI.kuis({ judul: 'Seleksi ' + ist().osis, topik: ['umum', 'logika', 'bhs'], n: 3, lv: lvSoal(), akhir: b => {
        if (b >= 2 || SK.pop() >= 70) { s.osis.jab = 1; KS.fx({ karma: 1 }); res('crown', '#fde68a', `Aku lolos seleksi (benar ${b}/3) dan resmi jadi anggota ${ist().osis}!`) }
        else res('skull', '#e5e7eb', `Aku gagal seleksi ${ist().osis} (benar ${b}/3). Coba lagi tahun depan.`);
      } });
    },
    oprog() {
      const s = sek(); if (!INTI.kuota('opk', 2, 'Sudah 2× tahun ini')) return; s.osis.kin += 10; KS.fx({ karma: 2 });
      SK.teman().sort(() => Math.random() - .5).slice(0, 3).forEach(p => p.rel = cl(p.rel + 2));
      res('heart', '#fbcfe8', `Aku menjalankan program ${ch(['bakti sosial', 'lomba 17-an', 'kerja bakti kelas', 'pentas seni', 'donor darah', 'seminar motivasi'])}. Kinerja ${s.osis.kin}.`);
    },
    onaik() { const o = sek().osis; if (!sekali('onaik')) return; if (o.kin < (o.jab === 1 ? 20 : 40)) return KS.toast('Kinerja belum cukup'); o.jab++; KS.fx({ karma: 1 }); res('medali', '#bfdbfe', `Aku diangkat jadi ${D().jabatanOsis[o.jab].toLowerCase()} ${ist().osis}.`) },
    oposter() { const o = sek().osis; if (o.kmp >= 3 || sudah('oposter')) return; if (!INTI.bayar(harga(150e3), 'Poster kampanye', 'sekolah')) return; S().done.oposter = 1; o.kmp++; res('scroll', '#fef3c7', `Posterku terpasang di mading dan koridor. Persiapan kampanye ${o.kmp}/3.`) },
    opidato() {
      const o = sek().osis; if (!sekali('opidato')) return;
      INTI.kuis({ judul: 'Latihan pidato', topik: 'bhs', n: 3, lv: lvSoal(), akhir: b => { if (b >= 2) o.kmp = Math.min(3, o.kmp + 1); res('music', '#ddd6fe', b >= 2 ? `Pidatoku makin meyakinkan (benar ${b}/3). Persiapan kampanye ${o.kmp}/3.` : `Pidatoku masih belepotan (benar ${b}/3).`) } });
    },
    ovote() {
      const s = sek(), o = s.osis; if (!sekali('ovote')) return;
      const lawan = SK.teman().filter(p => p.type !== 'Pacar' && p.type !== 'Sahabat').sort((a, b) => b.nl - a.nl)[0];
      const suara = Math.round(cl(30 + (SK.pop() - 50) * .6 + S().karma * .1 + o.kmp * 6 + (o.jab - 1) * 4 + R(-8, 8), 5, 95)); o.kmp = 0;
      if (suara >= 50) { o.jab = 4; KS.fx({ fame: 3, hap: 10 }); prestasi('Ketua ' + ist().osis + ' ' + s.nm); if (lawan) KS.mem(lawan, 'Kalah dariku di pemilihan ketua'); return res('crown', '#fde68a', `Aku terpilih jadi ketua ${ist().osis} dengan ${suara}% suara${lawan ? `, mengalahkan ${lawan.name}` : ''}!`) }
      KS.fx({ hap: -5 }); res('skull', '#e5e7eb', `Aku kalah dalam pemilihan, hanya ${suara}% suara${lawan ? `. ${lawan.name} yang menang` : ''}. Popularitas, karma, dan kampanye menentukan hasilnya.`);
    },
    okeluar() { sek().osis.jab = 0; res('skull', '#e5e7eb', `Aku mundur dari ${ist().osis}.`) },
    /* --- jurusan, beasiswa, tugas akhir --- */
    jur(i) {
      const s = sek(); if (s.jur != null) return; s.jur = +i; S().jurSMA = +i; lengkapiMapel();
      const n = D().jurusan[+i]; res(['herb', 'money', 'book'][+i], '#ddd6fe', `Aku memilih jurusan ${n[0]}. Mapel baru: ${n[1].map(k => D().mapel[k][0]).join(', ')}.`);
    },
    bsw() {
      if (!sekali('bsw')) return;
      INTI.kuis({ judul: 'Seleksi beasiswa', topik: ['mtk', 'ipa', 'logika', 'umum', 'bhs'], n: 5, lv: 3, akhir: b => {
        if (b >= 4) { S().edu.schol = true; KS.fx({ hap: 12, fame: 1 }); prestasi('Penerima beasiswa penuh'); res('crown', '#fde68a', `Aku lolos seleksi beasiswa (benar ${b}/5)! Biaya kuliahku ditanggung penuh.`) }
        else res('book', '#fecaca', `Aku belum lolos seleksi beasiswa (benar ${b}/5, butuh 4). Coba lagi tahun depan.`);
      } });
    },
    ta() {
      const s = sek(); if (s.ta >= 4 || !INTI.kuota('ta', 3, 'Sudah 3× tahun ini')) return; const g = SK.org(s.gr[SK.mapel()[0].k]);
      INTI.kuis({ judul: s.jen === 5 ? 'Tesis' : 'Skripsi', topik: ['logika', 'umum', 'bhs'], n: 3, lv: 3, akhir: b => {
        if (b >= 2) { s.ta++; if (g) g.op = cl(g.op + 3); res('scroll', '#fde68a', `Satu tahap tugas akhir selesai (benar ${b}/3)! Progres ${s.ta}/4.`) }
        else { KS.fx({ hap: -3 }); res('scroll', '#fecaca', `Pembimbing mencoret-coret drafku (benar ${b}/3). Harus revisi.`) }
      } });
    },
    bimb() {
      const s = sek(); if (!sekali('bimb')) return; const g = SK.org(s.gr[SK.mapel()[0].k]); if (!g) return;
      if (g.op >= 60 && s.ta < 4) { s.ta++; res('book', '#bfdbfe', `${g.name} membimbingku dengan sabar. Satu tahap langsung disetujui! Progres ${s.ta}/4.`) }
      else { g.op = cl(g.op + 5); res('book', '#bfdbfe', `${g.name} memberi banyak catatan revisi. Setidaknya dia mulai mengenalku.`) }
    }
  };

  /* ---------- pindahkan NPC sekolah ke Relasi utama ---------- */
  SK.pindah = (p, type) => {
    const s = sek(); delete s.org[p.id]; p.type = type; p.dari = s.nm; p.st = '';
    if (!S().people.includes(p)) S().people.push(p);
  };

  /* ---------- akhir tahun ajaran ---------- */
  SK.akhirTahun = t => {
    const s = sek(), st = S(), ms = SK.mapel(); let auto = 0;
    const akhir = {};
    ms.forEach(m => {
      if (s.uj[m.k] == null) { s.uj[m.k] = Math.round(cl(st.sma * .7 + 22 + (s.siap[m.k] || 0) * .2 + R(-6, 6))); auto++ }
      const pr = s.pr.find(x => x.mp === m.k); if (pr && !pr.done) { s.nil[m.k] = cl(s.nil[m.k] - 10); const g = SK.guru(m.k); if (g) g.op = cl(g.op - 5) }
      akhir[m.k] = Math.round(cl(s.nil[m.k] * .4 + s.uj[m.k] * .6));
    });
    const rata = Math.round(ms.reduce((a, m) => a + akhir[m.k], 0) / ms.length), rank = SK.rank(rata), kls = SK.kls();
    const rec = { a: st.age, sk: s.nm, kls, rata, rank, jen: s.jen }; s.rap.push(rec); st.rapor.push(rec); if (st.rapor.length > 40) st.rapor.shift();
    st.grade = rata;
    const best = ms.slice().sort((a, b) => akhir[b.k] - akhir[a.k])[0];
    let tx = `Rapor ${kls}: rata-rata ${rata}${s.jen >= 4 ? ` (IPK ${SK.ipk(rata)})` : ''}, ranking ${rank} dari 30. Nilai terbaik: ${best.n} (${akhir[best.k]}).` + (auto ? ` ${auto} ujian tidak kuikuti dan dinilai otomatis.` : '');
    if (rank === 1) { KS.fx({ hap: 8, fame: 1 }); st.prestasi.push({ a: st.age, t: `Juara 1 kelas (${kls}, ${s.nm})` }); tx += ' Aku juara kelas!' }
    else if (rank <= 3) KS.fx({ hap: 4 }); else if (rata < 60) KS.fx({ hap: -5 });
    const rv = SK.rival(); if (rv) { if (rata > rv.nl) { KS.fx({ hap: 5 }); tx += ` Aku mengalahkan rivalku ${rv.name} (${rv.nl}).` } else { KS.fx({ hap: -3 }); tx += ` Rivalku ${rv.name} (${rv.nl}) masih lebih unggul.` } }
    if (st.edu.schol && s.jen >= 4 && rata < 75) { st.edu.schol = false; tx += ' IPK-ku di bawah 3.00, beasiswaku dicabut!' }
    t.push(tx);
    if (rata < 50 && s.jen <= 3 && st.edu.cur === s.jen && !s.ulang) { s.ulang = 1; st.edu.yrs += 1; KS.fx({ hap: -10 }); t.push('Nilaiku terlalu rendah (di bawah 50). Aku tidak naik kelas dan harus mengulang setahun.') }
    // tugas akhir: bantuan pasif kalau cukup pintar
    if (s.jen >= 4 && s.ta < 4 && E().yrs <= 2 && st.sma >= 50) s.ta++;
  };

  SK.tahunBaru = () => {
    const s = sek(), st = S();
    SK.mapel().forEach(m => { s.nil[m.k] = Math.round(cl((s.nil[m.k] || 60) * .5 + st.sma * .3 + 15)) });
    s.uj = {}; s.siap = {}; s.rem = {}; s.rek = s.rek; buatPR();
    SK.teman().forEach(p => { p.nl = Math.round(cl(p.nl + R(-3, 3) + (p.tr === 'Ambisius' ? 2 : 0), 35, 99)); if (p.rel > 40) p.rel = cl(p.rel - R(0, 3)) });
    if (s.club) { s.club.th++; if (s.club.jab >= 3) KS.fx({ fame: 1, karma: 1 }) }
    if (s.osis.jab >= 4) KS.fx({ fame: 1, karma: 2 });
    if (s.jen === 3 && s.jur == null && SK.thn() >= 2) { s.jur = st.jurSMA = SK.mapel().length ? (s.nil.ipa >= (s.nil.ips || 0) ? 0 : 1) : 0; lengkapiMapel() }
  };

  SK.lulus = t => {
    const s = sek(), st = S(); if (!s) return;
    let n = 0;
    Object.values(s.org).forEach(p => { if (!p.guru && p.rel >= 70) { SK.pindah(p, 'Teman'); n++ } else if (!p.guru && p.rel >= 50) st.alumni.push({ n: p.name, hobi: p.hobi, tr: p.tr, rel: p.rel, dari: s.nm, nl: p.nl }) });
    if (st.alumni.length > 40) st.alumni.splice(0, st.alumni.length - 40);
    if (t) t.push(`Aku meninggalkan ${s.nm}.` + (n ? ` ${n} teman dekat tetap berhubungan denganku.` : ''));
    st.sek = null; st.club = null;
  };

  return SK;
})();

INTI.daftar({
  id: 'sekolah', dunia: 'fana',
  norm(S) {
    if (!S.rapor) S.rapor = []; if (!S.prestasi) S.prestasi = []; if (!S.alumni) S.alumni = []; if (S.bukuTot == null) S.bukuTot = 0;
    if (!SKL._club) { SKL._club = 1; DATA.sekolah.clubBaru.forEach(c => { if (!KS.CLUBS.some(x => x[0] === c[0])) KS.CLUBS.push(c) }) }
    SKL.ensure();
  },
  tahun(t) {
    const S = KS.S, E = S.edu; if (S.jail) return;
    const s = S.sek;
    if (s) {
      SKL.akhirTahun(t);
      // tugas akhir belum selesai: kelulusan ditunda
      if (s.jen >= 4 && E.cur !== s.jen && E.lv === s.jen && s.ta < 4) {
        E.lv = s.jen - 1; E.cur = s.jen; E.yrs = 1; s.ta = Math.min(4, s.ta + 2);
        for (let i = t.length - 1; i >= 0; i--) if (/Lulus (Sarjana|Magister)|Gelar (Sarjana|Magister)/.test(t[i])) t.splice(i, 1);
        t.push(`${s.jen === 5 ? 'Tesis' : 'Skripsi'}ku belum selesai. Kelulusanku molor setahun.`); KS.fx({ hap: -8 });
      }
      if (E.cur !== s.jen) SKL.lulus(t); else SKL.tahunBaru();
    }
    if (E.cur && !S.sek && S.world !== 'abadi') { const n = SKL.baru(E.cur); t.push(`Aku masuk ${n.nm}, ${SKL.kls()}. Ada ${n.tm.length} teman baru di kelasku.`) }
    // uang saku dari orang tua
    if (E.cur && S.people.some(p => p.alive && (p.type === 'Ayah' || p.type === 'Ibu'))) {
      const n = Math.round([0, 1e6, 2e6, 3e6, 6e6, 6e6][E.cur] * [.4, 1, 3, 3][S.fam || 0]); INTI.terima(n, 'Uang saku setahun dari orang tua', 'saku');
    }
  },
  karier() {
    SKL.ensure(); const S = KS.S, s = S.sek;
    if (!s) return S.rapor.length ? KS.item('skl', 'rapor', 'chart', '#bbf7d0', 'Riwayat rapor & prestasi', `${S.rapor.length} rapor · ${S.prestasi.length} prestasi`) : '';
    const belum = s.pr.filter(p => !p.done).length;
    return KS.item('skl', 'hub', 'temple', '#fde68a', 'Buka ' + s.nm, `${SKL.kls()} · nilai ${SKL.rata()} · ${belum ? belum + ' tugas menunggu' : 'tugas beres'}`, null, false, true);
  },
  profil(p) { return p.dari ? INTI.baris('Kenal di', KS.esc(p.dari)) : '' },
  cari(id) { const s = KS.S.sek; return s && s.org[id] || null },
  bukaOrang(id) { const s = KS.S.sek; if (s && (s.org[id] || s.tm.includes(id))) { KS.open(() => SKL.v('org:' + id)); return true } return false },
  act: {
    skl: r => KS.open(() => SKL.v(r)),
    sk: v => { const [a, ...x] = v.split('|'); SKL.a[a] && SKL.a[a](...x) }
  }
});
