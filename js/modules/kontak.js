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
 * Menginisialisasi tombol salin email dan validasi formulir kontak berbasis mailto.
 */
export function initKontak() {
  const tombolSalin = document.getElementById("tombolSalin");
  const teksEmail = document.getElementById("teksEmail");
  const statusSalin = document.getElementById("statusSalin");

  if (tombolSalin && teksEmail) {
    let pengaturSalin = null;

    function kembalikanTombol() {
      clearTimeout(pengaturSalin);
      pengaturSalin = setTimeout(function () {
        tombolSalin.textContent = "Salin Email";
        if (statusSalin) statusSalin.textContent = "";
      }, 2200);
    }

    tombolSalin.addEventListener("click", function () {
      const email = teksEmail.textContent.trim();

      salinTeks(email).then(function () {
        tombolSalin.textContent = "Email Tersalin";
        if (statusSalin) statusSalin.textContent = "Alamat email berhasil disalin.";
        const kotak = tombolSalin.getBoundingClientRect();
        hujanEmoji(kotak.left + kotak.width / 2, kotak.top);
        kembalikanTombol();
      }).catch(function () {
        pilihTeks(teksEmail);
        tombolSalin.textContent = "Salin Manual";
        if (statusSalin) statusSalin.textContent = "Teks email dipilih, silakan salin secara manual.";
        kembalikanTombol();
      });
    });
  }

  // Validasi formulir kontak dan pengiriman melalui tautan mailto
  const formulir = document.getElementById("formulirKontak");
  if (!formulir) return;

  const inputNama = document.getElementById("inputNama");
  const inputEmail = document.getElementById("inputEmail");
  const inputPesan = document.getElementById("inputPesan");
  const galatNama = document.getElementById("galatNama");
  const galatEmail = document.getElementById("galatEmail");
  const galatPesan = document.getElementById("galatPesan");
  const statusForm = document.getElementById("statusForm");

  function aturGalat(input, elemenGalat, pesan) {
    elemenGalat.textContent = pesan;
    input.setAttribute("aria-invalid", pesan ? "true" : "false");
  }

  function validasiFormulir() {
    let valid = true;
    const nama = inputNama.value.trim();
    const email = inputEmail.value.trim();
    const pesan = inputPesan.value.trim();
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nama.length < 2) {
      aturGalat(inputNama, galatNama, "Nama minimal terdiri dari 2 karakter.");
      valid = false;
    } else {
      aturGalat(inputNama, galatNama, "");
    }

    if (!polaEmail.test(email)) {
      aturGalat(inputEmail, galatEmail, "Masukkan format alamat email yang valid.");
      valid = false;
    } else {
      aturGalat(inputEmail, galatEmail, "");
    }

    if (pesan.length < 10) {
      aturGalat(inputPesan, galatPesan, "Pesan minimal terdiri dari 10 karakter.");
      valid = false;
    } else {
      aturGalat(inputPesan, galatPesan, "");
    }

    return valid;
  }

  [inputNama, inputEmail, inputPesan].forEach(function (bidang) {
    bidang.addEventListener("input", function () {
      if (bidang.getAttribute("aria-invalid") === "true") validasiFormulir();
    });
  });

  formulir.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validasiFormulir()) {
      statusForm.textContent = "Periksa kembali isian yang ditandai merah.";
      return;
    }

    const tujuan = teksEmail ? teksEmail.textContent.trim() : "peningpalak32@gmail.com";
    const subjek = encodeURIComponent("Pesan Portofolio dari " + inputNama.value.trim());
    const isi = encodeURIComponent(
      "Nama: " + inputNama.value.trim() + "\n" +
      "Email: " + inputEmail.value.trim() + "\n\n" +
      "Pesan:\n" + inputPesan.value.trim()
    );

    statusForm.textContent = "Membuka aplikasi email Anda untuk mengirim pesan...";
    window.location.href = "mailto:" + tujuan + "?subject=" + subjek + "&body=" + isi;
  });
}
