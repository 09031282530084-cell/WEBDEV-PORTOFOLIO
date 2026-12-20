import { buatEl } from "./dom.js";

const emojiHujan = ["✨", "🌸", "⭐", "🌼"];

/**
 * Menampilkan animasi emoji menyebar dari titik koordinat (x, y).
 * @param {number} x - Posisi horizontal layar.
 * @param {number} y - Posisi vertikal layar.
 */
export function hujanEmoji(x, y) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < 8; i++) {
    const el = buatEl("span", "emoji-terbang", emojiHujan[i % emojiHujan.length]);
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);

    const sudut = (Math.PI * 2 * i) / 8;
    const jarak = 60 + Math.random() * 40;
    const geserX = Math.cos(sudut) * jarak;
    const geserY = Math.sin(sudut) * jarak - 30;

    const gerak = el.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.5)", opacity: 1 },
        {
          transform: "translate(calc(-50% + " + geserX + "px), calc(-50% + " + geserY + "px)) scale(1)",
          opacity: 0
        }
      ],
      { duration: 850, easing: "ease-out" }
    );

    gerak.onfinish = function () {
      el.remove();
    };
  }
}
