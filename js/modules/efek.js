import { buatEl } from "./dom.js";

const emojiHujan = ["💖", "✨", "🎀", "🌸", "💗"];

export function hujanEmoji(x, y) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < 12; i++) {
    const el = buatEl("span", "emoji-terbang", emojiHujan[i % emojiHujan.length]);
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);

    const sudut = (Math.PI * 2 * i) / 12 + Math.random() * 0.5;
    const jarak = 60 + Math.random() * 80;
    const geserX = Math.cos(sudut) * jarak;
    const geserY = Math.sin(sudut) * jarak - 40;

    const gerak = el.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
        {
          transform: "translate(calc(-50% + " + geserX + "px), calc(-50% + " + geserY + "px)) scale(1.1)",
          opacity: 0
        }
      ],
      { duration: 900 + Math.random() * 400, easing: "ease-out" }
    );

    gerak.onfinish = function () {
      el.remove();
    };
  }
}
