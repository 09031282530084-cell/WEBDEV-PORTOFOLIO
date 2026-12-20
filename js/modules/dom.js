/**
 * Membuat elemen HTML baru beserta kelas CSS dan teksnya.
 * @param {string} tag - Nama tag HTML.
 * @param {string} [kelas] - Nama kelas CSS.
 * @param {string} [teks] - Teks di dalam elemen.
 * @returns {HTMLElement}
 */
export function buatEl(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks) el.textContent = teks;
  return el;
}

/**
 * Mengisi elemen daftar (<ul>/<ol>) dari array teks menggunakan DocumentFragment.
 * @param {HTMLElement | null} wadah - Elemen induk daftar.
 * @param {string[]} daftarTeks - Daftar string yang akan dirender sebagai <li>.
 */
export function isiDaftarTeks(wadah, daftarTeks) {
  if (!wadah) return;
  const fragmen = document.createDocumentFragment();
  daftarTeks.forEach(function (teks) {
    fragmen.appendChild(buatEl("li", "", teks));
  });
  wadah.innerHTML = "";
  wadah.appendChild(fragmen);
}
