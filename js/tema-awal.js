// Dijalankan lebih dulu di <head> (bukan module) supaya tema pilihan langsung terpasang tanpa berkedip.
(function () {
  var warnaBar = { lilac: "#faf6ff", peach: "#fff8f2" };
  try {
    var tema = localStorage.getItem("tema");
    if (tema === "lilac" || tema === "peach") {
      document.documentElement.dataset.tema = tema;
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", warnaBar[tema]);
    }
  } catch (e) { /* penyimpanan ditolak, pakai tema bawaan */ }
})();
