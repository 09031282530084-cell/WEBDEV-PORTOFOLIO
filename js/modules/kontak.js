// Tombol salin email, dengan cadangan untuk browser atau kondisi yang tidak mengizinkan Clipboard API
import { hujanEmoji } from "./efek.js";

// menyalin teks, mencoba cara modern dulu lalu cara lama
async function salinTeks(teks) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(teks);
    return;
  }
  const area = document.createElement("textarea");
  area.value = teks;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, teks.length);
  const berhasil = document.execCommand("copy");
  area.remove();
  if (!berhasil) throw new Error("Penyalinan ditolak browser");
}

// memblok teks email supaya mudah disalin manual
function pilihTeks(el) {
  const rentang = document.createRange();
  rentang.selectNodeContents(el);
  const seleksi = window.getSelection();
  seleksi.removeAllRanges();
  seleksi.addRange(rentang);
}

export function initKontak() {
  const tombol = document.getElementById("salinBtn");
  const emailEl = document.getElementById("emailTeks");
  const status = document.getElementById("salinStatus");
  if (!tombol || !emailEl) return;

  const teksAwal = tombol.textContent;
  let pengatur = null;

  function kembalikan() {
    clearTimeout(pengatur); // klik berulang tidak menumpuk pengatur waktu
    pengatur = setTimeout(() => { tombol.textContent = teksAwal; }, 2200);
  }

  tombol.addEventListener("click", async () => {
    try {
      await salinTeks(emailEl.textContent.trim());
      tombol.textContent = "Tersalin yaaa ><";
      if (status) status.textContent = "Email berhasil disalin.";
      const kotak = tombol.getBoundingClientRect();
      hujanEmoji(kotak.left + kotak.width / 2, kotak.top);
    } catch (e) {
      pilihTeks(emailEl);
      tombol.textContent = "Salin manual yaa";
      if (status) status.textContent = "Email gagal disalin otomatis. Teks email sudah dipilih, salin secara manual.";
    }
    kembalikan();
  });
}
