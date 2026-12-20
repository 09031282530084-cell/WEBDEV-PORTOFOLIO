import { hujanEmoji } from "./efek.js";

/**
 * Menginisialisasi animasi kilat dan teks "cekrek!" pada foto utama.
 */
export function initFoto() {
  const tombolFoto = document.getElementById("tombolFoto");
  if (!tombolFoto) return;

  const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function jepret() {
    if (kurangiGerak) return;
    tombolFoto.classList.remove("jepret");
    void tombolFoto.offsetWidth;
    tombolFoto.classList.add("jepret");
  }

  tombolFoto.addEventListener("click", function (e) {
    const kotak = tombolFoto.getBoundingClientRect();
    hujanEmoji(
      e.clientX || kotak.left + kotak.width / 2,
      e.clientY || kotak.top + kotak.height / 3
    );
    jepret();
    setTimeout(jepret, 220);
  });

  tombolFoto.addEventListener("pointerenter", function (e) {
    if (e.pointerType !== "mouse") return;
    jepret();
  });

  tombolFoto.addEventListener("focus", function () {
    if (tombolFoto.matches(":focus-visible")) jepret();
  });
}
