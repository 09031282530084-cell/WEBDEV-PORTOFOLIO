import { proyek } from "../data/data-proyek.js";
import { buatEl, isiDaftarTeks } from "./dom.js";

/**
 * Membuka jendela <dialog> semantik berisi rincian lengkap proyek.
 * @param {object} item - Objek data proyek.
 * @param {HTMLDialogElement} dialog - Elemen dialog target.
 */
function bukaDetailProyek(item, dialog) {
  document.getElementById("judulDialogProyek").textContent = item.nama;
  document.getElementById("tahunDialogProyek").textContent = "Tahun " + item.tahun;
  document.getElementById("deskripsiDialogProyek").textContent = item.deskripsiLengkap || item.ringkasan;

  const img = document.getElementById("gambarDialogProyek");
  if (item.gambar) {
    img.src = item.gambar;
    img.alt = "Tampilan " + item.nama;
    img.hidden = false;
  } else {
    img.removeAttribute("src");
    img.alt = "";
    img.hidden = true;
  }

  isiDaftarTeks(document.getElementById("fiturDialogProyek"), item.fitur || []);
  isiDaftarTeks(document.getElementById("teknologiDialogProyek"), item.teknologi || []);

  const wadahTautan = document.getElementById("tautanDialogProyek");
  wadahTautan.innerHTML = "";

  if (item.demo) {
    const btnDemo = buatEl("a", "tombol kecil", "Live Demo");
    btnDemo.href = item.demo;
    btnDemo.target = "_blank";
    btnDemo.rel = "noopener noreferrer";
    wadahTautan.appendChild(btnDemo);
  }

  if (item.source) {
    const btnSource = buatEl("a", "tombol kecil sekunder", "Source Code");
    btnSource.href = item.source;
    btnSource.target = "_blank";
    btnSource.rel = "noopener noreferrer";
    wadahTautan.appendChild(btnSource);
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

/**
 * Membuat elemen .kartu untuk setiap proyek dari data-proyek.js.
 * @param {object} item - Objek data proyek.
 * @param {HTMLDialogElement | null} dialog - Elemen dialog detail proyek.
 * @returns {HTMLElement}
 */
function buatKartuProyek(item, dialog) {
  const kartu = buatEl("article", "kartu");

  if (item.gambar) {
    const img = buatEl("img", "gambar-kartu");
    img.src = item.gambar;
    img.alt = "Tampilan " + item.nama;
    img.loading = "lazy";
    kartu.appendChild(img);
  }

  const judul = buatEl("h3", "", item.nama);
  const tahun = buatEl("p", "tahun-kartu", item.tahun);
  const deskripsi = buatEl("p", "deskripsi-kartu", item.ringkasan);

  const daftarTeknologi = buatEl("ul", "daftar-label");
  item.teknologi.forEach(function (tech) {
    daftarTeknologi.appendChild(buatEl("li", "", tech));
  });

  const tautan = buatEl("div", "tautan-kartu");

  if (dialog) {
    const btnDetail = buatEl("button", "tombol kecil", "Detail");
    btnDetail.type = "button";
    btnDetail.addEventListener("click", function () {
      bukaDetailProyek(item, dialog);
    });
    tautan.appendChild(btnDetail);
  }

  if (item.demo) {
    const btnDemo = buatEl("a", "tombol kecil sekunder", "Live Demo");
    btnDemo.href = item.demo;
    btnDemo.target = "_blank";
    btnDemo.rel = "noopener noreferrer";
    tautan.appendChild(btnDemo);
  }

  if (item.source) {
    const btnSource = buatEl("a", "tombol kecil sekunder", "Source Code");
    btnSource.href = item.source;
    btnSource.target = "_blank";
    btnSource.rel = "noopener noreferrer";
    tautan.appendChild(btnSource);
  }

  kartu.append(judul, tahun, deskripsi, daftarTeknologi, tautan);
  return kartu;
}

/**
 * Menginisialisasi daftar proyek dan pengendali penutup <dialog>.
 */
export function initProyek() {
  const wadah = document.getElementById("daftarProyek");
  const dialog = document.getElementById("dialogProyek");
  const tutupBtn = document.getElementById("tutupDialogBtn");
  if (!wadah) return;

  if (dialog && tutupBtn) {
    tutupBtn.addEventListener("click", function () {
      dialog.close();
    });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  const fragmen = document.createDocumentFragment();
  proyek.forEach(function (item) {
    fragmen.appendChild(buatKartuProyek(item, dialog));
  });

  wadah.innerHTML = "";
  wadah.appendChild(fragmen);
}
