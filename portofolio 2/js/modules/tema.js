// Pilihan warna website. Pilihan terakhir disimpan di browser.
const KUNCI = "tema";
const DAFTAR_TEMA = ["pink", "lilac", "peach"];

export function initTema() {
  const titik = document.querySelectorAll(".titik");

  function pasang(nama) {
    document.documentElement.dataset.tema = nama;
    titik.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.tema === nama)));
  }

  let awal = "pink";
  try {
    const tersimpan = localStorage.getItem(KUNCI);
    if (DAFTAR_TEMA.includes(tersimpan)) awal = tersimpan;
  } catch (e) { /* penyimpanan ditolak, pakai tema bawaan */ }
  pasang(awal);

  titik.forEach((t) => {
    t.addEventListener("click", () => {
      pasang(t.dataset.tema);
      try { localStorage.setItem(KUNCI, t.dataset.tema); } catch (e) { /* abaikan */ }
    });
  });
}
