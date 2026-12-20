/**
 * Mengatur menu navigasi ponsel, efek muncul saat scroll, penanda lokasi aktif,
 * dan tombol kembali ke atas dengan indikator progres baca.
 */
export function initNavigasi() {
  const tombolMenu = document.getElementById("tombolMenu");
  const navigasi = document.getElementById("navigasiUtama");
  const tombolAtas = document.getElementById("tombolAtas");

  if (tombolMenu && navigasi) {
    function aturMenu(buka) {
      navigasi.classList.toggle("buka", buka);
      tombolMenu.setAttribute("aria-expanded", String(buka));
    }

    tombolMenu.addEventListener("click", function () {
      aturMenu(!navigasi.classList.contains("buka"));
    });

    navigasi.addEventListener("click", function (e) {
      if (e.target.closest("a")) aturMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navigasi.classList.contains("buka")) {
        aturMenu(false);
        tombolMenu.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (navigasi.classList.contains("buka") && !navigasi.contains(e.target) && !tombolMenu.contains(e.target)) {
        aturMenu(false);
      }
    });

    window.matchMedia("(min-width: 769px)").addEventListener("change", function () {
      aturMenu(false);
    });
  }

  if (tombolAtas) {
    tombolAtas.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
    });
  }

  // Efek muncul saat scroll untuk setiap section
  const bagianUngkap = document.querySelectorAll(".ungkap");
  if ("IntersectionObserver" in window && bagianUngkap.length) {
    const pengamatUngkap = new IntersectionObserver(function (daftar, obs) {
      daftar.forEach(function (entri) {
        if (entri.isIntersecting) {
          entri.target.classList.add("tampil");
          obs.unobserve(entri.target);
        }
      });
    }, { threshold: 0.1 });

    bagianUngkap.forEach(function (el) { pengamatUngkap.observe(el); });
  } else {
    bagianUngkap.forEach(function (el) { el.classList.add("tampil"); });
  }

  // Scrollspy navigasi aktif
  const semuaBagian = document.querySelectorAll("main > section[id]");
  const tautanNav = navigasi ? Array.from(navigasi.querySelectorAll('a[href^="#"]')) : [];

  function tandaiMenuAktif(id) {
    tautanNav.forEach(function (a) {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && tautanNav.length) {
    const pengamatNav = new IntersectionObserver(function (daftar) {
      daftar.forEach(function (entri) {
        if (entri.isIntersecting) tandaiMenuAktif(entri.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    semuaBagian.forEach(function (b) { pengamatNav.observe(b); });
  }

  // Pembaruan progres scroll dan visibilitas tombol kembali ke atas
  function perbaruiProgres() {
    const tinggiScroll = document.documentElement.scrollHeight - window.innerHeight;
    const persen = tinggiScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / tinggiScroll) * 100)) : 0;
    document.documentElement.style.setProperty("--progres-baca", persen.toFixed(1) + "%");

    if (tombolAtas) {
      tombolAtas.hidden = window.scrollY < 300;
    }

    if (tinggiScroll > 0 && window.scrollY >= tinggiScroll - 4 && semuaBagian.length) {
      tandaiMenuAktif(semuaBagian[semuaBagian.length - 1].id);
    }
  }

  window.addEventListener("scroll", perbaruiProgres, { passive: true });
  perbaruiProgres();
}
