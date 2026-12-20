// Efek visual dan suara kecil, dipakai oleh foto dan tombol salin email
import { buatEl, kurangiGerak } from "./dom.js";

const EMOJI = ["💖", "✨", "🎀", "🌸", "💗"];

// emoji kecil berhamburan dari satu titik layar
export function hujanEmoji(x, y) {
  if (kurangiGerak()) return;
  for (let i = 0; i < 12; i++) {
    const el = buatEl("span", "emoji-terbang", EMOJI[i % EMOJI.length]);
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
        { transform: `translate(calc(-50% + ${geserX}px), calc(-50% + ${geserY}px)) scale(1.1)`, opacity: 0 }
      ],
      { duration: 900 + Math.random() * 400, easing: "ease-out" }
    );
    gerak.onfinish = () => el.remove();
  }
}

// suara cekrek dibuat dari bunyi acak yang sangat pendek, hanya dipanggil setelah pengguna mengklik
let konteksSuara = null;
export function bunyiCekrek() {
  try {
    konteksSuara = konteksSuara || new (window.AudioContext || window.webkitAudioContext)();
    if (konteksSuara.state === "suspended") konteksSuara.resume();
    [0, 0.14].forEach((jeda) => {
      const panjang = Math.floor(konteksSuara.sampleRate * 0.05);
      const buffer = konteksSuara.createBuffer(1, panjang, konteksSuara.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < panjang; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / panjang);
      const sumber = konteksSuara.createBufferSource();
      const volume = konteksSuara.createGain();
      sumber.buffer = buffer;
      volume.gain.value = 0.25;
      sumber.connect(volume);
      volume.connect(konteksSuara.destination);
      sumber.start(konteksSuara.currentTime + jeda);
    });
  } catch (e) { /* tanpa suara juga tidak apa apa */ }
}
