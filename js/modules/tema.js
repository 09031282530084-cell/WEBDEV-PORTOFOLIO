const warnaTema = {
  pink: "#fff6f8",
  lilac: "#faf6ff",
  peach: "#fff8f2"
};

/**
 * Menginisialisasi pengubah tema warna (pink, lilac, peach) dan menyimpannya di localStorage.
 */
export function initTema() {
  const titikTema = document.querySelectorAll(".titik");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!titikTema.length) return;

  function pasangTema(nama) {
    document.documentElement.dataset.tema = nama;
    if (metaTheme && warnaTema[nama]) {
      metaTheme.setAttribute("content", warnaTema[nama]);
    }
    titikTema.forEach(function (t) {
      t.setAttribute("aria-pressed", String(t.dataset.tema === nama));
    });
  }

  let temaAwal = "pink";
  try {
    const tersimpan = localStorage.getItem("tema");
    if (["pink", "lilac", "peach"].includes(tersimpan)) temaAwal = tersimpan;
  } catch (e) {
    // Abaikan jika penyimpanan ditolak
  }

  pasangTema(temaAwal);

  titikTema.forEach(function (t) {
    t.addEventListener("click", function () {
      pasangTema(t.dataset.tema);
      try {
        localStorage.setItem("tema", t.dataset.tema);
      } catch (e) {
        // Abaikan jika penyimpanan ditolak
      }
    });
  });
}
