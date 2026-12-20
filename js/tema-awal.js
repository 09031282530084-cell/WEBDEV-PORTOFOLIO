// Memasang tema tersimpan lebih awal sebelum halaman dirender agar tidak berkedip.
(function () {
  var warnaBar = { lilac: "#faf6ff", peach: "#fff8f2" };
  try {
    var tema = localStorage.getItem("tema");
    if (tema === "lilac" || tema === "peach") {
      document.documentElement.dataset.tema = tema;
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", warnaBar[tema]);
    }
  } catch (e) { /* Abaikan jika akses penyimpanan dibatasi */ }
})();
