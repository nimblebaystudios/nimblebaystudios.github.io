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

  /* Native Dialog Lightbox for Gameplay Screenshots */
  const dialog = document.getElementById("lightbox");
  const dialogImg = document.getElementById("lightbox-img");
  const dialogCaption = document.getElementById("lightbox-caption");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeBtn = document.getElementById("lightbox-close");
  const shotButtons = Array.from(document.querySelectorAll("[data-lightbox-src]"));

  if (dialog && dialogImg && dialogCaption && shotButtons.length > 0 && typeof dialog.showModal === "function") {
    let currentIndex = 0;

    const showShot = (index) => {
      currentIndex = (index + shotButtons.length) % shotButtons.length;
      const btn = shotButtons[currentIndex];
      const src = btn.getAttribute("data-lightbox-src") || "";
      const caption = btn.getAttribute("data-lightbox-caption") || "";
      dialogImg.src = src;
      dialogImg.alt = caption;
      dialogCaption.textContent = caption;
    };

    shotButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        showShot(idx);
        dialog.showModal();
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => showShot(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showShot(currentIndex + 1));
    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showShot(currentIndex - 1);
      if (event.key === "ArrowRight") showShot(currentIndex + 1);
    });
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
