import { proyek } from "../data/data-proyek.js";
import { buatEl } from "./dom.js";

function buatKartuProyek(item) {
  const kartu = buatEl("article", "kartu");

  if (item.gambar) {
    const img = buatEl("img", "gambar-proyek");
    img.src = item.gambar;
    img.alt = "Tampilan " + item.nama;
    img.loading = "lazy";
    kartu.appendChild(img);
  }

  const judul = buatEl("h3", "", item.nama);
  const tahun = buatEl("p", "tahun", item.tahun);
  const deskripsi = buatEl("p", "deskripsi", item.deskripsi);

  const daftarTeknologi = buatEl("ul", "chip-list");
  item.teknologi.forEach(function (tech) {
    daftarTeknologi.appendChild(buatEl("li", "", tech));
  });

  const tautan = buatEl("div", "tautan");

  if (item.demo) {
    const btnDemo = buatEl("a", "tombol kecil", "Live Demo 🚀");
    btnDemo.href = item.demo;
    btnDemo.target = "_blank";
    btnDemo.rel = "noopener noreferrer";
    tautan.appendChild(btnDemo);
  }

  if (item.source) {
    const btnSource = buatEl("a", "tombol kosong kecil", "Source Code 💻");
    btnSource.href = item.source;
    btnSource.target = "_blank";
    btnSource.rel = "noopener noreferrer";
    tautan.appendChild(btnSource);
  }

  if (!item.demo && !item.source) {
    tautan.appendChild(buatEl("p", "tautan-kosong", "Tautan belum tersedia"));
  }

  kartu.append(judul, tahun, deskripsi, daftarTeknologi, tautan);
  return kartu;
}

export function initProyek() {
  const wadah = document.getElementById("daftarProyek");
  if (!wadah) return;

  wadah.innerHTML = "";
  proyek.forEach(function (item) {
    wadah.appendChild(buatKartuProyek(item));
  });
}
