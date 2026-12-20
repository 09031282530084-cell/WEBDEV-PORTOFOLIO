import { keahlian, sekolah, prestasi } from "../data/data-profil.js";
import { isiDaftarTeks } from "./dom.js";

/**
 * Merender daftar keahlian, riwayat sekolah, dan prestasi dari data-profil.js.
 */
export function initProfil() {
  isiDaftarTeks(document.getElementById("daftarKeahlian"), keahlian);
  isiDaftarTeks(document.getElementById("daftarSekolah"), sekolah);
  isiDaftarTeks(document.getElementById("daftarPrestasi"), prestasi);
}
