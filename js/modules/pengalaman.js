import { pengalaman } from "../data/data-pengalaman.js";
import { buatEl } from "./dom.js";

/**
 * Membuat elemen .kartu untuk setiap item pengalaman.
 * @param {object} item - Objek data pengalaman.
 * @returns {HTMLElement}
 */
function buatKartuPengalaman(item) {
  const kartu = buatEl("article", "kartu");
  const daftar = buatEl("ul", "daftar-poin");

  item.poin.forEach(function (teks) {
    daftar.appendChild(buatEl("li", "", teks));
  });

  kartu.append(
    buatEl("h3", "", item.nama),
    buatEl("p", "peran-kartu", item.peran),
    buatEl("p", "tahun-kartu", item.tahun),
    daftar
  );

  return kartu;
}

/**
 * Menginisialisasi tampilan kartu pengalaman beserta filter kategori.
 */
export function initPengalaman() {
  const wadah = document.getElementById("daftarPengalaman");
  const tombolFilter = document.querySelectorAll(".tombol-filter");
  const infoFilter = document.getElementById("infoFilter");
  if (!wadah) return;

  function tampilkan(kategori) {
    const hasil = pengalaman.filter(function (p) {
      return kategori === "semua" || p.kategori === kategori;
    });

    const fragmen = document.createDocumentFragment();
    hasil.forEach(function (p) {
      fragmen.appendChild(buatKartuPengalaman(p));
    });

    wadah.innerHTML = "";
    wadah.appendChild(fragmen);

    if (infoFilter) {
      infoFilter.textContent = "Menampilkan " + hasil.length + " pengalaman pada kategori " + kategori + ".";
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
