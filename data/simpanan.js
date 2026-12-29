/* Data fitur SIMPANAN: batas dan pemeriksaan file impor. */
window.DATA = window.DATA || {};
DATA.simpanan = {
  penanda: 'kehidupan-kultivasi', versiFile: 1, versiSave: 2, maks: 4 * 1024 * 1024, dalam: 14,
  // bagian wajib: [jalur, jenis, minimal, maksimal]
  wajib: [['name', 'teks', 1, 60], ['age', 'angka', 0, 1e10], ['money', 'angka', -1e18, 1e18], ['hap', 'angka', 0, 100], ['hea', 'angka', 0, 100], ['sma', 'angka', 0, 100], ['loo', 'angka', 0, 100], ['karma', 'angka', 0, 100], ['fame', 'angka', 0, 100],
    ['people', 'daftar', 0, 5000], ['log', 'daftar', 0, 5000], ['assets', 'daftar', 0, 5000], ['edu', 'isi'], ['cheat', 'isi'], ['cv', 'isi'], ['cv.r', 'angka', 0, 15], ['cv.s', 'angka', 1, 9], ['cv.qi', 'angka', 0, 1e30], ['cv.stones', 'angka', 0, 1e30], ['cv.techs', 'daftar', 0, 200], ['cv.arts', 'daftar', 0, 200], ['cv.pills', 'isi']]
};
