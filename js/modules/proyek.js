// Bagian Proyek: membuat kartu proyek dari data
import { dataProyek } from "../data/data-proyek.js";
import { buatEl } from "./dom.js";

function buatTautan(teks, href, namaProyek) {
  const a = buatEl("a", "tombol kecil", teks);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", `${teks} ${namaProyek}, dibuka di tab baru`);
  return a;
}

function buatKartu(proyek) {
  const kartu = buatEl("article", "kartu");

  if (proyek.gambar) {
    const gambar = buatEl("img", "gambar-proyek");
    gambar.src = proyek.gambar;
    gambar.alt = `Tampilan website ${proyek.nama}`;
    gambar.loading = "lazy";
    kartu.appendChild(gambar);
  }

  kartu.appendChild(buatEl("h3", "", proyek.nama));
  if (proyek.jenis) kartu.appendChild(buatEl("p", "peran", proyek.jenis));
  if (proyek.tahun) kartu.appendChild(buatEl("p", "tahun", proyek.tahun));
  if (proyek.deskripsi) kartu.appendChild(buatEl("p", "deskripsi", proyek.deskripsi));

  if (proyek.teknologi && proyek.teknologi.length) {
    const daftar = buatEl("ul", "chip-list");
    proyek.teknologi.forEach((t) => daftar.appendChild(buatEl("li", "", t)));
    daftar.setAttribute("aria-label", `Teknologi ${proyek.nama}`);
    kartu.appendChild(daftar);
  }

  const tautan = proyek.tautan || {};
  if (tautan.demo || tautan.kode) {
    const baris = buatEl("div", "tautan");
    if (tautan.demo) baris.appendChild(buatTautan("Lihat website", tautan.demo, proyek.nama));
    if (tautan.kode) baris.appendChild(buatTautan("Lihat kode", tautan.kode, proyek.nama));
    kartu.appendChild(baris);
  } else {
    kartu.appendChild(buatEl("p", "tautan-kosong", "Tautan segera hadir."));
  }

  return kartu;
}

export function initProyek() {
  const wadah = document.getElementById("daftarProyek");
  if (!wadah) return;
  wadah.replaceChildren(...dataProyek.map(buatKartu));
}
