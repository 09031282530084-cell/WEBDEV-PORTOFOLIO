import { hujanEmoji } from "./efek.js";

function salinTeks(teks) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(teks);
  }

  return new Promise(function (berhasil, gagal) {
    const area = document.createElement("textarea");
    area.value = teks;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, teks.length);

    const ok = document.execCommand("copy");
    area.remove();

    if (ok) berhasil();
    else gagal(new Error("Penyalinan ditolak browser"));
  });
}

function pilihTeks(el) {
  const rentang = document.createRange();
  rentang.selectNodeContents(el);
  const seleksi = window.getSelection();
  seleksi.removeAllRanges();
  seleksi.addRange(rentang);
}

/**
 * Menginisialisasi tombol salin email beserta feedback visual dan pembaca layar.
 */
export function initKontak() {
  const salinBtn = document.getElementById("salinBtn");
  const emailEl = document.getElementById("emailTeks");
  const statusEl = document.getElementById("salinStatus");
  if (!salinBtn || !emailEl) return;

  let pengaturSalin = null;

  function kembalikanTombolSalin() {
    clearTimeout(pengaturSalin);
    pengaturSalin = setTimeout(function () {
      salinBtn.textContent = "Salin email";
      if (statusEl) statusEl.textContent = "";
    }, 2200);
  }

  salinBtn.addEventListener("click", function () {
    const email = emailEl.textContent.trim();

    salinTeks(email).then(function () {
      salinBtn.textContent = "Tersalin yaaa ><";
      if (statusEl) statusEl.textContent = "Email berhasil disalin.";
      const kotak = salinBtn.getBoundingClientRect();
      hujanEmoji(kotak.left + kotak.width / 2, kotak.top);
      kembalikanTombolSalin();
    }).catch(function () {
      pilihTeks(emailEl);
      salinBtn.textContent = "Salin manual yaa";
      if (statusEl) statusEl.textContent = "Teks email dipilih, silakan salin manual.";
      kembalikanTombolSalin();
    });
  });
}
