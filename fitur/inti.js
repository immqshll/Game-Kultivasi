/* ============================================================
   INTI — fondasi untuk semua fitur baru.
   - Registri modul: tiap fitur mendaftar lewat INTI.daftar({...})
   - Migrasi save: tiap modul memberi nilai default lewat norm(S)
   - Mesin NPC: hobi, kesukaan, ketidaksukaan, ingatan, preferensi yang bisa dipelajari
   - Mesin kuis: soal pilihan ganda (bank soal di data/soal.js + matematika otomatis)
   - Kuota per tahun, buku kas (pemasukan/pengeluaran)
   Kode game utama membuka fungsinya lewat window.KS (dibuat di index.html).
   ============================================================ */
window.MODS = [];
window.INTI = (function () {
  const K = () => window.KS;
  const I = {};

  /* ---------- registri modul ----------
     Bentuk modul: { id, dunia:'fana'|'abadi'|'keduanya', norm(S), tahun(t), act:{...}, aktivitas(umur)->html,
                     profil(p)->html, aksiOrang(p)->html, rel(p,k)->teks tambahan } */
  I.daftar = m => { MODS.push(m); return m };
  /* Pergantian tahun. Tiap modul punya penanda dunia: 'fana', 'abadi', atau 'keduanya'. Tanpa penanda dianggap 'fana'.
     I.sunyi = tahun ke berapa dalam pengasingan (0 = tidak sedang mengasingkan diri). Modul memakainya supaya
     penurunan tahunan dihitung sekali saja untuk seluruh pengasingan: if (INTI.sunyi <= 1) ... */
  I.sunyi = 0;
  I.berlaku = m => { const d = m.dunia || 'fana'; return d === 'keduanya' || (d === 'abadi') === (K().S.world === 'abadi') };
  I.tahun = t => MODS.forEach(m => { if (m.tahun && I.berlaku(m)) m.tahun(t) });
  I.html = (hook, ...a) => MODS.map(m => (m[hook] ? m[hook](...a) || '' : '')).join('');

  /* ---------- angka acak berbenih (supaya data NPC tetap sama setiap dimuat) ---------- */
  I.hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return h >>> 0 };
  I.acak = seed => { let a = I.hash(seed); return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } };

  /* ---------- kuota per tahun (reset setiap ulang tahun) ---------- */
  I.kuota = (k, n, pesan) => {
    const S = K().S, c = S.done['q:' + k] || 0;
    if (c >= n) { K().toast(pesan || `Sudah ${n}× tahun ini`); return false }
    S.done['q:' + k] = c + 1; return true;
  };
  I.sisa = (k, n) => Math.max(0, n - (K().S.done['q:' + k] || 0));

  /* ---------- uang & buku kas ---------- */
  I.catat = (n, ket, kat) => { const S = K().S; S.buku.unshift({ a: S.age, n: Math.round(n), k: ket, c: kat || 'lain' }); if (S.buku.length > 120) S.buku.length = 120 };
  I.bayar = (n, ket, kat) => {
    const S = K().S; n = Math.round(n);
    if (S.money < n) { K().toast('Uang tidak cukup · butuh ' + K().rp(n)); return false }
    S.money -= n; I.catat(-n, ket, kat); return true;
  };
  I.terima = (n, ket, kat) => { K().S.money += Math.round(n); I.catat(n, ket, kat) };

  /* ---------- mesin NPC ---------- */
  const D = () => window.DATA.npc;
  I.pref = kode => D().suka.find(x => x[0] === kode);
  // Lengkapi NPC lama maupun baru dengan data kepribadian. Hasilnya tetap untuk id yang sama.
  I.npcIsi = p => {
    if (p.hobi && p.suka && p.benci) { if (!p.tahu) p.tahu = []; return p }
    const r = I.acak(p.id), d = D(), n = d.suka.length, pick = () => d.suka[Math.floor(r() * n)][0];
    p.hobi = p.hobi || d.hobi[Math.floor(r() * d.hobi.length)];
    const s = []; while (s.length < 2) { const k = pick(); if (!s.includes(k)) s.push(k) }
    let b = pick(); while (s.includes(b)) b = pick();
    p.suka = s; p.benci = b; p.tahu = p.tahu || [];
    if (p.kenal == null) { const S = K().S; p.kenal = /Ayah|Ibu|Kakak|Adik/.test(p.type) ? 0 : S ? S.age : 0 }
    return p;
  };
  I.npcBaru = (type, g, age, extra) => I.npcIsi(K().person(type, g, age, extra || {}));
  // Cari NPC di mana pun: relasi utama dulu, lalu modul lain (teman sekelas, guru, dll.) lewat hook cari(id).
  I.orang = id => { const p = K().S.people.find(x => x.id === id); if (p) return p; for (const m of MODS) { const q = m.cari && m.cari(id); if (q) return q } return null };
  // Buka halaman NPC yang sesuai (relasi utama atau halaman milik modul).
  I.bukaOrang = id => { if (K().S.people.some(x => x.id === id)) return K().personSheet(id); for (const m of MODS) if (m.bukaOrang && m.bukaOrang(id)) return };
  // Pemain mempelajari kesukaan NPC lewat obrolan. Mengembalikan teks penemuan (atau '').
  I.pelajari = p => {
    I.npcIsi(p);
    const belum = [...p.suka.map(k => ['s', k]), ['b', p.benci]].filter(([j, k]) => !p.tahu.includes(j + k));
    if (!belum.length) return '';
    const [j, k] = belum[0]; p.tahu.push(j + k);
    const nm = I.pref(k)[1].toLowerCase();
    return j === 's' ? ` Aku jadi tahu dia suka ${nm}.` : ` Ternyata dia tidak suka ${nm}.`;
  };
  I.tahuSuka = (p, k) => p.tahu.includes('s' + k);
  I.tahuBenci = (p, k) => p.tahu.includes('b' + k);
  // Reaksi hadiah: ditentukan selera, sifat, kedekatan, dan seberapa sering diberi (bukan acak murni).
  I.reaksiHadiah = (p, kode, kali) => {
    I.npcIsi(p);
    const suka = p.suka.includes(kode), benci = p.benci === kode;
    let d = suka ? 14 : benci ? -8 : 4;
    if (d > 0 && p.tr === 'Pelit') d = Math.round(d * 1.5);
    if (d > 0 && p.tr === 'Pemarah') d = Math.round(d * .8);
    if (d > 0 && p.rel < 30) d = Math.round(d * .7);     // masih canggung
    if (d > 0 && kali > 1) d = Math.max(1, Math.round(d / kali)); // terlalu sering memberi
    return { d, suka, benci };
  };

  /* ---------- mesin kuis ---------- */
  const acakUrut = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
  // Soal matematika otomatis. lv 1 = SD, 2 = SMP, 3 = SMA ke atas.
  I.soalMtk = lv => {
    const R = K().R; let q, x;
    const t = R(0, lv >= 3 ? 4 : lv >= 2 ? 3 : 2);
    if (lv === 1) {
      if (t === 0) { const a = R(5, 60), b = R(5, 40); q = `${a} + ${b} = ...`; x = a + b }
      else if (t === 1) { const a = R(20, 90), b = R(1, a); q = `${a} − ${b} = ...`; x = a - b }
      else { const a = R(2, 10), b = R(2, 10); q = `${a} × ${b} = ...`; x = a * b }
    } else if (lv === 2) {
      if (t === 0) { const a = R(12, 25), b = R(3, 12); q = `${a} × ${b} = ...`; x = a * b }
      else if (t === 1) { const b = R(3, 12), x0 = R(4, 15); q = `${b * x0} ÷ ${b} = ...`; x = x0 }
      else if (t === 2) { const p = [10, 20, 25, 50][R(0, 3)], n = R(2, 9) * 20; q = `${p}% dari ${n} = ...`; x = n * p / 100 }
      else { const a = R(2, 9), b = R(1, 20), x0 = R(1, 10); q = `Jika ${a}x + ${b} = ${a * x0 + b}, maka x = ...`; x = x0 }
    } else {
      if (t === 0) { const a = R(11, 25); q = `${a}² = ...`; x = a * a }
      else if (t === 1) { const a = R(2, 9), b = R(2, 9), x0 = R(-5, 12); q = `Jika ${a}x − ${b} = ${a * x0 - b}, maka x = ...`; x = x0 }
      else if (t === 2) { const p = [15, 30, 40, 75][R(0, 3)], n = R(2, 9) * 40; q = `${p}% dari ${n} = ...`; x = n * p / 100 }
      else if (t === 3) { const a = R(2, 6), n = R(2, 4); q = `${a} pangkat ${n} = ...`; x = a ** n }
      else { const a = R(3, 9), b = R(3, 9); q = `Luas persegi panjang ${a} cm × ${b} cm = ... cm²`; x = a * b }
    }
    const pil = new Set([x]); let g = 0;
    while (pil.size < 4 && g++ < 50) { const off = K().R(1, Math.max(3, Math.round(Math.abs(x) * .2))) * (Math.random() < .5 ? -1 : 1); pil.add(x + off) }
    const arr = acakUrut([...pil]);
    return { q, o: arr.map(String), a: arr.indexOf(x) };
  };
  // Generator soal khusus (dipakai fitur pekerjaan). Mengembalikan { q, o, a }.
  const angka = (q, x, fmt, step) => {
    const R = K().R, pil = new Set([x]); let g = 0;
    while (pil.size < 4 && g++ < 60) { const d = R(1, 4) * (step || Math.max(1, Math.round(Math.abs(x) * .1))) * (Math.random() < .5 ? -1 : 1); if (x + d > 0) pil.add(x + d) }
    const arr = acakUrut([...pil]); return { q, o: arr.map(fmt || String), a: arr.indexOf(x) };
  };
  const rb = n => K().rp(n);
  I.gen = {
    kembalian: () => { const R = K().R, h = R(3, 95) * 500 + R(0, 1) * 250, b = [20000, 50000, 100000].find(v => v > h) || 100000; return angka(`Belanja ${rb(h)}, dibayar ${rb(b)}. Kembaliannya?`, b - h, rb, 500) },
    stok: () => { const R = K().R, a = R(12, 80), b = R(5, 40), c = R(3, 30); return angka(`Stok awal ${a}, masuk ${b}, terjual ${c}. Sisa stok?`, a + b - c, null, 2) },
    belanja: () => { const R = K().R, q = R(2, 12), h = R(4, 30) * 1000; return angka(`${q} kg seharga ${rb(h)} per kg. Totalnya?`, q * h, rb, 1000) },
    akun: () => { const R = K().R, t = R(0, 2); if (t === 0) { const p = R(1, 9) * 1e6, pj = [10, 11, 12][R(0, 2)]; return angka(`Penjualan ${rb(p)} kena pajak ${pj}%. Pajaknya?`, p * pj / 100, rb, 10000) } if (t === 1) { const a = R(20, 90) * 1e5, b = R(5, 19) * 1e5; return angka(`Pemasukan ${rb(a)}, pengeluaran ${rb(b)}. Laba?`, a - b, rb, 100000) } const m = R(2, 9) * 1e6, n = R(2, 6); return angka(`Modal ${rb(m)} dibagi rata ${n} cabang (dibulatkan ke ribuan). Per cabang?`, Math.round(m / n / 1000) * 1000, rb, 50000) },
    luas: () => { const R = K().R, p = R(4, 15), l = R(3, 12), t = R(0, 1); return t ? angka(`Ruangan ${p} m × ${l} m. Luas lantainya?`, p * l, v => v + ' m²', 3) : angka(`Lantai ${p * l} m², satu dus keramik untuk 2 m². Butuh berapa dus?`, Math.ceil(p * l / 2), v => v + ' dus', 2) },
    koreksi: () => { const R = K().R, a = R(3, 12), b = R(3, 12), ok = Math.random() < .5, j = ok ? a * b : a * b + R(1, 6) * (Math.random() < .5 ? -1 : 1); return { q: `Murid menjawab ${a} × ${b} = ${j}. Jawabannya...`, o: ['Benar', 'Salah'], a: ok ? 0 : 1 } }
  };
  I.ambilSoal = (topik, lv) => {
    if (I.gen[topik]) return I.gen[topik](lv);
    if (topik === 'mtk') return I.soalMtk(lv);
    const b = window.DATA.soal[topik]; const s = b[Math.floor(Math.random() * b.length)];
    const urut = acakUrut(s[1].map((t, i) => [t, i]));
    return { q: s[0], o: urut.map(x => x[0]), a: urut.findIndex(x => x[1] === s[2]) };
  };
  // Jalankan kuis: o = { judul, topik (atau daftar topik), n, lv, akhir(benar, n) }
  I.kuis = o => {
    const { card, close, esc } = K(), n = o.n || 5, tp = [].concat(o.topik);
    const dipakai = new Set(); const soal = [];
    for (let i = 0, g = 0; soal.length < n && g < 60; g++) {
      const s = I.ambilSoal(tp[i % tp.length], o.lv || 1);
      if (dipakai.has(s.q)) continue; dipakai.add(s.q); soal.push(s); i++;
    }
    let i = 0, benar = 0;
    const satu = () => {
      const s = soal[i];
      card(`<p class="kz-p">${esc(o.judul)} · soal ${i + 1}/${soal.length}</p><div class="kz-bar"><i style="width:${i / soal.length * 100}%"></i></div><h2 class="kz-q">${esc(s.q)}</h2><div class="kz-o">${s.o.map((t, j) => `<button class="btn g" data-j="${j}">${esc(t)}</button>`).join('')}</div><p class="kz-f" aria-live="polite"></p>`, ov => {
        const bs = ov.querySelectorAll('[data-j]');
        bs.forEach(b => b.onclick = () => {
          const j = +b.dataset.j, ok = j === s.a; if (ok) benar++;
          bs.forEach(x => { x.disabled = true; if (+x.dataset.j === s.a) x.classList.add('kz-ok'); else if (x === b) x.classList.add('kz-no') });
          K().sfx && K().sfx(ok ? 'win' : 'lose');
          ov.querySelector('.kz-f').textContent = ok ? 'Benar!' : 'Salah. Jawaban yang benar: ' + s.o[s.a];
          const nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = i + 1 < soal.length ? 'Soal berikutnya' : 'Lihat hasil';
          nx.onclick = () => { close(ov); i++; if (i < soal.length) satu(); else o.akhir(benar, soal.length) };
          ov.querySelector('.card').appendChild(nx); nx.focus();
        });
      }, true);
    };
    satu();
  };

  /* ---------- mini-game: hentikan penanda di zona hijau ----------
     o = { judul, n (putaran), lebar (% zona, makin besar makin mudah), kec (kecepatan), akhir(skor, n) } */
  I.tepat = o => {
    const { card, close, esc } = K(), n = o.n || 3, lebar = Math.max(8, Math.min(45, o.lebar || 20)), kec = o.kec || 1;
    let i = 0, skor = 0;
    const satu = () => {
      const z0 = 10 + Math.random() * (80 - lebar);
      card(`<p class="kz-p">${esc(o.judul)} · putaran ${i + 1}/${n}</p><h2 class="kz-q">Tekan BERHENTI saat penanda di zona hijau</h2><div class="mg-bar"><i class="mg-z" style="left:${z0}%;width:${lebar}%"></i><i class="mg-m"></i></div><p class="kz-f" aria-live="polite"></p><button class="btn" data-stop>BERHENTI!</button>`, ov => {
        const m = ov.querySelector('.mg-m'), bt = ov.querySelector('[data-stop]'); let x = 0, d = 1, run = true, last = performance.now();
        const step = t => { if (!run) return; const dt = Math.min(50, t - last); last = t; x += d * dt * .09 * kec; if (x >= 100) { x = 100; d = -1 } if (x <= 0) { x = 0; d = 1 } m.style.left = x + '%'; requestAnimationFrame(step) };
        requestAnimationFrame(step);
        bt.onclick = () => {
          if (!run) return; run = false; const ok = x >= z0 && x <= z0 + lebar; if (ok) skor++;
          K().sfx && K().sfx(ok ? 'win' : 'lose');
          ov.querySelector('.kz-f').textContent = ok ? 'Tepat!' : 'Meleset!';
          bt.textContent = i + 1 < n ? 'Putaran berikutnya' : 'Lihat hasil';
          bt.onclick = () => { close(ov); i++; if (i < n) satu(); else o.akhir(skor, n) };
        };
      }, true);
    };
    satu();
  };

  /* ---------- mini-game: ingat urutan warna ----------
     o = { judul, n (putaran), mulai (panjang urutan awal), tampil (ms per kotak), akhir(skor, n) } */
  I.ingat = o => {
    const { card, close, esc } = K(), n = o.n || 3, W = ['#ef4444', '#3b82f6', '#22c55e', '#eab308'], NW = ['Merah', 'Biru', 'Hijau', 'Kuning'];
    let i = 0, skor = 0;
    const satu = () => {
      const len = (o.mulai || 3) + i, seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
      card(`<p class="kz-p">${esc(o.judul)} · putaran ${i + 1}/${n}</p><h2 class="kz-q">Perhatikan urutan ${len} warna, lalu ulangi</h2><div class="mg-g">${W.map((c, j) => `<button class="mg-t" data-t="${j}" style="background:${c}" aria-label="${NW[j]}" disabled></button>`).join('')}</div><p class="kz-f" aria-live="polite">Perhatikan...</p>`, ov => {
        const ts = ov.querySelectorAll('[data-t]'), f = ov.querySelector('.kz-f'), dur = o.tampil || 650; let k = 0, pos = 0;
        const nyala = () => {
          if (k > 0) ts[seq[k - 1]].classList.remove('on');
          if (k >= seq.length) { f.textContent = 'Giliranmu!'; ts.forEach(t => t.disabled = false); return }
          setTimeout(() => { ts[seq[k]].classList.add('on'); k++; setTimeout(nyala, dur) }, 180);
        };
        setTimeout(nyala, 500);
        const selesai = ok => {
          ts.forEach(t => t.disabled = true); if (ok) skor++; K().sfx && K().sfx(ok ? 'win' : 'lose');
          f.textContent = ok ? 'Benar semua!' : 'Salah urutan. Yang benar: ' + seq.map(j => NW[j]).join(', ');
          const nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = i + 1 < n ? 'Putaran berikutnya' : 'Lihat hasil';
          nx.onclick = () => { close(ov); i++; if (i < n) satu(); else o.akhir(skor, n) };
          ov.querySelector('.card').appendChild(nx);
        };
        ts.forEach(t => t.onclick = () => {
          const j = +t.dataset.t; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 150);
          if (j !== seq[pos]) return selesai(false);
          pos++; if (pos >= seq.length) selesai(true);
        });
      }, true);
    };
    satu();
  };

  /* ---------- tampilan bersama ---------- */
  /* ---------- alat bantu modul: tombol, jatah tahunan, harga, NPC, dan halaman orang ----------
     r = nama rute (data-a untuk pindah menu), a = nama aksi, px = awalan catatan tahunan di S.done */
  I.kit = (r, a, px) => {
    const k = {}, S = () => K().S;
    k.nav = (x, ic, bg, t, s, rr, dis, hl) => K().item(r, x, ic, bg, t, s, rr, dis, hl);
    k.act = (x, ic, bg, t, s, rr, dis) => K().item(a, x, ic, bg, t, s, rr, dis);
    k.res = (ic, bg, t) => { K().save(); K().done(ic, bg, t) };
    k.sudah = x => !!S().done[px + x]; k.tandai = x => { S().done[px + x] = 1 };
    k.bulat = n => { const s = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1)); return Math.round(n / s) * s };
    k.hrg = n => n ? k.bulat(n * K().eco().price) : 0;
    // biaya untuk dua dunia: rupiah di dunia fana, batu roh di Alam Abadi
    const ab = () => S().world === 'abadi'; k.harga = n => ab() ? Math.round(n / 1e6 * K().biaya(K().L()) * .12) : k.hrg(n); k.teks = v => v ? ab() ? K().bs(v) : K().rp(v) : 'Gratis'; k.cukup = v => !v || (ab() ? S().cv.stones : S().money) >= v;
    k.bayar = (v, ket, kat) => { if (!v) return true; if (!ab()) return I.bayar(v, ket, kat || 'keluarga'); if (S().cv.stones < v) { K().toast('Butuh ' + K().bs(v)); return false } S().cv.stones -= v; return true };
    k.npc = (type, kerja, rel, um, extra) => { const x = Math.random() < .5 ? 'm' : 'f', p = I.npcBaru(type, x, um, Object.assign({ rel }, extra || {})); p.name = K().ch(K().NM[x]) + ' ' + K().ch(K().SUR); p.kerja = kerja; return p };
    k.kepala = (p, s) => { const md = K().relMood(p.rel); return `<div class="pv"><div class="pva">${K().av(p)}</div><div><b>${K().esc(p.name)}</b><p class="sub">${s}</p>${K().wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>` };
    k.kenangan = p => p.mem && p.mem.length ? `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${K().esc(m.t)}</p>`).join('') : '';
    k.dekat = (key, p, harga) => `<div class="sec">Hubungan</div>` + k.act('sapa|' + key, 'phone', '#bfdbfe', 'Mengobrol', 'Hubungan +4', null, k.sudah('sp' + key)) + (harga ? k.act('jamu|' + key, 'cauldron', '#fed7aa', 'Traktir makan', 'Hubungan +6', K().rp(harga), k.sudah('jm' + key) || S().money < harga) : '') + K().item('hdhPilih', p.id, 'heart', '#fbcfe8', 'Beri hadiah', 'Pilih sesuai seleranya');
    k.sapa = (key, p) => { if (!p || k.sudah('sp' + key)) return; k.tandai('sp' + key); p.rel = K().cl(p.rel + 4); k.res(K().av(p), '#bfdbfe', `Aku mengobrol dengan ${p.name}.` + I.pelajari(p)) };
    k.jamu = (key, p, harga) => { if (!p || k.sudah('jm' + key) || !I.bayar(harga, 'Traktir ' + p.name, 'makan')) return; k.tandai('jm' + key); p.rel = K().cl(p.rel + 6); K().mem(p, 'Kutraktir makan'); k.res(K().av(p), '#fed7aa', `Makan bersama ${p.name} membuat obrolan mengalir.`) };
    k.rute = (V, fix) => x => { fix(); const s = String(x), n = s.indexOf(':'); (V[n < 0 ? s : s.slice(0, n)] || V.hub)(n < 0 ? '' : s.slice(n + 1)) };
    return k;
  };
  /* ---------- perkakas lengkap untuk modul menu ----------
     const k = INTI.alat('mkm', 'mk', 'makam', { kunci: ['Juru kunci', 'Juru kunci makam', 45, 50, 62, 76, 'Keterangan halaman'] })
     tokoh: kunci: [type, kerja, hubungan awal, umur min, umur maks, umur pensiun, keterangan]. Data modul ada di S[kunci]. */
  I.alat = (r, a, kunci, tokoh) => {
    const k = I.kit(r, a, a + ':'), S = () => K().S, cl = (v, x = 0, y = 100) => Math.max(x, Math.min(y, v)), R = (x, y) => K().R(x, y), esc = t => K().esc(t), ch = L => L[Math.floor(Math.random() * L.length)], nama = g => ch(K().NM[g]) + ' ' + ch(K().SUR), T = tokoh || {}, tanda = n => (n >= 0 ? '+' : '−') + Math.abs(Math.round(n));
    Object.assign(k, {
      S, cl, R, esc, ch, nama, tanda, G: () => S()[kunci], C: () => S().cv, rp: n => K().rp(n), P: x => Math.random() * 100 < x, abadi: () => S().world === 'abadi', tenang: () => I.sunyi > 0, O: id => S().people.find(p => p.id === id) || null, nm: p => p.name.split(' ')[0], salin: x => JSON.parse(JSON.stringify(x)),
      hidup: re => S().people.filter(p => p.alive && re.test(p.type)), keluarga: () => S().people.filter(p => p.alive && /^(Ayah|Ibu|Kakak|Adik|Kakek|Nenek|Anak|Suami|Istri)/.test(p.type)),
      // nilai awal yang juga memperbaiki data rusak: tipe harus sama dengan contohnya
      baru: isi => {
        const s = S(); let g = s[kunci]; if (!g || typeof g !== 'object' || Array.isArray(g)) g = s[kunci] = {};
        Object.entries(Object.assign({ rw: [], org: {} }, isi)).forEach(([x, v]) => { const t = g[x], L = Array.isArray(v); if (t === undefined || (L ? !Array.isArray(t) : v && typeof v === 'object' ? !t || typeof t !== 'object' || Array.isArray(t) : typeof v === 'number' ? !Number.isFinite(t) : false)) g[x] = v && typeof v === 'object' ? k.salin(v) : v });
        Object.entries(T).forEach(([x, d]) => { if (d[7] ? g.org[x] && !g.org[x].name : !g.org[x] || !g.org[x].name) g.org[x] = k.npc(d[0], d[1], d[2], R(d[3], d[4])) }); return g;
      },
      // tokoh dengan penanda ke-8 baru dibuat saat dibutuhkan
      hadir: x => { const g = k.G(), d = T[x]; if (!g.org[x]) g.org[x] = k.npc(d[0], d[1], d[2], R(d[3], d[4])); return g.org[x] },
      catat: t => { const g = k.G(); g.rw.unshift({ a: S().age, t }); if (g.rw.length > 10) g.rw.length = 10 },
      riwayat: j => k.G().rw.length ? `<div class="sec">${j || 'Catatan'}</div>` + k.G().rw.map(x => `<p class="story"><b>Umur ${x.a.toLocaleString('id-ID')}</b> · ${esc(x.t)}</p>`).join('') : '',
      rinci: (L, akh) => L.filter(x => x[1]).map(([n, v]) => I.baris(esc(n), tanda(v) + (akh == null ? '%' : akh))).join(''),
      peluang: (L, min, maks) => { const r = L.filter(x => x[1]).map(([n, v]) => [n, Math.round(v)]); return { r, n: cl(r.reduce((t, x) => t + x[1], 0), min == null ? 3 : min, maks == null ? 95 : maks) } },
      orang: (x, s) => k.nav('org:' + x, K().av(k.G().org[x]), '', k.G().org[x].name, s || T[x][1], k.G().org[x].rel + '%'),
      // tokoh menua, dan digantikan saat pensiun
      tua: t => Object.entries(T).forEach(([x, d]) => { const p = k.G().org[x]; if (!p) return; p.age++; if (p.rel > 50 && I.sunyi <= 1) p.rel--; if (p.age > d[5]) { const n = p.name; Object.assign(p, { age: R(d[3], Math.min(d[4], d[3] + 8)), rel: Math.round(d[2] * .75 + p.rel * .25), name: nama(p.g), mem: [], tahu: [] }); t.push(`${n}, ${d[1].toLowerCase()} yang kukenal, pensiun. ${p.name} menggantikannya.`) } }),
      biayaJamu: () => k.abadi() ? 0 : k.hrg(3e5),
      pasang: (M, V, A, mod) => {
        M.fix = M.fix || (() => { if (S()) k.baru({}) }); M.v = k.rute(V, M.fix); M.a = A; k.balik = x => () => K().open(() => M.v(x)); k.ke = x => K().setLast(() => M.v(x)); k.buka = x => K().open(() => M.v(x));
        V.org = x => { const p = k.G().org[x]; if (!p) return V.hub(); K().sheet(p.name, k.kepala(p, `${p.kerja} · ${p.age} tahun · ${p.tr}`) + I.html('profil', p) + k.kenangan(p) + (T[x][6] ? `<p class="story">${T[x][6]}</p>` : '') + k.dekat(x, p, k.biayaJamu()), null, k.balik('hub')) };
        A.sapa = x => { k.sapa(x, k.G().org[x]) }; A.jamu = x => { k.jamu(x, k.G().org[x], k.hrg(3e5)) };
        M.cari = id => { const g = S() && S()[kunci]; return g && g.org ? Object.values(g.org).find(p => p && p.id === id) || null : null };
        return I.daftar(Object.assign({ norm() { M.fix() }, cari: M.cari, bukaOrang(id) { const g = S()[kunci], x = g && g.org && Object.keys(g.org).find(z => g.org[z] && g.org[z].id === id); if (!x) return false; k.buka('org:' + x); return true }, act: { [r]: x => k.buka(x), [a]: v => { const [n, ...x] = String(v).split('|'); if (Object.prototype.hasOwnProperty.call(A, n)) A[n](...x) } } }, mod));
      }
    });
    return k;
  };
  // hasil kali bonus dari semua modul yang punya qiK / cpK
  I.kali = h => MODS.reduce((v, m) => m[h] ? v * m[h]() : v, 1);

  I.baris = (label, nilai) => `<div class="kz-row"><span>${label}</span><b>${nilai}</b></div>`;
  I.chip = t => `<span class="kz-chip">${t}</span>`;

  document.head.insertAdjacentHTML('beforeend', `<style>
.kz-p{margin:0 0 6px;font-size:14px;font-weight:800;color:var(--mut)}
.kz-bar{height:8px;border:2px solid var(--line);border-radius:6px;overflow:hidden;background:var(--soft);margin-bottom:10px}
.kz-bar i{display:block;height:100%;background:var(--gold)}
.kz-q{font-family:inherit!important;font-size:20px!important;line-height:1.3!important}
.kz-o{display:grid;gap:8px}.kz-o .btn{margin:0;text-align:left;padding:8px 12px}
.kz-o .btn:disabled{opacity:1}
.kz-o .kz-ok{background:var(--jade);color:#fff}.kz-o .kz-no{background:var(--red);color:#fff}
.kz-f{font-weight:800;min-height:1.4em;margin:10px 0 0}
.kz-row{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:2px dashed color-mix(in srgb,var(--line) 25%,transparent);font-size:14px;font-weight:700}
.kz-row span{color:var(--mut)}.kz-row b{text-align:right}
.kz-chip{display:inline-block;margin:2px 4px 2px 0;padding:3px 9px;border:2px solid var(--line);border-radius:999px;background:var(--soft);font-size:14px;font-weight:800}
.mg-bar{position:relative;height:34px;border:2.5px solid var(--line);border-radius:10px;background:var(--soft);margin:12px 0;overflow:hidden}
.mg-z{position:absolute;top:0;bottom:0;background:#22c55e}.mg-m{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:var(--line);border-radius:3px}
.mg-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px auto;max-width:260px}
.mg-t{aspect-ratio:1;border:2.5px solid var(--line);border-radius:14px;opacity:.45;box-shadow:3px 3px 0 var(--line)}
.mg-t.on{opacity:1;transform:scale(1.05)}.mg-t:disabled{cursor:default}
.kz-chip.no{background:#fecaca;color:#1a1a1a}.kz-chip.ya{background:#bbf7d0;color:#1a1a1a}
</style>`);

  return I;
})();

/* ============================================================
   Modul dasar: profil NPC + hadiah sesuai selera, dan Asah Otak (memakai mesin kuis).
   ============================================================ */
INTI.daftar({
  id: 'inti', dunia: 'keduanya',
  norm(S) {
    if (!S.buku) S.buku = [];
    if (!S.asah) S.asah = { benar: 0, best: {} };
    if (!S.ver || S.ver < 3) S.ver = 3;
    S.people.forEach(INTI.npcIsi);
  },
  tahun() { KS.S.people.forEach(INTI.npcIsi) },

  /* profil di halaman orang */
  profil(p) {
    INTI.npcIsi(p);
    const S = KS.S, pr = INTI.pref, esc = KS.esc;
    const suka = p.suka.map(k => INTI.tahuSuka(p, k) ? `<span class="kz-chip ya">${esc(pr(k)[1])}</span>` : `<span class="kz-chip">???</span>`).join('');
    const benci = INTI.tahuBenci(p, p.benci) ? `<span class="kz-chip no">${esc(pr(p.benci)[1])}</span>` : `<span class="kz-chip">???</span>`;
    const lama = S.age - (p.kenal || 0);
    return `<div class="sec">Profil</div>` +
      INTI.baris('Sifat', esc(p.tr || '-')) +
      `<p class="story">${esc(window.DATA.npc.sifat[p.tr] || '')}</p>` +
      INTI.baris('Hobi', esc(p.hobi)) +
      INTI.baris('Kenal sejak', p.kenal ? `umurku ${p.kenal} (${lama} tahun)` : 'aku lahir') +
      `<p class="story">Suka: ${suka}</p><p class="story">Tidak suka: ${benci}</p>` +
      (p.tahu.length < 3 ? `<p class="story">Ngobrol atau curhat dengannya untuk mengenal seleranya.</p>` : '');
  },
  aksiOrang(p) {
    return KS.item('hdhPilih', p.id, 'herb', '#bbf7d0', 'Pilih hadiah sesuai seleranya', 'Hadiah yang dia suka jauh lebih berkesan');
  },
  rel(p, k) { return (k === 'talk' || k === 'deep') ? INTI.pelajari(p) : '' },

  aktivitas(a) {
    if (a < 6) return '';
    const S = KS.S, lv = INTI.lvOtak();
    return `<div class="sec">Belajar mandiri</div>` + KS.item('asah', '', 'book', '#bfdbfe', 'Asah otak', `${lv[0]} · ${S.asah.benar} jawaban benar · sisa ${INTI.sisa('asah', 3)}× tahun ini`);
  },

  act: {
    /* --- hadiah sesuai selera --- */
    hdhPilih: id => KS.open(() => INTI.sheetHadiah(id)),
    hdhBeri: v => {
      const [id, kode] = v.split('|'), p = INTI.orang(id), g = INTI.pref(kode); if (!p || !g) return;
      const harga = Math.round(g[2] * (KS.S.age < 18 ? .5 : 1));
      if (KS.abd()) { const b = INTI.hargaAbadi(g); if (KS.S.cv.stones < b) return KS.toast('Batu roh kurang'); KS.S.cv.stones -= b } else if (!INTI.bayar(harga, `Hadiah ${g[3]} untuk ${p.name}`, 'hadiah')) return;
      const dk = 'gh' + id, kali = KS.S.done[dk] = (KS.S.done[dk] || 0) + 1;
      const r = INTI.reaksiHadiah(p, kode, kali);
      p.rel = KS.cl(p.rel + r.d);
      if (r.suka && !INTI.tahuSuka(p, kode)) p.tahu.push('s' + kode);
      if (r.benci && !INTI.tahuBenci(p, kode)) p.tahu.push('b' + kode);
      if (r.suka && kali === 1) KS.mem(p, `Kuberi ${g[3]}, kesukaannya`);
      if (r.benci) KS.mem(p, `Kuberi ${g[3]} padahal dia tidak suka`);
      const t = r.benci ? `Aku memberi ${p.name} ${g[3]}. Wajahnya langsung datar. "Eh... makasih." Sepertinya dia tidak suka ${g[1].toLowerCase()}.`
        : r.suka ? `Aku memberi ${p.name} ${g[3]}. Matanya berbinar! "Kok kamu tahu aku suka ini?!"`
          : `Aku memberi ${p.name} ${g[3]}. "Makasih ya," katanya sopan.`;
      KS.done(KS.av(p), '#fbcfe8', t + (kali > 2 && r.d > 0 ? ' (Terlalu sering memberi hadiah, kesannya berkurang.)' : ''));
    },

    /* --- asah otak --- */
    asah: () => KS.open(INTI.sheetAsah),
    asahMain: topik => {
      if (!INTI.kuota('asah', 3, 'Otakmu butuh istirahat. Coba lagi tahun depan.')) return;
      const S = KS.S, lv = S.age < 12 ? 1 : S.age < 15 ? 2 : 3;
      INTI.kuis({
        judul: 'Asah otak · ' + window.DATA.soal.topik[topik], topik, n: 5, lv,
        akhir(b, n) {
          const S = KS.S, lv0 = INTI.lvOtak()[0];
          S.asah.benar += b; S.asah.best[topik] = Math.max(S.asah.best[topik] || 0, b);
          const sm = b * 2 - (b <= 1 ? 1 : 0);
          KS.fx({ sma: sm, hap: b >= 4 ? 3 : b <= 1 ? -2 : 0 });
          const lv1 = INTI.lvOtak()[0];
          KS.done('book', '#bfdbfe', `Aku mengerjakan ${n} soal ${window.DATA.soal.topik[topik].toLowerCase()} dan menjawab benar ${b}. ` + (b === n ? 'Sempurna!' : b >= 3 ? 'Lumayan.' : 'Masih harus banyak belajar.') + (lv1 !== lv0 ? ` Kemampuan berpikirku naik menjadi "${lv1}"!` : ''));
        }
      });
    }
  }
});

/* tingkat Asah Otak: membuka soal yang memberi kecerdasan lebih besar lewat statistik */
INTI.LVOTAK = [[0, 'Pemula'], [15, 'Rajin'], [40, 'Cerdik'], [80, 'Pemikir'], [140, 'Cendekia'], [220, 'Jenius']];
INTI.lvOtak = () => { const b = KS.S.asah.benar; let r = INTI.LVOTAK[0]; INTI.LVOTAK.forEach(x => { if (b >= x[0]) r = x }); return [r[1], r[0]] };

INTI.sheetAsah = () => {
  const S = KS.S, T = window.DATA.soal.topik, lv = INTI.lvOtak(), nx = INTI.LVOTAK.find(x => x[0] > S.asah.benar);
  let h = `<p class="sub">Kerjakan 5 soal. Makin banyak benar, makin besar kecerdasan yang naik. Bisa 3× setahun.</p>` +
    INTI.baris('Tingkat', lv[0]) + INTI.baris('Total jawaban benar', S.asah.benar) +
    (nx ? INTI.baris('Tingkat berikutnya', `${nx[1]} (${nx[0]} benar)`) : '') +
    INTI.baris('Sisa tahun ini', INTI.sisa('asah', 3) + '×') + `<div class="sec">Pilih topik</div>`;
  h += Object.keys(T).map(k => KS.item('asahMain', k, k === 'mtk' ? 'scroll' : k === 'logika' ? 'yin' : 'book', '#bfdbfe', T[k], `Skor terbaik ${S.asah.best[k] || 0}/5`, null, !INTI.sisa('asah', 3))).join('');
  KS.sheet('Asah otak', h, null, () => KS.tab('aktivitas'));
};

// di Alam Abadi hadiah dibayar batu roh, mengikuti ranah
INTI.hargaAbadi = g => Math.max(1, Math.round(KS.hasil(KS.L()) * .02 * Math.max(1, Math.log10(g[2] / 1e4))));
INTI.sheetHadiah = id => {
  const p = INTI.orang(id); if (!p) return; INTI.npcIsi(p);
  const S = KS.S, esc = KS.esc, kid = S.age < 18;
  let h = `<p class="sub">Hadiah yang sesuai selera ${esc(p.name)} jauh lebih berkesan. Kesukaan yang sudah kamu ketahui diberi tanda.${kid ? ' Harga versi pelajar (lebih murah).' : ''}</p>`;
  h += window.DATA.npc.suka.map(g => {
    const tag = INTI.tahuSuka(p, g[0]) ? 'Dia suka ini!' : INTI.tahuBenci(p, g[0]) ? 'Dia tidak suka ini' : g[1];
    return KS.item('hdhBeri', p.id + '|' + g[0], INTI.tahuBenci(p, g[0]) ? 'skull' : 'herb', INTI.tahuSuka(p, g[0]) ? '#bbf7d0' : '#fef3c7', g[3][0].toUpperCase() + g[3].slice(1), tag, KS.abd() ? KS.big(INTI.hargaAbadi(g)) + ' ◆' : KS.rp(Math.round(g[2] * (kid ? .5 : 1))), null, INTI.tahuSuka(p, g[0]));
  }).join('');
  KS.sheet('Hadiah untuk ' + p.name, h, null, () => INTI.bukaOrang(id));
};
