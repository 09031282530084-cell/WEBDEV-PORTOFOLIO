// Navigasi atas. Menu HP, penutup menu, dan penanda bagian yang sedang dibaca.

export function initNavigasi() {
  const tombol = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  if (!tombol || !menu) return;

  const layarBesar = window.matchMedia("(min-width: 761px)");

  function atur(buka) {
    menu.classList.toggle("buka", buka);
    tombol.setAttribute("aria-expanded", String(buka));
  }

  tombol.addEventListener("click", () => atur(!menu.classList.contains("buka")));

  // menutup menu saat memilih tautan
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) atur(false);
  });

  // menutup menu dengan tombol Escape, fokus kembali ke tombol menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("buka")) {
      atur(false);
      tombol.focus();
    }
  });

  // menutup menu saat mengetuk bagian lain halaman
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("buka") && !menu.contains(e.target) && !tombol.contains(e.target)) atur(false);
  });

  // menu otomatis tertutup kalau layar berubah menjadi lebar, misalnya HP diputar
  layarBesar.addEventListener("change", () => atur(false));

  tandaiBagianAktif(menu);
}

// memberi aria-current pada tautan menu sesuai bagian yang sedang tampil di layar
function tandaiBagianAktif(menu) {
  if (!("IntersectionObserver" in window)) return;

  const tautan = [...menu.querySelectorAll('a[href^="#"]')];
  const bagian = document.querySelectorAll("main > section[id]");

  function tandai(id) {
    tautan.forEach((a) => {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  const pengamat = new IntersectionObserver(
    (daftar) => {
      daftar.forEach((entri) => {
        if (entri.isIntersecting) tandai(entri.target.id);
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  bagian.forEach((b) => pengamat.observe(b));

  // bagian terakhir (Kontak) pendek, jadi saat halaman mentok di bawah tandai Kontak
  let menunggu = false;
  window.addEventListener("scroll", () => {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(() => {
      menunggu = false;
      const dasar = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (dasar && bagian.length) tandai(bagian[bagian.length - 1].id);
    });
  }, { passive: true });
}
