/* =========================================================
   ICVGIP 2026 — Conformal Prediction Tutorial
   Navigation: mobile menu + scroll-spy
========================================================= */

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* ---------------------------------------------------------
   Scroll-spy: highlight the section currently in view.
   Uses IntersectionObserver where available and falls back
   to doing nothing at all, which is a perfectly fine page.
--------------------------------------------------------- */

const spyLinks = Array.from(
  document.querySelectorAll('.nav a[href^="#"]')
);

const sections = spyLinks
  .map(link => {
    const el = document.querySelector(link.getAttribute("href"));
    return el ? { link, el } : null;
  })
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const visible = new Set();

  const setActive = () => {
    let current = null;

    sections.forEach(entry => {
      if (visible.has(entry.el)) {
        if (!current || entry.el.offsetTop < current.el.offsetTop) {
          current = entry;
        }
      }
    });

    sections.forEach(entry => {
      entry.link.classList.toggle("active", entry === current);
    });
  };

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          visible.add(entry.target);
        } else {
          visible.delete(entry.target);
        }
      });
      setActive();
    },
    {
      rootMargin: "-88px 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach(entry => observer.observe(entry.el));
}
