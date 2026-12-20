// Dijalankan lebih dulu di <head> (bukan module) supaya tema pilihan langsung terpasang tanpa berkedip.
// Daftar tema yang sah sama dengan js/modules/tema.js.
(function () {
  try {
    var tema = localStorage.getItem("tema");
    if (tema === "lilac" || tema === "peach") document.documentElement.dataset.tema = tema;
  } catch (e) { /* penyimpanan ditolak, pakai tema bawaan */ }
})();
