/* ============================================================
   PEKERJAAN
   Menu: Karier > Buka kantor > Tugas khas / Atasan / Rekan kerja / Target & penilaian / Pelatihan / Lembur / Cuti / Kanal / Resign
   Lowongan: Karier > Lowongan > pilih pekerjaan > detail, skor CV > kirim lamaran > wawancara > tawaran (terima / nego / tolak)
   Data: data/kerja.js · Status: S.job (lama, tetap dipakai), S.kerja (kantor sekarang), S.sertif, S.ref, S.kanal, S.kerjaTh
   ============================================================ */
window.KRJ = (function () {
  const K = {}, D = () => DATA.kerja;
  const S = () => KS.S, job = () => KS.S.job, kr = () => KS.S.kerja;
  const esc = t => KS.esc(t), rp = n => KS.rp(n), cl = (v, a, b) => KS.cl(v, a, b), R = (a, b) => KS.R(a, b), ch = a => KS.ch(a);
  const nav = (r, ic, bg, t, s, rr, dis, hl) => KS.item('krj', r, ic, bg, t, s, rr, dis, hl);
  const act = (a, ic, bg, t, s, rr, dis) => KS.item('kr', a, ic, bg, t, s, rr, dis);
  const res = (ic, bg, t) => KS.done(ic, bg, t);
  const sudah = k => !!S().done[k];
  const sekali = k => { if (S().done[k]) { KS.toast('Sudah dilakukan tahun ini'); return false } S().done[k] = 1; return true };
  const kartu = (h, b) => KS.card(h, b, true);
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };

  K.kat = n => D().kategori[n] || 'admin';
  K.def = n => D().tugas[K.kat(n || job().n)];
  K.tugas = () => K.def()[1].map(t => ({ id: t[0], n: t[1], d: t[2], m: t[3], p: t[4], str: t[5], ic: t[6] }));
  K.org = id => id && (kr() && kr().org[id] || S().people.find(p => p.id === id && p.alive)) || null;
  K.boss = () => K.org(kr().boss);
  K.rekan = () => kr().rek.map(K.org).filter(Boolean);
  K.saingan = () => K.rekan().find(p => p.saing);
  K.tgtAwal = () => 30 + (job().lvl || 1) * 8;
  K.naikPindah = () => Math.round(cl(10 + (job().skill - 40) / 2 + S().fame / 10, 10, 45));
  K.minSkill = j => Math.min(95, j.lvl * 15);

  /* ---------- membuat kantor & NPC ---------- */
  const nm = g => ch(KS.NM[g]) + ' ' + ch(KS.SUR);
  K.baru = () => {
    const j = KS.jfix(job()); if (!j.jid) j.jid = Math.random().toString(36).slice(2, 9);
    const k = S().kerja = { jid: j.jid, n: j.n, nm: K.def(j.n)[0][0] + ' ' + ch(D().perusahaan), org: {}, boss: null, rek: [], tgt: 0, prog: 0, hit: 0, hist: [], cuti: 12, lb: j.boss, lc: j.col };
    const g = Math.random() < .5 ? 'm' : 'f', b = INTI.npcBaru('Atasan', g, R(35, 56), { out: 'work', rel: j.boss });
    b.name = nm(g); b.bos = 1; k.org[b.id] = b; k.boss = b.id;
    D().jabatanRekan.forEach((jab, i) => {
      const g2 = Math.random() < .5 ? 'm' : 'f', p = INTI.npcBaru('Rekan Kerja', g2, cl(S().age + R(-6, 8), 18, 64), { out: 'work', rel: cl(j.col + R(-10, 10)) });
      p.name = nm(g2); p.jab = jab; p.kin = R(40, 75); p.rk = 1; k.org[p.id] = p; k.rek.push(p.id);
    });
    const sg = K.rekan().slice().sort((a, b) => (b.tr === 'Ambisius') - (a.tr === 'Ambisius') || b.kin - a.kin)[0]; if (sg) sg.saing = 1;
    k.tgt = K.tgtAwal();
    return k;
  };
  K.arsip = t => {
    const k = kr(); if (!k) return; let n = 0;
    Object.values(k.org).forEach(p => { if (p.rk && p.rel >= 70) { pindah(p, 'Teman'); n++ } });
    if (t && n) t.push(`${n} rekan kerja dari ${k.nm} tetap berteman denganku.`);
    S().kerja = null;
  };
  const pindah = (p, type) => { const k = kr(); delete k.org[p.id]; p.type = type; p.dari = k.nm; p.job = p.job || (p.jab ? p.jab + ' di ' + k.nm : k.nm); p.saing = 0; if (!S().people.includes(p)) S().people.push(p); k.rek = k.rek.filter(x => x !== p.id) };
  K.ensure = () => {
    const st = S(); if (!st) return;
    if (st.kerja && (!st.job || st.job.jid !== st.kerja.jid)) K.arsip(null);
    if (st.job && !st.jail && !st.kerja && st.world !== 'abadi') K.baru();
    if (st.kerja) K.sync();
  };
  // Sinkron dua arah antara angka lama (S.job.boss / S.job.col) dan NPC atasan / rekan.
  K.sync = () => {
    const j = job(), k = kr(), b = K.boss(); if (!j || !k) return;
    if (b) { if (j.boss !== k.lb) b.rel = cl(b.rel + (j.boss - k.lb)); j.boss = b.rel }
    const rk = K.rekan();
    if (rk.length) { if (j.col !== k.lc) { const d = j.col - k.lc; rk.forEach(p => p.rel = cl(p.rel + d)) } j.col = Math.round(rk.reduce((a, p) => a + p.rel, 0) / rk.length) }
    k.lb = j.boss; k.lc = j.col;
  };

  /* ---------- hasil tugas ---------- */
  K.selesai = (t, frac, teks, ekstra) => {
    const j = job(), k = kr(), b = K.boss(); frac = cl(frac, 0, 1);
    const pts = Math.round(frac * 10 + (j.lvl || 1)); k.prog += pts;
    j.perf = cl(j.perf + Math.round((frac - .5) * 10)); if (frac >= .5) j.skill = cl(j.skill + (frac >= .9 ? 2 : 1));
    j.str = cl(j.str + t.str - (frac >= .8 ? 1 : 0));
    if (b) b.rel = cl(b.rel + (frac >= .8 ? 2 : frac < .34 ? -2 : 0));
    K.sync();
    let x = `${teks} Hasil: ${Math.round(frac * 100)}%. Progres target +${pts} (${k.prog}/${k.tgt}).`;
    if (k.prog >= k.tgt && !k.hit) { k.hit = 1; x += ' Target tahunan tercapai!' }
    if (j.str >= 85) x += ' Aku mulai sangat stres, sebaiknya ambil cuti.';
    res(frac >= .6 ? t.ic : 'skull', frac >= .6 ? '#bbf7d0' : '#e5e7eb', x + (ekstra || ''));
  };

  /* ============================================================
     MESIN TUGAS
     ============================================================ */
  const E = {};
  const nilai = ['Keliru', 'Kurang tepat', 'Tepat!'];
  E.skenario = (set, n, cb) => {
    const list = acak(Array.isArray(set) ? set : D().skenario[set]).slice(0, n); let i = 0, sk = 0;
    const satu = () => {
      const s = list[i], ops = acak(s[1].map((t, j) => [t, 2 - j]));
      kartu(`<p class="kz-p">Situasi ${i + 1}/${list.length}</p><h2 class="kz-q">${esc(s[0])}</h2><div class="kz-o">${ops.map((o, j) => `<button class="btn g" data-j="${j}">${esc(o[0])}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
        const bs = ov.querySelectorAll('[data-j]');
        bs.forEach(bt => bt.onclick = () => {
          const v = ops[+bt.dataset.j][1]; sk += v;
          bs.forEach(x => { x.disabled = true; const w = ops[+x.dataset.j][1]; if (w === 2) x.classList.add('kz-ok'); else if (x === bt) x.classList.add('kz-no') });
          ov.querySelector('.kz-f').textContent = nilai[v]; KS.sfx(v === 2 ? 'win' : v ? 'tap' : 'lose');
          lanjut(ov, i + 1 < list.length, () => { i++; if (i < list.length) satu(); else cb(sk / (2 * list.length)) });
        });
      });
    };
    satu();
  };
  const lanjut = (ov, ada, f) => { const nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = ada ? 'Berikutnya' : 'Lihat hasil'; nx.onclick = () => { KS.close(ov); f() }; ov.querySelector('.card').appendChild(nx) };
  const pasien = () => (Math.random() < .5 ? 'Pak ' : 'Bu ') + ch(KS.NM.m.concat(KS.NM.f));
  E.diagnosa = cb => {
    const P = D().penyakit, c = ch(P), umur = R(6, 80);
    const opsi = (pick, benar) => acak([benar, ...acak(P.filter(x => x !== c)).slice(0, 3).map(pick)]);
    const d1 = opsi(x => x[0], c[0]); let sk = 0;
    kartu(`<p class="kz-p">Pasien: ${esc(pasien())}, ${umur} tahun</p><h2 class="kz-q">Keluhan</h2><p>${c[1].map(g => INTI.chip(esc(g))).join('')}</p><p class="kz-p">Langkah 1: diagnosis</p><div class="kz-o">${d1.map((t, j) => `<button class="btn g" data-j="${j}">${esc(t)}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
      const bs = ov.querySelectorAll('[data-j]');
      bs.forEach(bt => bt.onclick = () => {
        const ok = d1[+bt.dataset.j] === c[0]; if (ok) sk++; bs.forEach(x => { x.disabled = true; if (d1[+x.dataset.j] === c[0]) x.classList.add('kz-ok'); else if (x === bt) x.classList.add('kz-no') });
        ov.querySelector('.kz-f').textContent = ok ? 'Diagnosis tepat!' : 'Diagnosis keliru. Seharusnya ' + c[0] + '.';
        lanjut(ov, true, () => E.obatKartu(c, ok ? c[0] : c[0], b => cb((sk + b) / 2)));
      });
    });
  };
  E.obatKartu = (c, dx, cb, judul) => {
    const P = D().penyakit, ops = acak([c[2], ...acak(P.filter(x => x !== c)).slice(0, 3).map(x => x[2])]);
    kartu(`<p class="kz-p">${esc(judul || 'Langkah 2: pengobatan')}</p><h2 class="kz-q">Diagnosis: ${esc(dx)}</h2><div class="kz-o">${ops.map((t, j) => `<button class="btn g" data-j="${j}">${esc(t)}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
      const bs = ov.querySelectorAll('[data-j]');
      bs.forEach(bt => bt.onclick = () => {
        const ok = ops[+bt.dataset.j] === c[2]; bs.forEach(x => { x.disabled = true; if (ops[+x.dataset.j] === c[2]) x.classList.add('kz-ok'); else if (x === bt) x.classList.add('kz-no') });
        ov.querySelector('.kz-f').textContent = ok ? 'Pengobatan tepat.' : 'Kurang tepat. Yang benar: ' + c[2] + '.'; KS.sfx(ok ? 'win' : 'lose');
        lanjut(ov, false, () => cb(ok ? 1 : 0));
      });
    });
  };
  E.obat = cb => { let sk = 0; const P = D().penyakit, a = ch(P); E.obatKartu(a, a[0], b1 => { sk += b1; const c = ch(P.filter(x => x !== a)); E.obatKartu(c, c[0], b2 => cb((sk + b2) / 2), 'Resep kedua') }, 'Resep dari dokter') };
  E.triase = cb => {
    let r = 0, sk = 0;
    const satu = () => {
      const ps = acak(D().penyakit).slice(0, 3); const top = Math.max(...ps.map(p => p[3]));
      kartu(`<p class="kz-p">Ronde ${r + 1}/2</p><h2 class="kz-q">Siapa yang ditangani duluan?</h2><div class="kz-o">${ps.map((p, j) => `<button class="btn g" data-j="${j}">${esc(pasien())}: ${esc(p[1][0].toLowerCase())}, ${esc(p[1][2].toLowerCase())}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
        const bs = ov.querySelectorAll('[data-j]');
        bs.forEach(bt => bt.onclick = () => {
          const ok = ps[+bt.dataset.j][3] === top; if (ok) sk++;
          bs.forEach(x => { x.disabled = true; const q = ps[+x.dataset.j]; x.textContent += ` → ${q[0]} (darurat ${q[3]}/5)`; if (q[3] === top) x.classList.add('kz-ok'); else if (x === bt) x.classList.add('kz-no') });
          ov.querySelector('.kz-f').textContent = ok ? 'Keputusan tepat.' : 'Ada pasien yang lebih darurat.'; KS.sfx(ok ? 'win' : 'lose');
          lanjut(ov, r < 1, () => { r++; if (r < 2) satu(); else cb(sk / 2) });
        });
      });
    };
    satu();
  };
  E.dapur = (jenis, cb) => {
    let r = 0, sk = 0;
    const satu = () => {
      const m = ch(D().menu[jenis]), bh = acak(m[1].concat(m[2])), pilih = new Set();
      kartu(`<p class="kz-p">Pesanan ${r + 1}/2 · pilih 3 bahan</p><h2 class="kz-q">${esc(m[0])}</h2><div class="kz-o" style="grid-template-columns:1fr 1fr">${bh.map((b, j) => `<button class="btn g" data-j="${j}" aria-pressed="false">${esc(b)}</button>`).join('')}</div><p class="kz-f"></p><button class="btn" data-go>Sajikan</button>`, ov => {
        const bs = ov.querySelectorAll('[data-j]');
        bs.forEach(bt => bt.onclick = () => { const j = +bt.dataset.j; if (pilih.has(j)) pilih.delete(j); else if (pilih.size < 3) pilih.add(j); bs.forEach(x => { const on = pilih.has(+x.dataset.j); x.style.background = on ? 'var(--gold)' : ''; x.setAttribute('aria-pressed', on) }) });
        const go = ov.querySelector('[data-go]');
        go.onclick = () => {
          if (pilih.size < 3) return KS.toast('Pilih 3 bahan');
          const benar = [...pilih].filter(j => m[1].includes(bh[j])).length, v = cl((benar - (3 - benar)) / 3, 0, 1); sk += v;
          bs.forEach(x => { x.disabled = true; x.style.background = ''; if (m[1].includes(bh[+x.dataset.j])) x.classList.add('kz-ok'); else if (pilih.has(+x.dataset.j)) x.classList.add('kz-no') });
          ov.querySelector('.kz-f').textContent = benar === 3 ? 'Sempurna! Pelanggan puas.' : `${benar}/3 bahan benar.`; KS.sfx(benar === 3 ? 'win' : 'lose'); go.remove();
          lanjut(ov, r < 1, () => { r++; if (r < 2) satu(); else cb(sk / 2) });
        };
      });
    };
    satu();
  };
  E.kode = cb => {
    const bugs = acak(D().bug).slice(0, 2); let r = 0, sk = 0;
    const satu = () => {
      const b = bugs[r];
      kartu(`<p class="kz-p">Laporan bug ${r + 1}/2</p><h2 class="kz-q">${esc(b[0])}</h2><p class="kz-p">Ketuk baris yang salah</p><div class="kz-o">${b[1].map((l, j) => `<button class="btn g" data-j="${j}" style="font:700 13px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap">${j + 1}  ${esc(l)}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
        const bs = ov.querySelectorAll('[data-j]');
        bs.forEach(bt => bt.onclick = () => {
          const ok = +bt.dataset.j === b[2]; if (ok) sk++;
          bs.forEach(x => { x.disabled = true; if (+x.dataset.j === b[2]) x.classList.add('kz-ok'); else if (x === bt) x.classList.add('kz-no') });
          ov.querySelector('.kz-f').textContent = (ok ? 'Ketemu! ' : 'Bukan itu. ') + b[3]; KS.sfx(ok ? 'win' : 'lose');
          lanjut(ov, r < 1, () => { r++; if (r < 2) satu(); else cb(sk / 2) });
        });
      });
    };
    satu();
  };
  E.kasus = cb => {
    const c = ch(D().kasus), maks = 3 + (job().skill >= 60 ? 1 : 0), buka = new Set();
    const html = () => `<p class="kz-p">Kasus · periksa maksimal ${maks} lokasi (${maks - buka.size} lagi)</p><h2 class="kz-q">${esc(c[0])}</h2><p class="kz-p">Tersangka: ${c[1].map(x => INTI.chip(esc(x))).join('')}</p><div class="kz-o">${c[2].map((l, j) => buka.has(j) ? `<p class="story" style="text-align:left"><b>${esc(l[0])}:</b> ${esc(l[1])}</p>` : `<button class="btn g" data-l="${j}" ${buka.size >= maks ? 'disabled' : ''}>Periksa: ${esc(l[0])}</button>`).join('')}</div><div class="sec">Tunjuk pelaku</div><div class="kz-o">${c[1].map((x, j) => `<button class="btn" data-t="${j}" ${buka.size ? '' : 'disabled'}>${esc(x)}</button>`).join('')}</div>`;
    const ov = kartu(html(), null);
    const ikat = () => {
      const cd = ov.querySelector('.card'); cd.innerHTML = html();
      cd.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { buka.add(+b.dataset.l); ikat() });
      cd.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
        const ok = +b.dataset.t === c[3], bukti = [...buka].filter(j => c[2][j][2] === c[3]).length;
        KS.close(ov); KS.sfx(ok ? 'win' : 'lose');
        cb(ok ? (bukti >= 2 ? 1 : .7) : 0, ok ? ` Pelakunya memang ${c[1][c[3]]}, dengan ${bukti} bukti kuat.` : ` Salah tangkap! Pelaku sebenarnya ${c[1][c[3]]}.`);
      });
    };
    ikat();
  };
  E.urut = (set, cb) => {
    const seq = ch(D().urut[set]), tampil = acak(seq); let pos = 0, salah = 0;
    kartu(`<p class="kz-p">Ketuk sesuai urutan yang benar</p><h2 class="kz-q">Prosedur</h2><div class="kz-o">${tampil.map((t, j) => `<button class="btn g" data-j="${j}">${esc(t)}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
      const bs = ov.querySelectorAll('[data-j]');
      bs.forEach(bt => bt.onclick = () => {
        const t = tampil[+bt.dataset.j];
        if (t === seq[pos]) { bt.disabled = true; bt.classList.add('kz-ok'); bt.textContent = (pos + 1) + '. ' + t; pos++ } else { salah++; bt.classList.add('kz-no'); setTimeout(() => bt.classList.remove('kz-no'), 300) }
        if (pos >= seq.length) { ov.querySelector('.kz-f').textContent = salah ? `Selesai dengan ${salah} kesalahan.` : 'Sempurna, semua prosedur urut!'; lanjut(ov, false, () => cb(cl(1 - salah / seq.length, 0, 1))) }
      });
    });
  };
  E.order = cb => {
    let r = 0, sk = 0, dapat = 0;
    const satu = () => {
      const os = [0, 1, 2].map(() => { const km = R(2, 15); return { km, tarif: Math.round(km * R(2500, 4500) / 500) * 500 } }), rat = os.map(o => o.tarif / o.km), urut = rat.slice().sort((a, b) => b - a);
      kartu(`<p class="kz-p">Order ${r + 1}/3 · pilih yang paling untung per km</p><h2 class="kz-q">Order masuk</h2><div class="kz-o">${os.map((o, j) => `<button class="btn g" data-j="${j}">${o.km} km · ${rp(o.tarif)}</button>`).join('')}</div><p class="kz-f"></p>`, ov => {
        const bs = ov.querySelectorAll('[data-j]');
        bs.forEach(bt => bt.onclick = () => {
          const j = +bt.dataset.j, v = rat[j] === urut[0] ? 1 : rat[j] === urut[1] ? .5 : 0; sk += v; dapat += Math.round(os[j].tarif * .8);
          bs.forEach(x => { x.disabled = true; const q = +x.dataset.j; x.textContent += ` (${rp(Math.round(rat[q]))}/km)`; if (rat[q] === urut[0]) x.classList.add('kz-ok'); else if (x === bt) x.classList.add('kz-no') });
          ov.querySelector('.kz-f').textContent = v === 1 ? 'Pilihan paling untung!' : v ? 'Lumayan.' : 'Rugi waktu.';
          lanjut(ov, r < 2, () => { r++; if (r < 3) satu(); else { INTI.terima(dapat, 'Pendapatan order ojek', 'gaji'); cb(sk / 3, ` Pendapatan bersih ${rp(dapat)}.`) } });
        });
      });
    };
    satu();
  };
  E.konten = cb => {
    const C = D().konten, kn = S().kanal, r0 = INTI.acak('tren' + S().age), tren = acak(C.jenis).sort(() => r0() - .5).slice(0, 2);
    kartu(`<p class="kz-p">Langkah 1/3 · pilih jenis konten</p><h2 class="kz-q">Mau bikin video apa?</h2><div class="kz-o" style="grid-template-columns:1fr 1fr">${C.jenis.map((t, j) => `<button class="btn g" data-j="${j}">${esc(t)}${tren.includes(t) ? ' 🔥' : ''}</button>`).join('')}</div><p class="kz-p">🔥 = sedang tren tahun ini</p>`, ov => {
      ov.querySelectorAll('[data-j]').forEach(bt => bt.onclick = () => {
        const jenis = C.jenis[+bt.dataset.j]; KS.close(ov);
        INTI.tepat({ judul: 'Langkah 2/3 · rekam ' + jenis, n: 2, lebar: 14 + S().loo / 8, akhir: rek => {
          let ju = null, th = null;
          kartu(`<p class="kz-p">Langkah 3/3 · edit & unggah</p><h2 class="kz-q">Judul</h2><div class="seg" data-g="j">${C.judul.map((x, j) => `<button data-v="${j}">${esc(x[0])}</button>`).join('')}</div><h2 class="kz-q" style="margin-top:10px">Thumbnail</h2><div class="seg" data-g="t">${C.thumb.map((x, j) => `<button data-v="${j}">${esc(x[0])}</button>`).join('')}</div><button class="btn" data-go>Unggah</button>`, o2 => {
            o2.querySelectorAll('.seg').forEach(sg => sg.querySelectorAll('button').forEach(b => b.onclick = () => { sg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); if (sg.dataset.g === 'j') ju = +b.dataset.v; else th = +b.dataset.v }));
            o2.querySelector('[data-go]').onclick = () => {
              if (ju == null || th == null) return KS.toast('Pilih judul dan thumbnail');
              KS.close(o2);
              kn.cb = ju === 1 ? (kn.cb || 0) + 1 : 0;
              const isTren = tren.includes(jenis), benci = kn.cb >= 3;
              const base = 150 + kn.subs * .35, mult = (isTren ? 2.2 : 1) * (.55 + rek / 2 * .9) * C.judul[ju][1] * C.thumb[th][1] * (1 + S().fame / 120) * (1 + job().skill / 150) * (benci ? .6 : 1);
              const views = Math.round(base * mult * R(85, 115) / 100), subs = Math.round(views * (.015 + rek * .01) * (ju === 0 ? 1.3 : 1)) - (benci ? Math.round(kn.subs * .03) : 0);
              const uang = Math.round(views / 1000 * 2500);
              kn.subs = Math.max(0, kn.subs + subs); kn.vid++; kn.views += views; if (!kn.top || views > kn.top.v) kn.top = { v: views, t: jenis };
              if (uang) INTI.terima(uang, 'Pendapatan iklan video', 'gaji');
              KS.fx({ fame: views > 50000 ? 2 : views > 5000 ? 1 : 0 });
              const frac = cl(rek / 2 * .5 + (isTren ? .3 : .1) + (ju === 0 ? .2 : ju === 2 ? .15 : benci ? 0 : .1) + (th < 2 ? .05 : 0), 0, 1);
              cb(frac, ` Video "${jenis}" ditonton ${views.toLocaleString('id-ID')} kali, ${Math.round(views * .06).toLocaleString('id-ID')} suka, ${subs >= 0 ? '+' : ''}${subs.toLocaleString('id-ID')} pengikut. Pendapatan iklan ${rp(uang)}.` + (benci ? ' Penonton mulai muak dengan judul clickbait!' : ''));
            };
          });
        } });
      });
    });
  };
  // jalankan tugas sesuai mesinnya
  K.jalan = t => {
    const j = job(), lv = j.lvl <= 2 ? 2 : 3, cb = (f, x) => K.selesai(t, f, `Aku menyelesaikan tugas "${t.n}".`, x);
    if (t.m === 'skenario') return E.skenario(t.p, 2, cb);
    if (t.m === 'kuis') return INTI.kuis({ judul: t.n, topik: t.p, n: 3, lv, akhir: (b, n) => cb(b / n) });
    if (t.m === 'tepat') { let cu = 0, x = ''; if (t.id === 'darat') { cu = R(-5, 3); x = cu < -2 ? ' Cuaca buruk membuat pendaratan lebih sulit.' : cu > 1 ? ' Cuaca cerah membantu.' : '' } return INTI.tepat({ judul: t.n, n: 3, lebar: t.p + j.skill / 10 + cu, kec: 1 + (t.p < 14 ? .3 : 0), akhir: (b, n) => cb(b / n, x) }) }
    if (t.m === 'ingat') return INTI.ingat({ judul: t.n, n: 3, mulai: t.p, tampil: 450 + S().sma * 3, akhir: (b, n) => cb(b / n) });
    if (t.m === 'urut') return E.urut('pilot', cb);
    if (t.m === 'dapur') return E.dapur(t.p, cb);
    if (E[t.m]) return E[t.m](cb);
  };

  /* ============================================================
     TAMPILAN
     ============================================================ */
  const V = {};
  K.v = r => { K.ensure(); const [a, b] = String(r).split(':'); if (a === 'loker') return V.loker(b); if (!kr()) return KS.tab('karier'); (V[a] || V.hub)(b) };
  const back = r => () => KS.open(() => K.v(r));

  V.hub = () => {
    const j = KS.jfix(job()), k = kr(), b = K.boss(), kn = K.kat(j.n) === 'kreator';
    let h = `<div class="wcard"><b>${esc(KS.jTitle(j))}</b><p class="sub">${esc(k.nm)} · jenjang ${j.lvl}/6 · ${j.y} tahun · ${rp(j.s)}/th</p>` +
      KS.wbar('Target tahun ini ' + k.prog + '/' + k.tgt, Math.min(100, Math.round(k.prog / k.tgt * 100)), '#d4a017') +
      KS.wbar('Kinerja', j.perf, '#22c55e') + KS.wbar('Keahlian', j.skill, '#3b82f6') + KS.wbar('Stres', j.str, '#ef4444') +
      INTI.baris('Rapor tahun lalu', j.last || '-') + INTI.baris('Sisa cuti', k.cuti + ' hari') + `</div>`;
    h += `<div class="sec">Tugas khas ${esc(j.n)}</div>` + K.tugas().map(t => act('tg|' + t.id, t.ic, '#bfdbfe', t.n, `${t.d} · sisa ${INTI.sisa('tg' + t.id, 3)}×`, null, !INTI.sisa('tg' + t.id, 3))).join('');
    if (window.KAR) h += KAR.item();
    h += `<div class="sec">Orang-orang</div>` + (b ? nav('org:' + b.id, KS.av(b), '', 'Atasan: ' + b.name, `${b.tr} · ${KS.relMood(b.rel)[0]}`, b.rel + '%') : '') +
      nav('rekan', 'heart', '#fbcfe8', 'Rekan kerja', `${K.rekan().length} orang${K.saingan() ? ' · saingan: ' + K.saingan().name : ''}`, j.col + '%');
    h += `<div class="sec">Karier</div>` + nav('nilai', 'chart', '#bbf7d0', 'Target & penilaian', `${k.hist.length} penilaian tersimpan`) +
      nav('latih', 'book', '#ddd6fe', 'Pelatihan & sertifikasi', `${S().sertif.length} sertifikat`) +
      (kn ? nav('kanal', 'phone', '#bfdbfe', 'Kanal saya', `${S().kanal.subs.toLocaleString('id-ID')} pengikut · ${S().kanal.vid} video`) : '');
    h += `<div class="sec">Waktu & uang</div>` + act('lembur', 'hourglass', '#fde68a', 'Lembur', `+${rp(Math.round(j.s * .03))} · target +5 · sehat ↓ stres ↑ · sisa ${INTI.sisa('lembur', 3)}×`, null, !INTI.sisa('lembur', 3)) +
      nav('cuti', 'island', '#bae6fd', 'Ambil cuti', `Sisa ${k.cuti} hari`);
    const J = (x, ic, bg, t, s2) => KS.item('jw', x, ic, bg, t, s2, null, !!S().done['jw' + x]);
    h += `<div class="sec">Gaya kerja</div>` + J('hard', 'palu', '#bfdbfe', 'Kerja mati-matian setahun', 'Kinerja ↑ · stres ↑') + J('chill', 'lotus', '#bbf7d0', 'Kerja santai setahun', 'Stres ↓ · kinerja sedikit ↓');
    h += `<div class="sec">Langkah besar</div>` + act('pindah', 'phone', '#bfdbfe', 'Cari tawaran perusahaan lain', j.skill >= 40 ? `Gaji bisa naik ±${K.naikPindah()}%, jenjang tetap` : 'Butuh keahlian 40', null, j.skill < 40 || sudah('kpindah'));
    h += `<div class="sec">Berhenti</div>` + nav('resign', 'house', '#fecaca', 'Resign', 'Baik-baik atau mendadak') + (S().age >= 55 ? KS.item('retire', '', 'island', '#fde68a', 'Pensiun', 'Dapat 40% gaji tiap tahun') : '');
    KS.sheet(k.nm, h, null, () => KS.tab('karier'));
  };

  V.org = id => {
    const p = K.org(id); if (!p) return V.hub();
    const k = kr(), bos = id === k.boss, md = KS.relMood(p.rel), j = job();
    let h = `<div class="pv"><div class="pva">${KS.av(p)}</div><div><b>${esc(p.name)}</b><p class="sub">${bos ? 'Atasan langsung' : esc(p.jab || 'Rekan kerja')}${p.saing ? ' · saingan promosi' : ''} · ${p.age} tahun${p.kin != null && !bos ? ' · kinerja ' + p.kin : ''}</p>${KS.wbar(`<span style="color:${md[1]}">${md[0]}</span>`, p.rel, md[1])}</div></div>`;
    h += INTI.html('profil', p);
    if (p.mem && p.mem.length) h += `<div class="sec">Kenangan</div>` + p.mem.map(m => `<p class="story"><b>Umur ${m.a}</b> · ${esc(m.t)}</p>`).join('');
    const o = (x, ic, bg, t, s2, rr, dis) => act(`o|${x}|${id}`, ic, bg, t, s2, rr, dis);
    if (bos) {
      h += `<div class="sec">Urusan kerja</div>` + o('lapor', 'chart', '#bbf7d0', 'Lapor progres', `Senang kalau target ≥ 50% (${k.prog}/${k.tgt})`, null, sudah('kb1')) +
        o('masukan', 'book', '#bfdbfe', 'Minta masukan karier', 'Tahu apa yang kurang untuk promosi', null, sudah('kb2')) +
        o('promo', 'crown', '#fde68a', 'Ajukan promosi', j.lvl >= 6 ? 'Sudah di puncak' : `Ke ${KS.JT[j.n] ? KS.JT[j.n][j.lvl] : 'jenjang ' + (j.lvl + 1)}`, null, sudah('kpromo') || j.lvl >= 6) +
        o('gaji', 'money', '#bbf7d0', 'Minta naik gaji', 'Butuh kinerja 60 & hubungan 55', null, sudah('kraise'));
      h += `<div class="sec">Pendekatan</div>` + o('traktir', 'cauldron', '#fed7aa', 'Traktir makan siang', p.tr === 'Pelit' ? 'Dia sangat menghargainya' : '', rp(200e3), sudah('ktb')) + o('ngobrol', 'phone', '#bfdbfe', 'Ngobrol santai', 'Kenal seleranya', null, sudah('kno' + id)) + KS.item('hdhPilih', id, 'herb', '#bbf7d0', 'Beri hadiah', 'Pilih sesuai seleranya');
    } else {
      h += `<div class="sec">Interaksi</div>` + o('ngobrol', 'phone', '#bfdbfe', 'Ngobrol', 'Kenal seleranya', null, sudah('kno' + id)) +
        o('makan', 'cauldron', '#fed7aa', 'Makan siang bareng', 'Akrab, stres turun', rp(50e3), sudah('kma' + id)) +
        o('bantu', 'heart', '#fbcfe8', 'Bantu pekerjaannya', 'Dia berutang budi · stresmu naik', null, sudah('kba' + id)) +
        o('minta', 'jabat', '#bfdbfe', 'Minta bantuan', 'Butuh kedekatan 60 · target +6', null, sudah('kmi' + id) || p.rel < 60) +
        KS.item('hdhPilih', id, 'herb', '#bbf7d0', 'Beri hadiah', 'Pilih sesuai seleranya') +
        (p.saing ? o('fitnah', 'mask', '#fca5a5', 'Fitnah dia ke atasan', `Berhasil kalau atasan percaya padaku (hubungan 65, sekarang ${K.boss() ? K.boss().rel : 0}) · karma turun`, null, sudah('kfit')) : '') +
        (p.saing ? o('damai', 'lotus', '#bbf7d0', 'Ajak kerja sama', 'Persaingan bisa berakhir kalau dekat', null, sudah('kda' + id)) : '') +
        o('sahabat', 'heart', '#fbcfe8', 'Jadikan sahabat', 'Butuh kedekatan 80 · masuk daftar Relasi', null, p.rel < 80);
    }
    KS.sheet(p.name, h, null, back(bos ? 'hub' : 'rekan'));
  };

  V.rekan = () => {
    const sg = K.saingan();
    let h = `<p class="sub">Hubungan dengan rekan kerja menentukan suasana kantor dan stres.${sg ? ` ${esc(sg.name)} adalah saingan promosimu (kinerja ${sg.kin}). Kinerjamu harus lebih tinggi supaya atasan memilihmu.` : ''}</p>`;
    h += K.rekan().map(p => nav('org:' + p.id, KS.av(p), '', p.name, `${p.jab}${p.saing ? ' · saingan' : ''} · ${p.tr} · kinerja ${p.kin}`, `${KS.relMood(p.rel)[0]} ${p.rel}%`)).join('');
    KS.sheet('Rekan kerja', h, null, back('hub'));
  };

  K.syaratPromo = () => {
    const j = job(), k = kr(), b = K.boss(), sg = K.saingan(), nd = K.minSkill(j), cert = Math.max(0, j.lvl - 2);
    return [
      [`Kinerja minimal 70 (sekarang ${j.perf})`, j.perf >= 70],
      [`Keahlian minimal ${nd} (sekarang ${j.skill})`, j.skill >= nd],
      [`Target tahun ini tercapai atau rapor tahun lalu A/B`, k.hit || j.last === 'A' || j.last === 'B'],
      [`Hubungan dengan atasan minimal 55 (sekarang ${b ? b.rel : 0})`, b && b.rel >= 55],
      [`Sertifikat minimal ${cert} (punya ${S().sertif.length})`, S().sertif.length >= cert],
      [sg ? `Kinerja lebih tinggi dari saingan ${sg.name} (${sg.kin})` : 'Tidak ada saingan', !sg || j.perf > sg.kin]
    ];
  };
  V.nilai = () => {
    const j = job(), k = kr();
    let h = `<p class="sub">Target berupa poin dari tugas khas dan lembur. Tercapai = kinerja naik dan bonus target 5% gaji. Rapor akhir tahun (A–E) dihitung dari kinerja.</p>` +
      KS.wbar(`Target ${k.prog}/${k.tgt}`, Math.min(100, Math.round(k.prog / k.tgt * 100)), '#d4a017');
    if (j.lvl < 6) h += `<div class="sec">Syarat promosi ke ${esc(KS.JT[j.n] ? KS.JT[j.n][j.lvl] : 'jenjang ' + (j.lvl + 1))}</div>` + K.syaratPromo().map(([t, ok]) => INTI.baris(esc(t), ok ? '✓' : '✗')).join('') + `<p class="story">Ajukan lewat menu atasan.</p>`;
    h += `<div class="sec">Riwayat penilaian</div>` + (k.hist.length ? k.hist.slice().reverse().map(x => `<p class="story"><b>Umur ${x.a}</b> · ${esc(x.jab)} · rapor ${x.r} · target ${x.p}/${x.t} · gaji ${rp(x.s)}</p>`).join('') : '<p class="story">Belum ada penilaian.</p>');
    KS.sheet('Target & penilaian', h, null, back('hub'));
  };
  V.latih = () => {
    const j = job(), kat = K.kat(j.n), tp = K.def()[0][0];
    let h = `<p class="sub">Sertifikat menaikkan keahlian, jadi syarat promosi jenjang 3 ke atas, dan menambah skor CV saat melamar kerja di mana pun. Ujian: 3 soal, minimal benar 2.</p>`;
    h += D().sertif.map((c, i) => { const nmC = `${c[0]} ${tp}`, punya = S().sertif.some(x => x.n === nmC); return act('sert|' + i, 'book', '#ddd6fe', nmC, punya ? 'Sudah dimiliki' : `Butuh keahlian ${c[1]}`, rp(Math.round(j.s * c[2])), punya || j.skill < c[1] || sudah('ks' + i)) }).join('');
    if (S().sertif.length) h += `<div class="sec">Sertifikatku</div>` + S().sertif.map(x => `<p class="story">${esc(x.n)} · umur ${x.a}</p>`).join('');
    KS.sheet('Pelatihan & sertifikasi', h, null, back('hub'));
  };
  V.cuti = () => {
    const k = kr(), b = K.boss(), ok = b && (b.rel >= 50 || b.tr === 'Penyayang');
    let h = `<p class="sub">Jatah cuti ${k.cuti} hari lagi tahun ini (reset tiap tahun).</p>` +
      act('cuti|2', 'lotus', '#bbf7d0', 'Cuti 2 hari', 'Stres −10', '2 hari', k.cuti < 2) +
      act('cuti|5', 'island', '#bae6fd', 'Cuti seminggu', 'Stres −25, bahagia & sehat naik, kinerja −2', '5 hari', k.cuti < 5) +
      act('cuti|10', 'plane', '#bae6fd', 'Liburan panjang', ok ? 'Stres −50, bahagia +12, kinerja −6' : 'Atasan belum mengizinkan (hubungan 50)', '10 hari', k.cuti < 10 || !ok) +
      act('cuti|s', 'cross', '#fff', 'Cuti sakit', S().ill || S().hea < 50 ? 'Sehat naik, tidak memotong jatah' : 'Hanya kalau sakit atau sehat < 50', null, !(S().ill || S().hea < 50) || sudah('kcs'));
    KS.sheet('Cuti', h, null, back('hub'));
  };
  V.kanal = () => {
    const kn = S().kanal;
    KS.sheet('Kanal saya', `<p class="sub">Statistik kanal video. Konten yang sedang tren, rekaman yang bagus, dan judul jujur menumbuhkan pengikut.</p>` +
      INTI.baris('Pengikut', kn.subs.toLocaleString('id-ID')) + INTI.baris('Jumlah video', kn.vid) + INTI.baris('Total ditonton', kn.views.toLocaleString('id-ID')) +
      INTI.baris('Video terpopuler', kn.top ? `${esc(kn.top.t)} · ${kn.top.v.toLocaleString('id-ID')}×` : '-') +
      INTI.baris('Centang verifikasi', kn.subs >= 100000 ? '✓ Terverifikasi' : `di ${(100000).toLocaleString('id-ID')} pengikut`) +
      act('tg|video', 'phone', '#bfdbfe', 'Buat video baru', `Sisa ${INTI.sisa('tgvideo', 3)}× tahun ini`, null, !INTI.sisa('tgvideo', 3)), null, back('hub'));
  };
  V.resign = () => {
    const b = K.boss();
    KS.sheet('Resign', `<p class="sub">Resign baik-baik memberimu surat referensi (menambah skor CV) kalau hubungan dengan atasan minimal 50. Rekan yang dekat (70+) tetap jadi temanmu.</p>` +
      act('resign|baik', 'house', '#fde68a', 'Resign baik-baik', b && b.rel >= 50 ? 'Dapat surat referensi' : 'Atasan kurang suka, tanpa referensi') +
      act('resign|kabur', 'skull', '#fecaca', 'Resign mendadak', 'Lega, tapi tanpa referensi & karma turun'), null, back('hub'));
  };

  /* ---------- lowongan & lamaran ---------- */
  K.syarat = j => {
    const st = S(), E = st.edu, w = [];
    if (st.age < j.a) w.push('umur ' + j.a); if (E.lv < j.e) w.push(KS.EDU[j.e]); if (j.m && E.major !== j.m) w.push('jurusan ' + j.m);
    if (j.h && st.hea < j.h) w.push('sehat ' + j.h); if (j.l && st.loo < j.l) w.push('rupawan ' + j.l); if (j.f && st.fame < j.f) w.push('tenar ' + j.f);
    if (j.cv && KS.L() < j.cv) w.push(KS.lname(j.cv)); if (j.al && KS.cv().alch < j.al) w.push('alkimia ' + j.al);
    return w;
  };
  K.batas = j => Math.round(cl(15 + j.s / 1e7, 15, 70));
  K.orangDalam = j => S().people.find(p => p.alive && p.job && (p.job === j.n || p.job.includes(j.n)) && p.rel >= 50);
  K.cv = j => {
    const st = S(), r = st.rapor && st.rapor.length ? st.rapor[st.rapor.length - 1] : null, od = K.orangDalam(j);
    const b = [
      ['Pendidikan ' + KS.EDU[st.edu.lv], [0, 5, 10, 18, 30, 38][st.edu.lv] || 0],
      ['Rapor terakhir', r ? Math.round(cl((r.rata - 50) / 2, 0, 20)) : 0],
      ['Prestasi', Math.min(15, (st.prestasi || []).length * 3)],
      ['Sertifikat', Math.min(16, st.sertif.length * 4)],
      ['Surat referensi', Math.min(12, st.ref.length * 6)],
      ['Pengalaman kerja', Math.min(14, st.kerjaTh * 2)],
      ['Ketenaran', Math.min(20, Math.round(st.fame / 5))],
      ['Kecerdasan', Math.round(st.sma / 10)],
      [od ? 'Orang dalam: ' + od.name : 'Orang dalam', od ? 12 : 0],
      ...(window.TTO ? TTO.cv(j) : []), ...(window.PJR ? PJR.cv() : [])
    ];
    return { b, total: b.reduce((a, x) => a + x[1], 0) };
  };
  V.loker = i => {
    const j = KS.JOBS[+i]; if (!j) return KS.tab('karier');
    const w = K.syarat(j), cv = K.cv(j), bt = K.batas(j), ok = !w.length || S().cheat.job, def = K.def(j.n), co = def[0][0] + ' ' + D().perusahaan[(+i + S().age) % D().perusahaan.length];
    let h = `<div class="wcard"><b>${esc(KS.JT[j.n] ? KS.JT[j.n][0] : j.n)}</b><p class="sub">${esc(co)} · ${esc(j.n)}</p>` + INTI.baris('Gaji awal', '± ' + rp(Math.round(j.s * KS.eco().price))) + INTI.baris('Syarat', w.length ? esc(w.join(', ')) : 'terpenuhi ✓') + INTI.baris('Puncak karier', esc(KS.JT[j.n] ? KS.JT[j.n][5] : 'Direktur')) + `</div>`;
    h += `<div class="sec">Tugas sehari-hari</div>` + def[1].map(t => `<p class="story"><b>${esc(t[1])}</b> · ${esc(t[2])}</p>`).join('');
    h += `<div class="sec">Skor CV-mu: ${cv.total} (batas lolos berkas ${bt})</div>` + cv.b.map(x => INTI.baris(esc(x[0]), (x[1] < 0 ? '−' : '+') + Math.abs(x[1]))).join('');
    h += `<p class="story">Setelah lolos berkas: wawancara 2 soal ${esc(DATA.soal.topik[def[0][1]] || def[0][1])} + 1 pertanyaan HRD.</p>`;
    h += act('lamar|' + i, 'surat', '#bbf7d0', 'Kirim lamaran', ok ? (cv.total >= bt || S().cheat.job ? 'Berkas memenuhi batas' : 'Skor CV di bawah batas, kemungkinan ditolak') : 'Syarat belum terpenuhi', null, !ok || sudah('lm' + i) || (S().job && S().job.n === j.n));
    KS.sheet('Lowongan: ' + j.n, h, null, () => KS.tab('karier'));
  };
  K.tawaran = (i, skor, co) => {
    const j = KS.JOBS[+i], gaji = Math.round(j.s * KS.eco().price * (.92 + skor / 600)), bisaNego = skor >= 70;
    kartu(`<div class="pic">${KS.ico('surat', '#bbf7d0')}</div><h2>Tawaran kerja!</h2><p>${esc(co)} menawarimu posisi <b>${esc(KS.JT[j.n] ? KS.JT[j.n][0] : j.n)}</b> dengan gaji <b>${rp(gaji)}</b>/tahun. Skor seleksimu ${skor}.</p><button class="btn" data-a1>Terima</button><button class="btn g" data-a2>Nego gaji +8%</button><button class="btn r" data-a3>Tolak</button>`, ov => {
      const terima = (g, bos, t) => { KS.close(ov); if (S().job) K.arsip(null); S().job = { n: j.n, s: g, y: 0, perf: 50, lvl: 1, skill: 10 + Math.floor(S().sma / 10), str: 15, boss: bos, col: 50 }; S().retired = 0; K.ensure(); kr().nm = co; res('medali', '#bbf7d0', t) };
      ov.querySelector('[data-a1]').onclick = () => terima(gaji, 50, `Aku resmi bekerja sebagai ${KS.JT[j.n] ? KS.JT[j.n][0] : j.n} di ${co}. Gaji ${rp(gaji)}/tahun.`);
      ov.querySelector('[data-a2]').onclick = () => bisaNego ? terima(Math.round(gaji * 1.08), 55, `HRD setuju! Gajiku ${rp(Math.round(gaji * 1.08))}/tahun di ${co}.`) : terima(gaji, 42, `HRD keberatan menaikkan tawaran (skor seleksi di bawah 70). Aku tetap menerima ${rp(gaji)}/tahun, tapi kesan pertama ke atasan kurang baik.`);
      ov.querySelector('[data-a3]').onclick = () => { KS.close(ov); res('house', '#fde68a', `Aku menolak tawaran dari ${co}.`) };
    });
  };

  /* ============================================================
     AKSI
     ============================================================ */
  K.a = {
    tg(id) {
      const t = K.tugas().find(x => x.id === id); if (!t) return;
      if (!INTI.kuota('tg' + id, 3, 'Tugas ini sudah 3× tahun ini')) return;
      K.jalan(t);
    },
    lembur() {
      const j = job(); if (!INTI.kuota('lembur', 3, 'Sudah 3× lembur tahun ini')) return;
      const m = Math.round(j.s * .03); INTI.terima(m, 'Uang lembur', 'gaji'); kr().prog += 5; j.str = cl(j.str + 8); KS.fx({ hea: -2, hap: -1 });
      res('hourglass', '#fde68a', `Aku lembur sampai larut. Uang lembur ${rp(m)}, progres target ${kr().prog}/${kr().tgt}.`);
    },
    cuti(x) {
      const k = kr(), j = job(), st = S();
      if (x === 's') { if (!sekali('kcs')) return; KS.fx({ hea: 6 }); j.str = cl(j.str - 8); return res('cross', '#fff', 'Aku mengambil cuti sakit dan beristirahat di rumah.') }
      const d = +x; if (k.cuti < d) return KS.toast('Jatah cuti tidak cukup'); k.cuti -= d;
      if (d === 2) { j.str = cl(j.str - 10); KS.fx({ hap: 2 }); res('lotus', '#bbf7d0', 'Cuti dua hari. Tidur puas, pikiran lebih jernih.') }
      else if (d === 5) { j.str = cl(j.str - 25); j.perf = cl(j.perf - 2); KS.fx({ hap: 6, hea: 2 }); res('island', '#bae6fd', 'Cuti seminggu penuh. Aku pulang kampung dan makan masakan rumah.') }
      else { j.str = cl(j.str - 50); j.perf = cl(j.perf - 6); KS.fx({ hap: 12, hea: 3 }); res('plane', '#bae6fd', `Liburan panjang ke ${ch(['Bali', 'Labuan Bajo', 'Jepang', 'Raja Ampat', 'Lombok'])}. Stres hilang!`) }
    },
    sert(i) {
      const c = D().sertif[+i], j = job(), nmC = `${c[0]} ${K.def()[0][0]}`; if (sudah('ks' + i)) return;
      if (!INTI.bayar(Math.round(j.s * c[2]), 'Ujian ' + nmC, 'kerja')) return; S().done['ks' + i] = 1;
      INTI.kuis({ judul: 'Ujian ' + nmC, topik: K.def()[0][1], n: 3, lv: 3, akhir: b => {
        if (b >= 2) { S().sertif.push({ n: nmC, a: S().age }); j.skill = cl(j.skill + 6); KS.fx({ sma: 1 }); res('book', '#ddd6fe', `Lulus ujian (benar ${b}/3)! Aku mendapat ${nmC}. Keahlian +6.`) }
        else res('skull', '#e5e7eb', `Gagal ujian sertifikasi (benar ${b}/3). Biayanya hangus, coba lagi tahun depan.`);
      } });
    },
    resign(x) {
      const k = kr(), b = K.boss(), n = KS.jTitle(job()), co = k.nm;
      if (x === 'baik') { if (b && b.rel >= 50) { S().ref.push({ n: job().n, co, oleh: b.name, a: S().age }); KS.mem(b, 'Melepasku resign baik-baik') } }
      else KS.fx({ karma: -2, hap: 5 });
      const t = []; K.arsip(t); S().job = null;
      res('house', '#fde68a', `Aku resign dari ${co} sebagai ${n}.` + (x === 'baik' && b && b.rel >= 50 ? ` ${b.name} menuliskan surat referensi untukku.` : '') + (t.length ? ' ' + t.join(' ') : ''));
    },
    pindah() {
      const j = job(); if (j.skill < 40 || !sekali('kpindah')) return;
      const r = K.naikPindah(), ns = Math.round(j.s * (1 + r / 100)), co = K.def()[0][0] + ' ' + ch(D().perusahaan.filter(x => !kr().nm.endsWith(x)));
      kartu(`<div class="pic">${KS.ico('phone', '#bfdbfe')}</div><h2>Tawaran headhunter</h2><p>${esc(co)} menawariku posisi <b>${esc(KS.jTitle(j))}</b> dengan gaji <b>${rp(ns)}</b>/tahun (+${r}%). Atasan dan rekan kerja di sana baru semua, dan aku mulai dari kinerja 55.</p><button class="btn" data-a1>Pindah</button><button class="btn g" data-a2>Pakai untuk nego gaji</button><button class="btn r" data-a3>Tolak</button>`, ov => {
        const b = K.boss();
        ov.querySelector('[data-a1]').onclick = () => { KS.close(ov); const t = []; if (b && b.rel >= 50) S().ref.push({ n: j.n, co: kr().nm, oleh: b.name, a: S().age }); K.arsip(t); Object.assign(j, { s: ns, boss: 50, col: 45, perf: 55, jid: null }); K.ensure(); kr().nm = co; KS.fx({ hap: 6 }); res('phone', '#bfdbfe', `Aku pindah ke ${co}. Gaji naik ${r}% menjadi ${rp(ns)}/tahun.` + (t.length ? ' ' + t.join(' ') : '')) };
        ov.querySelector('[data-a2]').onclick = () => { KS.close(ov); if (b && b.rel >= 60) { j.s = Math.round(j.s * (1 + r / 200)); res('money', '#bbf7d0', `${b.name} tidak mau kehilanganku. Gajiku dinaikkan jadi ${rp(j.s)}/tahun.`) } else { if (b) b.rel = cl(b.rel - 12); K.sync(); res('skull', '#e5e7eb', `${b ? b.name : 'Atasan'} tersinggung dan menolak menaikkan gaji. (Nego berhasil kalau hubungan dengan atasan minimal 60.)`) } };
        ov.querySelector('[data-a3]').onclick = () => { KS.close(ov); if (b) { b.rel = cl(b.rel + 4); K.sync() } res('house', '#fde68a', 'Aku menolak tawaran itu dan tetap setia di kantor lama.') };
      });
    },
    lamar(i) {
      const j = KS.JOBS[+i]; if (!j || !sekali('lm' + i)) return;
      const cv = K.cv(j), bt = K.batas(j), def = K.def(j.n), co = def[0][0] + ' ' + D().perusahaan[(+i + S().age) % D().perusahaan.length];
      if (S().cheat.job) return K.tawaran(i, 100, co);
      if (K.syarat(j).length) return KS.toast('Syarat belum terpenuhi');
      if (cv.total < bt) return res('skull', '#e5e7eb', `Lamaranku ke ${co} tidak lolos seleksi berkas (skor CV ${cv.total}, batas ${bt}). Tambah sertifikat, prestasi, pengalaman, atau referensi.`);
      INTI.kuis({ judul: 'Wawancara · ' + co, topik: def[0][1], n: 2, lv: S().edu.lv >= 4 ? 3 : 2, akhir: b => {
        E.skenario('hrd', 1, beh => {
          const w = b / 2 * 55 + beh * 45, skor = Math.round(cl(cv.total * .4 + w * .6 + KS.ECO[KS.eco().ph][4] * 50, 0, 100));
          if (skor >= 45) K.tawaran(i, skor, co);
          else res('skull', '#e5e7eb', `Aku gagal di tahap wawancara ${co} (skor ${skor}, butuh 45). Jawaban soal dan sikap saat wawancara sangat menentukan.`);
        });
      } });
    },
    o(x, id) {
      const p = K.org(id), j = job(), k = kr(); if (!p) return; let t = '';
      if (x === 'lapor') { if (!sekali('kb1')) return; const ok = k.prog >= k.tgt / 2; p.rel = cl(p.rel + (ok ? 5 : -2)); t = ok ? `${p.name}: "Bagus, pertahankan."` : `${p.name}: "Progresmu masih jauh dari target. Kejar ya."` }
      else if (x === 'masukan') { if (!sekali('kb2')) return; p.rel = cl(p.rel + 2); const kurang = K.syaratPromo().filter(s => !s[1]).map(s => s[0]); t = `${p.name}: "` + (kurang.length ? 'Yang masih kurang: ' + kurang.join('; ') + '.' : 'Kamu sudah siap dipromosikan. Ajukan saja.') + '"' }
      else if (x === 'promo') {
        if (!sekali('kpromo')) return; const kurang = K.syaratPromo().filter(s => !s[1]);
        if (!kurang.length) { const o = KS.jTitle(j); j.lvl++; j.s = Math.round(j.s * R(122, 135) / 100); j.perf = 60; k.tgt = K.tgtAwal(); KS.fx({ hap: 12, fame: 2 }); KS.mem(p, 'Mempromosikanku'); const sg = K.saingan(); if (sg) { sg.rel = cl(sg.rel - 8); KS.mem(sg, 'Kalah promosi dariku') } t = `Promosi disetujui! Dari ${o} menjadi ${KS.jTitle(j)}. Gaji baru ${rp(j.s)}/tahun.` }
        else { p.rel = cl(p.rel - 3); KS.fx({ hap: -4 }); t = `Promosi ditolak. ${p.name}: "Belum sekarang." Yang kurang: ${kurang.map(s => s[0]).join('; ')}.` }
      }
      else if (x === 'gaji') {
        if (!sekali('kraise')) return;
        if (j.perf >= 60 && p.rel >= 55) { const pct = Math.round(cl(3 + (j.perf - 60) / 4 + (p.rel - 55) / 8, 3, 15) * (p.tr === 'Pelit' ? .6 : 1)); j.s = Math.round(j.s * (1 + pct / 100)); t = `Naik gaji ${pct}% disetujui! Gaji kini ${rp(j.s)}/tahun.` + (p.tr === 'Pelit' ? ' (Atasanku memang pelit.)' : '') }
        else { p.rel = cl(p.rel - 8); t = `${p.name} menolak. "Tunjukkan kinerja dulu." (Butuh kinerja 60 dan hubungan 55.)` }
      }
      else if (x === 'traktir') { if (sudah('ktb')) return; if (!INTI.bayar(200e3, 'Traktir atasan', 'kerja')) return; S().done.ktb = 1; p.rel = cl(p.rel + (p.tr === 'Pelit' ? 8 : p.tr === 'Pemarah' ? 2 : 4)); t = `Aku mentraktir ${p.name} makan siang. Obrolan jadi lebih cair.` }
      else if (x === 'ngobrol') { if (!sekali('kno' + id)) return; p.rel = cl(p.rel + 3); j.str = cl(j.str - 2); t = `Aku ngobrol santai dengan ${p.name} di pantri.` + INTI.pelajari(p) }
      else if (x === 'makan') { if (sudah('kma' + id)) return; if (!INTI.bayar(50e3, 'Makan siang bareng ' + p.name, 'makan')) return; S().done['kma' + id] = 1; p.rel = cl(p.rel + 5); j.str = cl(j.str - 3); KS.fx({ hap: 2 }); t = `Makan siang bareng ${p.name}. Kami bergosip soal kantor sambil tertawa.` }
      else if (x === 'bantu') { if (!sekali('kba' + id)) return; p.rel = cl(p.rel + 6); p.kin = cl(p.kin + 3); j.str = cl(j.str + 4); KS.fx({ karma: 1 }); t = `Aku membantu ${p.name} menyelesaikan kerjaannya. "Makasih banyak, aku utang budi."` }
      else if (x === 'minta') { if (p.rel < 60) return KS.toast('Butuh kedekatan 60'); if (!sekali('kmi' + id)) return; k.prog += 6; p.rel = cl(p.rel - 3); t = `${p.name} membantuku mengerjakan tugas. Progres target ${k.prog}/${k.tgt}.` }
      else if (x === 'fitnah') {
        if (!sekali('kfit')) return; const b = K.boss(); KS.fx({ karma: -10 });
        if (b && b.rel >= 65) { pindah(p, 'Musuh'); p.rel = 5; KS.mem(p, 'Dimutasi karena fitnahku'); j.perf = cl(j.perf + 6); const g = Math.random() < .5 ? 'm' : 'f', nb = INTI.npcBaru('Rekan Kerja', g, cl(S().age + R(-5, 5), 18, 60), { out: 'work', rel: 45 }); nb.name = nm(g); nb.jab = 'Pegawai pindahan'; nb.kin = R(40, 70); nb.rk = 1; k.org[nb.id] = nb; k.rek.push(nb.id); t = `${b.name} percaya ceritaku. ${p.name} dimutasi ke cabang lain, dan dia tahu siapa pelakunya. ${nb.name} menggantikannya.` }
        else { if (b) b.rel = cl(b.rel - 15); K.rekan().forEach(q => q.rel = cl(q.rel - 12)); j.perf = cl(j.perf - 10); KS.fx({ hap: -8 }); KS.mem(p, 'Kufitnah tapi ketahuan'); p.rel = cl(p.rel - 30); t = `Fitnahku ketahuan! ${b ? b.name : 'Atasan'} tidak percaya padaku, dan seisi kantor jadi menjauhiku.` }
      }
      else if (x === 'damai') { if (!sekali('kda' + id)) return; p.rel = cl(p.rel + 8); if (p.rel >= 60) { p.saing = 0; KS.mem(p, 'Berhenti bersaing dan mulai bekerja sama'); t = `Aku dan ${p.name} sepakat bekerja sama. Dia bukan saingan lagi.` } else t = `${p.name} masih ragu, tapi mulai melunak. (Persaingan berakhir di kedekatan 60.)` }
      else if (x === 'sahabat') { if (p.rel < 80) return KS.toast('Butuh kedekatan 80'); pindah(p, 'Sahabat'); KS.mem(p, 'Resmi bersahabat'); KS.fx({ hap: 6 }); t = `${p.name} sekarang sahabatku. Dia ada di daftar Relasi.` }
      K.sync(); res(KS.av(p), '#fbcfe8', t);
    }
  };

  /* ---------- akhir tahun ---------- */
  K.tahun = t => {
    const st = S(); K.ensure(); const j = st.job, k = kr(); if (!j || !k) return;
    st.kerjaTh++;
    if (k.prog >= k.tgt) { const bn = Math.round(j.s * .05); INTI.terima(bn, 'Bonus target kerja', 'gaji'); j.perf = cl(j.perf + 8); t.push(`Target kerja tercapai (${k.prog}/${k.tgt}). Bonus target ${rp(bn)}.`) }
    else if (k.prog < k.tgt * .3) { j.perf = cl(j.perf - 3); t.push(`Target kerja jauh dari tercapai (${k.prog}/${k.tgt}). Atasan menegurku.`) }
    else t.push(`Target kerja ${k.prog}/${k.tgt}, hampir tercapai.`);
    k.hist.push({ a: st.age, r: j.last || '-', p: k.prog, t: k.tgt, s: j.s, jab: KS.jTitle(j) }); if (k.hist.length > 30) k.hist.shift();
    k.prog = 0; k.hit = 0; k.tgt = K.tgtAwal(); k.cuti = 12;
    K.rekan().forEach(p => { p.kin = cl(p.kin + R(-3, 5), 20, 99); if (p.rel > 50) p.rel = cl(p.rel - 1) });
    K.sync();
  };

  K.E = E;
  return K;
})();

INTI.daftar({
  id: 'kerja', dunia: 'fana',
  norm(S) {
    if (!S.sertif) S.sertif = []; if (!S.ref) S.ref = []; if (S.kerjaTh == null) S.kerjaTh = S.job ? S.job.y || 0 : 0;
    if (!S.kanal) S.kanal = { subs: 0, vid: 0, views: 0, top: null, cb: 0 };
    KRJ.ensure();
  },
  tahun(t) { const S = KS.S; if (S.kerja && !S.job) { KRJ.arsip(t); return } KRJ.tahun(t) },
  kantor() {
    KRJ.ensure(); const S = KS.S, k = S.kerja; if (!S.job || !k) return '';
    const j = S.job;
    return `<div class="sec">Pekerjaan</div>` + KS.item('krj', 'hub', 'house', '#fde68a', 'Buka kantor: ' + k.nm, `${KS.jTitle(j)} · target ${k.prog}/${k.tgt} · stres ${j.str}%`, KS.rp(j.s) + '/th', false, true);
  },
  cari(id) { const k = KS.S.kerja; return k && k.org[id] || null },
  bukaOrang(id) { const k = KS.S.kerja; if (k && k.org[id]) { KS.open(() => KRJ.v('org:' + id)); return true } return false },
  profil(p) { return p.rk && p.jab ? INTI.baris('Jabatan', KS.esc(p.jab)) : '' },
  act: {
    krj: r => KS.open(() => KRJ.v(r)),
    kr: v => { const [a, ...x] = v.split('|'); KRJ.a[a] && KRJ.a[a](...x) },
    apply: i => KS.open(() => KRJ.v('loker:' + i))
  }
});
