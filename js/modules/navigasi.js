/**
 * Mengatur menu responsif layar kecil, scrollspy navigasi aktif, dan tombol kembali ke atas.
 */
export function initNavigasi() {
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  const keAtasBtn = document.getElementById("keAtasBtn");

  if (menuBtn && menu) {
    function aturMenu(buka) {
      menu.classList.toggle("buka", buka);
      menuBtn.setAttribute("aria-expanded", String(buka));
    }

    menuBtn.addEventListener("click", function () {
      aturMenu(!menu.classList.contains("buka"));
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) aturMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("buka")) {
        aturMenu(false);
        menuBtn.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (menu.classList.contains("buka") && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
        aturMenu(false);
      }
    });

    window.matchMedia("(min-width: 761px)").addEventListener("change", function () {
      aturMenu(false);
    });
  }

  if (keAtasBtn) {
    keAtasBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
    });
  }

  const bagian = document.querySelectorAll("main > section[id]");
  const tautan = menu ? Array.from(menu.querySelectorAll('a[href^="#"]')) : [];

  function tandai(id) {
    tautan.forEach(function (a) {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && tautan.length) {
    const pengamat = new IntersectionObserver(function (daftar) {
      daftar.forEach(function (entri) {
        if (entri.isIntersecting) tandai(entri.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    bagian.forEach(function (b) { pengamat.observe(b); });
  }

  window.addEventListener("scroll", function () {
    if (keAtasBtn) {
      keAtasBtn.hidden = window.scrollY < 320;
    }

    const dasar = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (dasar && bagian.length) tandai(bagian[bagian.length - 1].id);
  }, { passive: true });
}
