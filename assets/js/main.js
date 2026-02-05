"use strict";

/**
 * Main client script
 * - Mobile nav toggle
 * - Footer year
 * - Job scopes search filter (scopes/index.html)
 */

(function () {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking a nav link (mobile)
    nav.addEventListener("click", (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Simple search filter for scopes list
  const search = document.getElementById("scopeSearch");
  const grid = document.getElementById("scopeGrid");

  if (search && grid) {
    const items = Array.from(grid.querySelectorAll(".scope-item"));

    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();

      items.forEach((item) => {
        const title = (item.getAttribute("data-title") || "").toLowerCase();
        const visible = title.includes(q);
        item.style.display = visible ? "" : "none";
      });
    });
  }
})();
