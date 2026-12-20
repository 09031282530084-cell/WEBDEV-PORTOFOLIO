import { pengalaman } from "../data/data-pengalaman.js";
import { buatEl } from "./dom.js";

/**
 * Membuat elemen kartu pengalaman organisasi/usaha/sekolah.
 * @param {object} item - Objek data pengalaman.
 * @returns {HTMLElement}
 */
function buatKartu(item) {
  const kartu = buatEl("article", "kartu");
  const daftar = buatEl("ul");

  item.poin.forEach(function (teks) {
    daftar.appendChild(buatEl("li", "", teks));
  });

  kartu.append(
    buatEl("h3", "", item.nama),
    buatEl("p", "peran", item.peran),
    buatEl("p", "tahun", item.tahun),
    daftar
  );

  return kartu;
}

/**
 * Menginisialisasi daftar pengalaman beserta tombol filter kategori.
 */
export function initPengalaman() {
  const wadah = document.getElementById("daftarPengalaman");
  const tombolFilter = document.querySelectorAll(".filter");
  const infoFilter = document.getElementById("infoFilter");
  if (!wadah) return;

  function tampilkan(kategori) {
    const hasil = pengalaman.filter(function (p) {
      return kategori === "semua" || p.kategori === kategori;
    });

    const fragmen = document.createDocumentFragment();
    hasil.forEach(function (p) {
      fragmen.appendChild(buatKartu(p));
    });

    wadah.innerHTML = "";
    wadah.appendChild(fragmen);

    if (infoFilter) {
      infoFilter.textContent = "Menampilkan " + hasil.length + " pengalaman (" + kategori + ").";
    }
  }

  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      tombolFilter.forEach(function (t) {
        t.setAttribute("aria-pressed", "false");
      });

      tombol.setAttribute("aria-pressed", "true");
      tampilkan(tombol.dataset.filter);
    });
  });

  tampilkan("semua");
}
