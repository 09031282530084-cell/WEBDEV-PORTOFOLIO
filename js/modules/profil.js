import { keahlian, sekolah, pembelajaranWeb, prestasi } from "../data/data-profil.js";
import { buatEl, isiDaftarTeks } from "./dom.js";

/**
 * Merender daftar keahlian, riwayat pendidikan, catatan pekerjaan web, dan prestasi.
 */
export function initProfil() {
  isiDaftarTeks(document.getElementById("daftarKeahlian"), keahlian);
  isiDaftarTeks(document.getElementById("daftarSekolah"), sekolah);
  isiDaftarTeks(document.getElementById("daftarPrestasi"), prestasi);

  const wadahPembelajaran = document.getElementById("daftarPembelajaran");
  if (!wadahPembelajaran) return;

  const fragmen = document.createDocumentFragment();
  pembelajaranWeb.forEach(function (item) {
    const kartu = buatEl("article", "kartu");
    kartu.append(
      buatEl("h3", "", item.judul),
      buatEl("p", "deskripsi-kartu", item.ringkasan)
    );
    fragmen.appendChild(kartu);
  });

  wadahPembelajaran.innerHTML = "";
  wadahPembelajaran.appendChild(fragmen);
}
