/* ==========================================================================
   NimbleBay Studios — Minimal Vanilla JS
   Zero Dependencies · No Tracking · Strict CSP Compatible
   ========================================================================== */

(function () {
  "use strict";

  /* Mobile Navigation Toggle */
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    const closeMenu = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  /* Active Section Highlight */
  const sectionAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (sectionAnchors.length > 0 && "IntersectionObserver" in window) {
    const sections = sectionAnchors
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            sectionAnchors.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* Copy Support Email */
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-email-feedback");

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "nimblebaystudios@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        copyFeedback.textContent = "Copied to clipboard.";
        setTimeout(() => {
          copyFeedback.textContent = "";
        }, 2800);
      } catch (_err) {
        copyFeedback.textContent = email;
      }
    });
  }
})();
