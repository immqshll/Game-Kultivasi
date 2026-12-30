/* ============================================================
   SIMPANAN
   Menu: Menu > Slot simpanan > Ekspor / Impor / Batalkan impor
   File impor dianggap tidak tepercaya: diperiksa, dibersihkan, dicoba dulu, dan baru menggantikan simpanan setelah disetujui.
   Data: data/simpanan.js
   ============================================================ */
window.SMP = (function () {
  const M = {}, D = () => DATA.simpanan, esc = t => KS.esc(t), act = (a, ic, bg, t, s, dis) => KS.item('smp', a, ic, bg, t, s, null, dis);
  const CAD = () => KS.KEY + '-cadangan';
  const baca = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
  M.teks = () => JSON.stringify({ app: D().penanda, versi: D().versiFile, dibuat: new Date().toISOString(), S: KS.S, takdir: TKD.data() });
  M.nama = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `kultivasi-${String(KS.S.name || 'aku').toLowerCase().replace(/[^a-z0-9]/g, '') || 'aku'}-umur${KS.S.age}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.json` };

  /* ---------- pembersihan ----------
     Tanda < > dibuang dan " diganti tanda kutip melengkung, supaya isi file tidak bisa menjadi kode di halaman. */
  const bersihT = s => s.replace(/[<>]/g, '').replace(/"/g, '”').slice(0, 2000);
  const KODE = /^(id|u|rid|kpr|robe|jid|sw|k)$/;
  M.bersih = (o, d = 0) => {
    if (typeof o === 'string') return bersihT(o); if (o === null || typeof o === 'boolean') return o; if (typeof o === 'number') { if (!Number.isFinite(o)) throw 'Ada angka yang rusak'; return o }
    if (d > D().dalam) throw 'Susunan file terlalu rumit'; if (Array.isArray(o)) return o.map(x => M.bersih(x, d + 1));
    const r = {}; for (const k of Object.keys(o)) { if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue; const v = o[k]; r[bersihT(k)] = KODE.test(k) && typeof v === 'string' ? v.replace(/[^\w#.:-]/g, '').slice(0, 40) : M.bersih(v, d + 1) } return r;
  };
  /* mengembalikan simpanan yang sudah bersih, atau melempar alasan penolakan dalam bahasa biasa */
  M.periksa = teks => {
    if (typeof teks !== 'string' || !teks.trim()) throw 'Filenya kosong'; if (teks.length > D().maks) throw 'Filenya terlalu besar'; let d;
    try { d = JSON.parse(teks) } catch (e) { throw 'Isinya bukan simpanan game (format JSON rusak)' }
    if (!d || typeof d !== 'object' || Array.isArray(d)) throw 'Isinya bukan simpanan game'; if (d.app !== undefined && d.app !== D().penanda) throw 'File ini milik aplikasi lain'; if (d.versi > D().versiFile) throw 'File ini dibuat oleh versi game yang lebih baru';
    let s = d.app ? d.S : d; if (!s || typeof s !== 'object' || Array.isArray(s)) throw 'Simpanannya tidak ditemukan di dalam file'; if (s.v !== D().versiSave) throw 'Versi simpanannya tidak cocok';
    s = M.bersih(s);
    for (const [j, jenis, a, b] of D().wajib) { const v = j.split('.').reduce((o, k) => (o == null ? o : o[k]), s), ok = jenis === 'teks' ? typeof v === 'string' && v.length >= a && v.length <= b : jenis === 'angka' ? typeof v === 'number' && v >= a && v <= b : jenis === 'daftar' ? Array.isArray(v) && v.length <= b : v && typeof v === 'object' && !Array.isArray(v); if (!ok) throw `Bagian "${j}" hilang atau rusak` }
    if (!s.people.every(p => p && typeof p === 'object' && typeof p.id === 'string' && typeof p.name === 'string' && typeof p.type === 'string' && Number.isFinite(p.age) && Number.isFinite(p.rel))) throw 'Daftar orangnya rusak';
    if (!s.log.every(l => l && Number.isFinite(l.a) && Array.isArray(l.t))) throw 'Catatan hidupnya rusak'; if (!['fana', 'abadi', undefined].includes(s.world)) throw 'Dunianya tidak dikenal';
    // barang yang tidak dikenal game ini dibuang supaya Inventori tidak macet
    const c = s.cv; Object.keys(c.pills).forEach(k => { if (!KS.PILL[k] || !Number.isFinite(c.pills[k])) delete c.pills[k] }); c.techs = c.techs.filter(k => KS.TECH[k]); c.arts = c.arts.filter(i => Number.isInteger(i) && KS.ARTS[i]); return s;
  };
  /* memuat simpanan dan mencoba membuka layar utama; kalau ada yang gagal, simpanan lama dikembalikan */
  M.pasang = s => {
    const lama = JSON.stringify(KS.S), ovs = document.getElementById('ovs');
    try { KS.ganti(s); if (KS.S.alive) ['karier', 'aset', 'relasi', 'aktivitas'].forEach(t => { KS.tab(t); ovs.textContent = '' }); if (KS.S.alive && !KS.S.jail && KS.S.cv.r >= 1) ['main', 'inv', 'body', 'dao', 'tal', 'alch', 'shop', 'sect', 'iw'].forEach(x => { if (KS.SUB[x]) KS.SUB[x](); ovs.textContent = '' }); if (KS.S.alive) { KS.ACT.prof(); ovs.textContent = '' } KS.open(() => 0); ovs.textContent = ''; KS.setLast(null); KS.save(); return true }
    catch (e) { ovs.textContent = ''; KS.ganti(JSON.parse(lama)); KS.save(); return false }
  };
  const ringkas = s => `<b>${esc(s.name)} ${esc(s.sur || '')}</b><p class="sub">Umur ${Number(s.age).toLocaleString('id-ID')} · ${esc(KS.lname(s.cv.r >= 1 ? (s.cv.r - 1) * 9 + s.cv.s : 0))} · ${s.world === 'abadi' ? 'Alam Abadi' : 'Dunia fana'}</p><p class="sub">${KS.rp(s.money)} · ${KS.bs(s.cv.stones)}</p>`;
  const kabar = (ic, bg, h, p) => KS.card(`<div class="pic">${KS.ico(ic, bg)}</div><h2>${esc(h)}</h2><p>${esc(p)}</p><button class="btn" data-y>Oke</button>`, ov => { ov.querySelector('[data-y]').onclick = () => { KS.close(ov); if (KS.S.alive) KS.ACT.slots(); else KS.deathScreen() } });
  M.tinjau = teks => {
    let s, tk = null; try { s = M.periksa(teks); const d = JSON.parse(teks); if (d.app && d.takdir && typeof d.takdir === 'object') tk = TKD.bersih(d.takdir) } catch (e) { return kabar('skull', '#fecaca', 'File ditolak', (typeof e === 'string' ? e : 'Isinya tidak bisa dibaca') + '. Simpanan sekarang tidak berubah.') }
    KS.card(`<h2>Timpa simpanan?</h2><div style="text-align:left"><div class="sec">Dari file</div><div class="wcard">${ringkas(s)}</div><div class="sec">Yang akan diganti</div><div class="wcard">${ringkas(KS.S)}</div></div><p class="sub">Simpanan sekarang dicadangkan dulu, jadi impor ini bisa dibatalkan sekali. Tiga slot tidak berubah.</p><p class="sub">${tk ? `Benih Dao: file ${tk.total}, perangkat ini ${TKD.data().total} (total diperoleh). Yang lebih besar dipakai.` : 'File ini belum punya data Benih Dao, jadi benih dan Pohon Takdir di perangkat ini tetap.'}</p><button class="btn r" data-y>Ya, timpa</button><button class="btn g" data-n2>Batal</button>`, ov => {
      ov.querySelector('[data-n2]').onclick = () => { KS.close(ov); KS.ACT.slots() };
      ov.querySelector('[data-y]').onclick = () => {
        KS.close(ov); try { localStorage.setItem(CAD(), JSON.stringify({ t: new Date().toLocaleString('id-ID'), s: KS.S, k: tk ? TKD.data() : null, kt: tk ? Math.max(tk.total, TKD.data().total) : 0 })) } catch (e) { return kabar('skull', '#fecaca', 'Impor dibatalkan', 'Penyimpanan perangkat penuh, jadi cadangan tidak bisa dibuat. Simpanan sekarang tidak berubah.') }
        if (M.pasang(s)) { if (tk) TKD.gabung(tk); kabar('scroll', '#bbf7d0', 'Impor berhasil', `Selamat datang kembali, ${KS.S.name}.`) } else { localStorage.removeItem(CAD()); kabar('skull', '#fecaca', 'File ditolak', 'Isinya lolos pemeriksaan tapi tidak bisa dijalankan. Simpanan lama sudah dikembalikan.') }
      };
    }, true);
  };
  const salinan = t => KS.card(`<h2>Salin simpanan</h2><p class="sub">Salin semua teks ini lalu simpan di catatan. Untuk memuatnya, pakai Impor dari teks.</p><textarea id="smpT" readonly rows="6" style="width:100%;font:14px monospace"></textarea><button class="btn" data-s>Salin</button><button class="btn g" data-t>Tutup</button>`, ov => {
    const a = ov.querySelector('#smpT'); a.value = t; ov.querySelector('[data-t]').onclick = () => { KS.close(ov); KS.ACT.slots() };
    ov.querySelector('[data-s]').onclick = async () => { a.select(); try { await navigator.clipboard.writeText(t); KS.toast('Tersalin') } catch (e) { KS.toast('Tekan lama teksnya, lalu pilih Salin') } };
  }, true);
  M.a = {
    async ekspor() {
      const t = M.teks(), n = M.nama(); KS.toast('Menyiapkan file...');
      if (window.claude && window.claude.use) {
        const u = await Promise.race([window.claude.use('downloads').catch(() => null), new Promise(r => setTimeout(() => r(null), 4000))]);
        if (!u) return salinan(t); try { await u.save({ filename: n, data: new Blob([t], { type: 'application/json' }) }); KS.toast('File siap: ' + n) } catch (e) { salinan(t) } return;
      }
      let bingkai = true; try { bingkai = window.self !== window.top } catch (e) { } if (bingkai) return salinan(t); // di dalam bingkai, browser memblokir unduhan tanpa memberi tahu
      try { const a = document.createElement('a'), url = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.href = url; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000); KS.toast('File diunduh: ' + n) } catch (e) { salinan(t) }
    },
    salin() { salinan(M.teks()) },
    impor() {
      const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'smpF'; i.style.display = 'none'; const lama = document.getElementById('smpF'); if (lama) lama.remove(); document.body.appendChild(i);
      i.onchange = () => { const f = i.files[0]; i.remove(); if (!f) return; const ovs = document.getElementById('ovs'); ovs.textContent = ''; if (f.size > D().maks) return kabar('skull', '#fecaca', 'File ditolak', 'Filenya terlalu besar. Simpanan sekarang tidak berubah.'); const r = new FileReader(); r.onload = () => M.tinjau(String(r.result)); r.onerror = () => kabar('skull', '#fecaca', 'File ditolak', 'File tidak bisa dibuka. Simpanan sekarang tidak berubah.'); r.readAsText(f) }; i.click();
    },
    tempel() { KS.card(`<h2>Impor dari teks</h2><p class="sub">Tempel teks simpanan yang pernah kamu salin.</p><textarea id="smpP" rows="6" style="width:100%;font:16px monospace" aria-label="Teks simpanan"></textarea><button class="btn" data-y>Periksa</button><button class="btn g" data-t>Batal</button>`, ov => { ov.querySelector('[data-t]').onclick = () => { KS.close(ov); KS.ACT.slots() }; ov.querySelector('[data-y]').onclick = () => { const v = ov.querySelector('#smpP').value; KS.close(ov); M.tinjau(v) } }, true) },
    batal() { const c = baca(CAD()); if (!c || !c.s) return KS.toast('Tidak ada cadangan'); localStorage.removeItem(CAD()); if (M.pasang(c.s)) { if (c.k && TKD.data().total === c.kt) TKD.ganti(c.k); kabar('scroll', '#bbf7d0', 'Impor dibatalkan', `Kehidupan ${KS.S.name} sudah dikembalikan.`) } }
  };
  M.html = () => { const c = baca(CAD()); return `<div class="sec">File simpanan</div>` + act('ekspor', 'scroll', '#bbf7d0', 'Ekspor ke file', 'Simpan kehidupan ini di luar browser') + act('impor', 'book', '#bfdbfe', 'Impor dari file', 'Diperiksa dan dikonfirmasi dulu sebelum menimpa') + act('salin', 'phone', '#fff', 'Salin sebagai teks', 'Kalau perangkatmu tidak bisa mengunduh') + act('tempel', 'phone', '#fff', 'Impor dari teks', '') + (c && c.s ? act('batal', 'hourglass', '#fecaca', 'Batalkan impor terakhir', `Kembali ke ${c.s.name}, umur ${c.s.age} · ${c.t}`) : '') };
  return M;
})();
INTI.daftar({ id: 'simpanan', dunia: 'keduanya', simpanan() { return SMP.html() }, act: { smp: a => SMP.a[a] && SMP.a[a]() } });
