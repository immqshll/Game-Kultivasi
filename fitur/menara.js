/* ============================================================
   MENARA SERATUS LANTAI
   Menu: Kultivasi > Menara Seratus Lantai > tantang, naik otomatis, daftar bos, aturan lantai
   Data di S.menara {top}. Isi tiap lantai dihitung dari nomornya, jadi selalu sama. Tiap bos menambah tempur 2% (lihat cp() di index.html).
   ============================================================ */
window.MNR = (function () {
  const M = {}, D = () => DATA.menara, T = () => DATA.tarung, k = INTI.kit('mnr', 'mn', 'mn:'), { nav, act } = k;
  const S = () => KS.S, C = () => KS.S.cv, G = () => KS.S.menara, esc = t => KS.esc(t), big = n => KS.big(n);
  M.fix = () => { const s = S(); if (!s) return; if (!s.menara || typeof s.menara !== 'object') s.menara = {}; const t = Math.floor(+s.menara.top); s.menara.top = t > 0 ? Math.min(100, t) : 0 };
  M.bos = () => Math.floor(G().top / 10); M.gelar = () => { const b = M.bos(); return b ? D().bos[b - 1].gelar : '' };
  const mxL = () => (KS.REALM.length - 1) * 9;
  M.lv = f => f <= 50 ? Math.round(1 + (f - 1) * 61 / 49) : Math.round(64 + (f - 51) * (mxL() - 64) / 49);
  const biasa = () => Object.keys(T().jenis).filter(x => !T().jenis[x].bos), EL = () => Object.keys(T().kuat);
  M.lantai = f => {
    const b = f % 10 === 0 ? D().bos[f / 10 - 1] : null, J = biasa(), jenis = b ? b.id : J[(f * 3) % 8], els = b ? T().jenis[b.id].el : EL(), el = b ? els[0] : jenis === 'petir' ? 'Petir' : jenis === 'es' ? 'Es' : els[(f * 5 + Math.floor(f / 8)) % 8], N = D().aturan, i1 = (f * 7 + Math.floor((f - 1) / 20) * 3) % 20, L = [i1];
    if (f > 40 && !b) { let i2 = (f * 11 + 5) % 20; const tabrak = (x, y) => x === y || (x === 6 && y === 7) || (x === 7 && y === 6) || (x === 3 && y === 13) || (x === 13 && y === 3); while (tabrak(i1, i2)) i2 = (i2 + 1) % 20; L.push(i2) }
    const pas = [EL()[f % 8], EL()[(f + 3) % 8]], at = {}, teks = L.map(i => { const [n, d, x] = N[i]; Object.assign(at, x); if (x.segel) at.segel = pas; return [n, d.replace('{el}', pas.join(' dan '))] });
    return { f, bos: b, n: b ? b.n : `${D().nama[jenis]} lantai ${f}`, e: Math.round(KS.base(M.lv(f)) * (f <= 50 ? 1 + f * .03 : 3 + (f - 50) * .1) * (b ? 1.1 : .85)), jenis, el, at, teks, batu: Math.round(KS.hasil(M.lv(f)) * (b ? 8 : 1.5)) };
  };
  const opsi = l => ({ jenis: l.jenis, el: l.el, at: l.at, judul: `Lantai ${l.f}`, catatan: l.teks.map(x => x[1]).join('. ') + '.' });
  M.boleh = f => f <= 100 && C().r >= 1 && (f <= 50 || KS.abd());
  // memberi hadiah satu lantai dan menaikkan progres; mengembalikan kalimat
  M.naik = l => {
    const g = G(), c = C(); if (l.f !== g.top + 1) return ''; g.top = l.f; if (l.f % 5 === 0) FKS.ubah('pgm', l.bos ? 3 : 1); c.stones += l.batu; let t = `+${big(l.batu)} batu roh.`; if (!l.bos) return t; const b = l.bos;
    if (b.k) { if (c.techs.includes(b.k)) { const v = Math.round(KS.hasil(M.lv(l.f)) * 5); c.stones += v; t += ` Kitabnya sudah kupunya, diganti ${big(v)} batu roh.` } else { c.techs.push(b.k); t += ` Mendapat kitab ${KS.TECH[b.k].n}!` } } else if (c.arts.includes(b.a)) { const v = Math.round(KS.hasil(M.lv(l.f)) * 5); c.stones += v; t += ` Pusakanya sudah kupunya, diganti ${big(v)} batu roh.` } else { c.arts.push(b.a); t += ` Mendapat pusaka ${KS.ARTS[b.a][0]}!` }
    KS.fx({ fame: 4, hap: 5 }); return t + ` Gelar baru: ${b.gelar}. Tempur +2% selamanya.`;
  };
  M.gambar = () => { if (window.GYA && GYA.on()) return GYA.menara(); const t = G().top, W = Array.from({ length: 10 }, (_, i) => { const y = 176 - i * 15, w = 56 - i * 3.6, on = t >= (i + 1) * 10, kini = Math.floor(t / 10) === i; return `<g stroke="#111" stroke-width="1.6" stroke-linejoin="round"><path d="M${200 - w} ${y}h${w * 2}v-10h${-w * 2}z" fill="${on ? '#fde68a' : kini ? '#fdba74' : '#64748b'}"/><path d="M${200 - w - 9} ${y - 9}Q${200 - w} ${y - 10} ${200 - w + 2} ${y - 15}h${w * 2 - 4}Q${200 + w} ${y - 10} ${200 + w + 9} ${y - 9}z" fill="${on ? '#c0392b' : '#334155'}"/></g>` + [-.5, 0, .5].map(x => `<rect x="${200 + w * x * 1.3 - 2.5}" y="${y - 8}" width="5" height="6" fill="${on ? '#fff7d6' : '#1e293b'}"/>`).join('') }).join(''); return `<div class="iw scene"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Menara, lantai tertinggi ${t}"><rect width="400" height="200" fill="#1e1b4b"/><rect y="120" width="400" height="80" fill="#3730a3"/>${Array.from({ length: 24 }, (_, i) => `<circle class="tw" style="animation-delay:-${i % 5 * .5}s" cx="${(i * 83 + 17) % 400}" cy="${(i * 37 + 9) % 110}" r="${.8 + i % 3 * .5}" fill="#fff"/>`).join('')}<path d="M0 182Q100 168 200 178T400 174V200H0z" fill="#0f172a"/>${W}<path d="M200 26v-14" stroke="#fde68a" stroke-width="3"/><circle cx="200" cy="10" r="4" fill="${t >= 100 ? '#facc15' : '#94a3b8'}"/></svg><span class="cap">Lantai tertinggi: ${t}</span></div>` };

  const V = {}; M.v = k.rute(V, M.fix); const back = r => () => KS.open(() => M.v(r));
  V.hub = () => {
    const g = G(), f = g.top + 1; let h = M.gambar() + (M.gelar() ? `<p class="sub">Gelar: ${M.gelar()} · tempur +${M.bos() * 2}%</p>` : '');
    if (f > 100) h += '<p class="story">Seratus lantai sudah di bawah kakiku. Dari puncak, awan terlihat seperti lantai.</p>';
    else { const l = M.lantai(f), J = T().jenis[l.jenis], ok = M.boleh(f); h += `<div class="wcard"><b>Lantai ${f}${l.bos ? ' · BOS' : ''}: ${esc(l.n)}</b><p class="sub">${esc(J.n)} · ${l.el}. ${esc(J.d)}</p>${l.teks.map(x => `<p class="sub"><b>${esc(x[0])}</b>: ${esc(x[1])}</p>`).join('')}${INTI.baris('Disarankan', KS.lname(M.lv(f)))}${INTI.baris('Kekuatan', `${big(l.e)} (aku ${big(KS.cp())})`)}${ok ? INTI.baris('Peluang otomatis', `sekitar ${TRG.peluang(l.n, l.e, opsi(l))}%`) : ''}${INTI.baris('Hadiah', `${big(l.batu)} ◆${l.bos ? ' + ' + esc(l.bos.k ? KS.TECH[l.bos.k].n : KS.ARTS[l.bos.a][0]) : ''}`)}</div>` + (ok ? act('tantang', 'sword', '#fecaca', `Tantang lantai ${f}`, `${D().energi} energi · kalah tidak menurunkan lantai`) + act('auto', 'hourglass', '#e5e7eb', 'Naik otomatis', 'Sampai kalah atau energi habis') : `<p class="story">${C().r < 1 ? 'Gerbang menara hanya terbuka untuk kultivator.' : 'Lantai 51 ke atas tertutup awan. Hanya yang sudah mencapai Alam Abadi bisa melewatinya.'}</p>`) }
    KS.sheet('Menara Seratus Lantai', h + nav('bos', 'crown', '#fde68a', 'Daftar bos', `${M.bos()}/10 dikalahkan`) + nav('aturan', 'scroll', '#ddd6fe', 'Aturan lantai', '20 aturan yang bisa muncul'), null, () => KS.open(KS.cvSheet));
  };
  V.bos = () => KS.sheet('Daftar bos', D().bos.map((b, i) => { const J = T().jenis[b.id], ya = M.bos() > i; return `<div class="wcard" style="${ya ? 'background:#fef9c3;color:#111' : ''}"><b>Lantai ${(i + 1) * 10}: ${esc(b.n)}</b><p class="sub">${ya ? 'Sudah dikalahkan · gelar ' + b.gelar : J.el[0] + ' · ' + esc(J.d)}</p>${INTI.baris('Hadiah', esc(b.k ? KS.TECH[b.k].n : KS.ARTS[b.a][0]))}</div>` }).join(''), null, back('hub'));
  V.aturan = () => KS.sheet('Aturan lantai', '<p class="sub">Satu aturan tiap lantai. Di atas lantai 40, lantai biasa punya dua aturan.</p>' + D().aturan.map(x => `<div class="wcard"><b>${x[0]}</b><p class="sub">${x[1].replace('{el}', 'dua elemen')}</p></div>`).join(''), null, back('hub'));
  const kalah = () => { KS.fx({ hea: -KS.R(2, 7) }); return KS.checkDeath() };
  M.a = {
    tantang() { M.fix(); const l = M.lantai(G().top + 1); if (G().top >= 100 || !M.boleh(l.f) || !KS.spend(D().energi)) return; KS.setLast(() => M.v('hub')); KS.save(); KS.fight(l.n, l.e, null, null, T().jenis[l.jenis].ic, '#ddd6fe', Object.assign({ selesai: B => { if (B.akhir === 'win') return k.res(l.bos ? 'crown' : 'gate', '#fde68a', `Lantai ${l.f} terlewati! ` + M.naik(l)); if (B.akhir === 'flee') return k.res('gate', '#e5e7eb', `Aku turun kembali dari lantai ${l.f}.`); if (!kalah()) k.res('skull', '#fecaca', `Lantai ${l.f} masih terlalu berat. Progresku tetap di lantai ${G().top}.`) } }, opsi(l))) },
    auto() { M.fix(); const a = G().top, st = C().stones; let mati = 0, g = 0; if (a >= 100 || !M.boleh(a + 1)) return; while (g++ < 100 && G().top < 100 && M.boleh(G().top + 1)) { if (!S().cheat.nrg && C().en < D().energi) break; if (!KS.spend(D().energi)) break; const l = M.lantai(G().top + 1), B = TRG.jalan(TRG.baru(l.n, l.e, opsi(l))); TRG.pakaiPil(B); S().st[B.akhir]++; if (B.akhir !== 'win') { if (kalah()) return; mati = l.f; break } M.naik(l) } if (g === 1 && !mati) return KS.toast('Energi kurang'); KS.setLast(() => M.v('hub')); const n = G().top - a; k.res(n ? 'crown' : 'skull', n ? '#fde68a' : '#fecaca', (n ? `Aku naik ${n} lantai, sampai lantai ${G().top}. +${big(C().stones - st)} batu roh.` : 'Aku belum berhasil naik.') + (mati ? ` Lantai ${mati} menghentikanku.` : '')) }
  };
  return M;
})();
INTI.daftar({
  id: 'menara', dunia: 'keduanya', norm() { MNR.fix() },
  act: { mnr: r => KS.open(() => MNR.v(r)), mn: v => { const [a, ...x] = v.split('|'); MNR.a[a] && MNR.a[a](...x) } }
});
