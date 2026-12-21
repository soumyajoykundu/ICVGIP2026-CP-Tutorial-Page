/* =========================================================
   ICVGIP 2026 — Conformal Prediction Tutorial
   Navigation, and the footer visit count
========================================================= */


/* ---------------------------------------------------------
   SETUP — the one line you need to edit.

   Create a free site at https://www.goatcounter.com (pick a
   code, e.g. "icvgip-cp"), then put that code below.

   Leave it empty and nothing happens at all: no tracking
   request is sent and the footer shows no count. That is the
   deliberate default, so the page is never broken or noisy
   before the account exists.
--------------------------------------------------------- */

const GOATCOUNTER_CODE = "icvgip-cp";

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


/* =========================================================
   VISIT COUNT

   Two separate jobs, both switched off when GOATCOUNTER_CODE
   is empty:

   1. load GoatCounter's count.js, which records this pageview
   2. read the running total back and put it in the footer

   The count is deliberately quiet — plain muted text at the
   very bottom, no badge, no icon. If the request fails, is
   blocked by an ad blocker, or the account does not exist
   yet, the element simply stays hidden and the footer looks
   exactly as it does now.
========================================================= */

(function visitCount() {
  const code = (GOATCOUNTER_CODE || "").trim();
  if (!code) return;

  const base = "https://" + code + ".goatcounter.com";

  /* --- 1. record the pageview ------------------------- */
  /* count.js reads its endpoint from window.goatcounter when
     the script tag carries no data-goatcounter attribute. */

  window.goatcounter = window.goatcounter || {};
  window.goatcounter.endpoint = base + "/count";

  const tracker = document.createElement("script");
  tracker.async = true;
  tracker.src = "https://gc.zgo.at/count.js";
  document.body.appendChild(tracker);

  /* --- 2. show the running total ---------------------- */

  const el = document.getElementById("visit-count");
  if (!el || !("fetch" in window)) return;

  /* Count one path, not two. A visitor arriving at
     /index.html would otherwise be tallied separately from
     one arriving at the directory itself. */

  const path = location.pathname.replace(/index\.html$/, "");

  fetch(base + "/counter/" + encodeURIComponent(path) + ".json")
    .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(data => {
      /* `count` arrives already formatted, thousands
         separators included. */
      const n = data && data.count;
      if (!n) return;

      el.textContent = n + (String(n).trim() === "1" ? " visit" : " visits");
      el.hidden = false;
    })
    .catch(() => {
      /* Nothing to do. No count is better than a broken one. */
    });
})();
