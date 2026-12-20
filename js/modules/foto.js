import { hujanEmoji } from "./efek.js";

/**
 * Menginisialisasi interaksi kamera (kilat dan teks "cekrek!") pada foto hero.
 */
export function initFoto() {
  const fotoBtn = document.getElementById("fotoBtn");
  if (!fotoBtn) return;

  const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function jepret() {
    if (kurangiGerak) return;
    fotoBtn.classList.remove("jepret");
    void fotoBtn.offsetWidth;
    fotoBtn.classList.add("jepret");
  }

  fotoBtn.addEventListener("click", function (e) {
    const kotak = fotoBtn.getBoundingClientRect();
    hujanEmoji(
      e.clientX || kotak.left + kotak.width / 2,
      e.clientY || kotak.top + kotak.height / 3
    );
    jepret();
    setTimeout(jepret, 220);
  });

  fotoBtn.addEventListener("pointerenter", function (e) {
    if (e.pointerType !== "mouse") return;
    jepret();
  });

  fotoBtn.addEventListener("focus", function () {
    if (fotoBtn.matches(":focus-visible")) jepret();
  });
}
