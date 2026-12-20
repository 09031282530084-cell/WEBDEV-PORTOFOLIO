const warnaTema = {
  pink: "#fff6f8",
  lilac: "#faf6ff",
  peach: "#fff8f2"
};

/**
 * Mengatur pergantian tema warna (pink, lilac, peach) dan menyimpannya ke localStorage.
 */
export function initTema() {
  const tombolTema = document.querySelectorAll(".titik-tema");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!tombolTema.length) return;

  function pasangTema(nama) {
    document.documentElement.dataset.tema = nama;
    if (metaTheme && warnaTema[nama]) {
      metaTheme.setAttribute("content", warnaTema[nama]);
    }
    tombolTema.forEach(function (tombol) {
      tombol.setAttribute("aria-pressed", String(tombol.dataset.tema === nama));
    });
  }

  let temaAwal = "pink";
  try {
    const tersimpan = localStorage.getItem("tema");
    if (["pink", "lilac", "peach"].includes(tersimpan)) temaAwal = tersimpan;
  } catch (e) {
    // Abaikan jika penyimpanan dibatasi
  }

  pasangTema(temaAwal);

  tombolTema.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      pasangTema(tombol.dataset.tema);
      try {
        localStorage.setItem("tema", tombol.dataset.tema);
      } catch (e) {
        // Abaikan jika penyimpanan dibatasi
      }
    });
  });
}
