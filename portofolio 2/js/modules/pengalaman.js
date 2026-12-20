// Bagian Pengalaman: membuat kartu dari data dan memfilternya berdasarkan kategori
import { dataPengalaman } from "../data/data-pengalaman.js";
import { buatEl } from "./dom.js";

const NAMA_KATEGORI = { semua: "semua kategori", kampus: "kampus", usaha: "usaha", sekolah: "sekolah" };

function buatKartu(item) {
  const kartu = buatEl("article", "kartu");
  const daftar = buatEl("ul");
  item.poin.forEach((teks) => daftar.appendChild(buatEl("li", "", teks)));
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
  const info = document.getElementById("infoFilter");
  if (!wadah) return;

  function tampilkan(kategori, umumkan) {
    const hasil = dataPengalaman.filter((p) => kategori === "semua" || p.kategori === kategori);
    wadah.replaceChildren(...hasil.map(buatKartu));
    // pengumuman untuk pembaca layar, hanya setelah pengguna memilih filter
    if (umumkan && info) info.textContent = `Menampilkan ${hasil.length} pengalaman, kategori ${NAMA_KATEGORI[kategori]}.`;
  }

  tombolFilter.forEach((tombol) => {
    tombol.addEventListener("click", () => {
      tombolFilter.forEach((t) => t.setAttribute("aria-pressed", String(t === tombol)));
      tampilkan(tombol.dataset.filter, true);
    });
  });

  tampilkan("semua", false);
}
