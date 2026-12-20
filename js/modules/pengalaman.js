import { pengalaman } from "../data/data-pengalaman.js";
import { buatEl } from "./dom.js";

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

export function initPengalaman() {
  const wadah = document.getElementById("daftarPengalaman");
  const tombolFilter = document.querySelectorAll(".filter");
  const infoFilter = document.getElementById("infoFilter");
  if (!wadah) return;

  function tampilkan(kategori) {
    wadah.innerHTML = "";
    const hasil = pengalaman.filter(function (p) {
      return kategori === "semua" || p.kategori === kategori;
    });

    hasil.forEach(function (p) {
      wadah.appendChild(buatKartu(p));
    });

    if (infoFilter) {
      infoFilter.textContent = "Menampilkan " + hasil.length + " pengalaman (" + kategori + ").";
    }
  }

  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      tombolFilter.forEach(function (t) {
        t.classList.remove("aktif");
        t.setAttribute("aria-pressed", "false");
      });

      tombol.classList.add("aktif");
      tombol.setAttribute("aria-pressed", "true");
      tampilkan(tombol.dataset.filter);
    });
  });

  tampilkan("semua");
}
