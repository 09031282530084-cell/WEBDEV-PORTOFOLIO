// Fungsi kecil yang dipakai banyak modul

// membuat elemen dengan kelas dan teks, supaya kode lain tidak berulang
export function buatEl(tag, kelas = "", teks = "") {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks) el.textContent = teks;
  return el;
}

// true kalau pengguna meminta gerakan dikurangi di pengaturan perangkatnya
export function kurangiGerak() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// memutar ulang animasi CSS yang dipicu oleh sebuah kelas
export function ulangiAnimasi(el, kelas) {
  el.classList.remove(kelas);
  void el.offsetWidth; // memaksa browser menghitung ulang agar animasi mulai dari awal
  el.classList.add(kelas);
}
