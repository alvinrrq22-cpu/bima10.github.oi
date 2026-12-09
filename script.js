/* ==========================================================
   script.js — Portofolio Bima Pratama
   Semua fitur ditambahkan lewat JS tanpa mengubah isi HTML/CSS.
   ========================================================== */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- Style tambahan (disuntik lewat JS) ---------- */
  var css = [
    ".js-reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease}",
    ".js-reveal.is-visible{opacity:1;transform:none}",
    ".navbar.is-scrolled{box-shadow:0 10px 34px #1e120e40!important}",
    "#backToTop{position:fixed;right:22px;bottom:22px;width:46px;height:46px;border:0;border-radius:50%;",
    "background:linear-gradient(135deg,#bd805b,#8b563d);color:#fff;font-size:1.2rem;line-height:1;",
    "box-shadow:0 10px 26px #39251e55;cursor:pointer;z-index:1030;opacity:0;visibility:hidden;",
    "transform:translateY(12px);transition:.3s}",
    "#backToTop.show{opacity:1;visibility:visible;transform:none}",
    "#backToTop:hover{background:#39251e}",
    "#formAlert{border-radius:12px;font-size:.92rem;padding:.75rem 1rem;margin-bottom:1rem}",
    ".form-control.is-invalid{border-color:#c0392b}",
    ".invalid-msg{color:#c0392b;font-size:.8rem;margin-top:.3rem}",
    "@media(prefers-reduced-motion:reduce){.js-reveal{opacity:1;transform:none;transition:none}}",
  ].join("");
  var styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  /* ---------- 1. Navbar: bayangan saat scroll ---------- */
  var navbar = document.querySelector(".navbar");
  function onScrollNavbar() {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 20);
  }

  /* ---------- 2. Navbar: tutup menu mobile setelah klik link ---------- */
  var navCollapse = document.getElementById("navbarNav");
  document.querySelectorAll("#navbarNav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (
        navCollapse &&
        navCollapse.classList.contains("show") &&
        window.bootstrap
      ) {
        window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  /* ---------- 3. Scroll-spy: tandai link navbar yang aktif ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll("#navbarNav .nav-link")
  );
  var sections = ["home", "about", "projects", "contact"]
    .map(function (id) {
      return document.querySelector("section#" + id);
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (a) {
      var match = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", match);
      if (match) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function onScrollSpy() {
    var offset = window.scrollY + 140;
    var current = sections.length ? sections[0].id : "home";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= offset) current = sec.id;
    });
    // di dasar halaman → aktifkan section terakhir
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }

  /* ---------- 4. Animasi muncul saat di-scroll ---------- */
  var revealTargets = document.querySelectorAll(
    "#about .col-md-4, #projects .card, #contact form, section > .container > .row.text-center"
  );
  if ("IntersectionObserver" in window && !prefersReduced) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach(function (el, i) {
      el.classList.add("js-reveal");
      el.style.transitionDelay = (i % 3) * 90 + "ms";
      io.observe(el);
    });
  }

  /* ---------- 5. Tombol kembali ke atas ---------- */
  var topBtn = document.createElement("button");
  topBtn.id = "backToTop";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Kembali ke atas");
  topBtn.innerHTML = "&uarr;";
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });
  function onScrollTop() {
    topBtn.classList.toggle("show", window.scrollY > 500);
  }

  /* ---------- 6. Efek parallax ringan pada foto profil ---------- */
  var photo = document.querySelector(".profile-photo-wrap");
  var visual = document.querySelector(".hero-visual");
  if (photo && visual && !prefersReduced && window.innerWidth > 767) {
    visual.addEventListener("mousemove", function (e) {
      var r = visual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      photo.style.transform =
        "rotate(3deg) translate(" + x * 14 + "px," + y * 14 + "px)";
    });
    visual.addEventListener("mouseleave", function () {
      photo.style.transform = "";
    });
  }

  /* ---------- 7. Validasi & pengiriman form kontak ---------- */
  var form = document.querySelector("#contact form");
  if (form) {
    form.setAttribute("novalidate", "novalidate");
    var fields = {
      name: document.getElementById("name"),
      email: document.getElementById("email"),
      pesan: document.getElementById("pesan"),
    };

    var alertBox = document.createElement("div");
    alertBox.id = "formAlert";
    alertBox.setAttribute("role", "alert");
    alertBox.style.display = "none";
    form.insertBefore(alertBox, form.firstChild);

    function showError(input, msg) {
      input.classList.add("is-invalid");
      var next = input.nextElementSibling;
      if (!next || !next.classList.contains("invalid-msg")) {
        next = document.createElement("div");
        next.className = "invalid-msg";
        input.parentNode.appendChild(next);
      }
      next.textContent = msg;
    }
    function clearError(input) {
      input.classList.remove("is-invalid");
      var next = input.nextElementSibling;
      if (next && next.classList.contains("invalid-msg")) next.remove();
    }

    Object.keys(fields).forEach(function (k) {
      fields[k].addEventListener("input", function () {
        clearError(fields[k]);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      Object.keys(fields).forEach(function (k) {
        clearError(fields[k]);
      });

      if (fields.name.value.trim().length < 2) {
        showError(fields.name, "Nama lengkap wajib diisi (minimal 2 karakter).");
        valid = false;
      }
      if (!emailRe.test(fields.email.value.trim())) {
        showError(fields.email, "Masukkan alamat email yang valid.");
        valid = false;
      }
      if (fields.pesan.value.trim().length < 5) {
        showError(fields.pesan, "Pesan wajib diisi (minimal 5 karakter).");
        valid = false;
      }

      alertBox.style.display = "block";
      if (!valid) {
        alertBox.className = "alert alert-danger";
        alertBox.textContent = "Mohon periksa kembali data yang kamu isi.";
        return;
      }

      var nama = fields.name.value.trim().split(/\s+/)[0];
      alertBox.className = "alert alert-success";
      alertBox.textContent =
        "Terima kasih, " + nama + "! Pesanmu sudah diterima.";
      form.reset();
      setTimeout(function () {
        alertBox.style.display = "none";
      }, 5000);
    });
  }

  /* ---------- Jalankan handler scroll (dibatasi rAF) ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScrollNavbar();
      onScrollSpy();
      onScrollTop();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
