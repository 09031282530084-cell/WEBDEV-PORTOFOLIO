export function initNavigasi() {
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  if (!menuBtn || !menu) return;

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

  if (!("IntersectionObserver" in window)) return;

  const tautan = Array.from(menu.querySelectorAll('a[href^="#"]'));
  const bagian = document.querySelectorAll("main > section[id]");

  function tandai(id) {
    tautan.forEach(function (a) {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (entri) {
      if (entri.isIntersecting) tandai(entri.target.id);
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  bagian.forEach(function (b) { pengamat.observe(b); });

  window.addEventListener("scroll", function () {
    const dasar = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (dasar && bagian.length) tandai(bagian[bagian.length - 1].id);
  }, { passive: true });
}
