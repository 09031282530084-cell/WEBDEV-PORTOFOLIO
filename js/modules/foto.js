// Foto di hero. Hover atau fokus keyboard memicu satu kilat kamera.
// Klik memicu dua kilat, suara cekrek, dan emoji berhamburan. Foto tidak bergoyang.
import { ulangiAnimasi, kurangiGerak } from "./dom.js";
import { hujanEmoji, bunyiCekrek } from "./efek.js";

export function initFoto() {
  const tombol = document.getElementById("fotoBtn");
  if (!tombol) return;

  function jepret() {
    if (kurangiGerak()) return;
    ulangiAnimasi(tombol, "jepret");
  }

  tombol.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") jepret();
  });

  tombol.addEventListener("focus", () => {
    if (tombol.matches(":focus-visible")) jepret();
  });

  tombol.addEventListener("click", (e) => {
    const kotak = tombol.getBoundingClientRect();
    // klik lewat keyboard tidak punya koordinat kursor, jadi dipakai tengah foto
    const x = e.clientX || kotak.left + kotak.width / 2;
    const y = e.clientY || kotak.top + kotak.height / 3;
    hujanEmoji(x, y);
    bunyiCekrek();
    jepret();
    setTimeout(jepret, 220); // cekrek yang kedua
  });
}
