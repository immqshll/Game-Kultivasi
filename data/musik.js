/* ============================================================
   MUSIK: bahan untuk fitur/musik.js. Nada dihitung dalam setengah nada dari "dasar" (nomor MIDI).
   ============================================================ */
window.DATA = window.DATA || {};
DATA.musik = {
  awal: { m: 1, mv: 35, e: 1, ev: 100 }, // musik nyala 35%, efek nyala 100%
  keras: 1.15, silang: 2, silangTarung: .6, lega: 3.2, maksBunyi: 30,
  // akor: jarak nada dari dasar akor
  akor: { M: [0, 4, 7], m: [0, 3, 7], s: [0, 5, 7], n: [0, 2, 7], j: [0, 4, 7, 11], k: [0, 3, 7, 10], l: [0, 7, 12] },
  suasana: {
    // dasar, tempo, tangga nada melodi, rangkaian akor [jarak dari dasar, jenis]
    fana: { dasar: 62, tempo: 72, tangga: [0, 2, 4, 7, 9], rangkai: [
      [[0, 'M'], [-3, 'm'], [5, 'n'], [-5, 's']], [[0, 'n'], [4, 'm'], [-3, 'k'], [-5, 'M']], [[-3, 'm'], [5, 'M'], [0, 'M'], [2, 'k']], [[5, 'j'], [0, 'M'], [2, 'm'], [-5, 's']], [[0, 'M'], [-5, 'M'], [-3, 'k'], [4, 'm']], [[2, 'k'], [-5, 's'], [0, 'n'], [0, 'M']]] },
    abadi: { dasar: 57, tempo: 54, tangga: [0, 2, 4, 7, 9, 11], rangkai: [
      [[0, 'j'], [2, 'n'], [-3, 'k'], [5, 'j']], [[0, 'l'], [-4, 'j'], [-2, 'n'], [0, 's']], [[-3, 'k'], [2, 's'], [0, 'j'], [4, 'k']], [[5, 'j'], [4, 'k'], [-3, 'n'], [0, 'l']], [[0, 'n'], [7, 's'], [5, 'j'], [2, 'k']]] },
    tarung: { dasar: 50, tempo: 126, tangga: [0, 3, 5, 7, 10], rangkai: [
      [[0, 'm'], [0, 'm'], [-4, 'M'], [-2, 'M']], [[0, 'k'], [3, 'M'], [-2, 'M'], [5, 'm']], [[0, 'm'], [1, 'M'], [0, 'm'], [-2, 's']], [[5, 'm'], [0, 'm'], [-4, 'j'], [-5, 'm']], [[0, 'l'], [-2, 'M'], [3, 'n'], [1, 'M']]] },
    terobosan: { dasar: 52, tempo: 96, tangga: [0, 2, 3, 5, 7, 8, 10], rangkai: [
      [[0, 'm'], [2, 's'], [3, 'M'], [5, 'n']], [[0, 's'], [3, 'n'], [5, 'm'], [7, 's']], [[-4, 'j'], [-2, 'M'], [0, 'm'], [2, 's']]] }
  },
  // pola 16 ketukan genderang: berat, tengah, ringan
  genderang: [['x.....x.x.......', '....x.......x...', '..x...x...x...x.'], ['x..x....x..x....', '....x.......x.x.', 'x.x.x.x.x.x.x.x.'], ['x.......x.x...x.', '......x.....x...', '..x.x...x.x...x.'], ['x.x.....x.....x.', '....x..x....x...', 'x...x...x...x...']],
  // irama melodi dalam seperdelapan: [mulai, panjang]
  irama: [[[0, 3], [3, 1], [4, 4]], [[0, 2], [2, 2], [4, 3], [7, 1]], [[1, 2], [3, 1], [4, 2], [6, 2]], [[0, 6], [6, 2]], [[2, 2], [4, 1], [5, 3]], [[0, 1], [1, 1], [2, 4], [6, 1]]]
};
