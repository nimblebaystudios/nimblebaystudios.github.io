/* ==========================================================================
   NimbleBay Studios — Lightweight Vanilla JS
   Zero External Libraries · No Tracking · Strict CSP Compatible
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ---------- 1. Accessible Mobile Navigation ---------- */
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

  /* ---------- 2. Scroll-Reveal Observer ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealEls.length > 0) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
      );

      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ---------- 3. Active Section Highlight in Sticky Nav ---------- */
  const sectionAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (sectionAnchors.length > 0 && "IntersectionObserver" in window) {
    const sections = sectionAnchors
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const activeObserver = new IntersectionObserver(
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

    sections.forEach((sec) => activeObserver.observe(sec));
  }

  /* ---------- 4. Copy Support Email Button ---------- */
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
        copyFeedback.textContent = "Copied " + email + " to clipboard.";
        setTimeout(() => {
          copyFeedback.textContent = "";
        }, 3200);
      } catch (_err) {
        copyFeedback.textContent = "Email: " + email;
      }
    });
  }

  /* ---------- 5. Lightweight Tech-Art Hero Canvas (60fps) ---------- */
  const canvas = document.getElementById("tech-grid-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isVisible = true;
  let nodes = [];
  const pointer = { x: -9999, y: -9999, active: false };

  function buildNodes() {
    const area = width * height;
    const count = Math.max(18, Math.min(44, Math.floor(area / 28000)));
    nodes = [];
    for (let i = 0; i < count; i++) {
      const isGold = i % 5 === 0;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: isGold ? 2.1 : 1.7,
        gold: isGold,
      });
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
  }

  function drawFrame(time) {
    ctx.clearRect(0, 0, width, height);

    const gridStep = width < 640 ? 48 : 64;
    const waveOffset = reducedMotion ? 0 : time * 0.00045;

    /* Architectural grid hairlines */
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(52, 209, 191, 0.055)";
    ctx.beginPath();
    for (let x = (gridStep / 2) % gridStep; x < width; x += gridStep) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = (gridStep / 2) % gridStep; y < height; y += gridStep) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    /* Subtle Waitematā harbour wireframe wave curve */
    ctx.strokeStyle = "rgba(52, 209, 191, 0.14)";
    ctx.lineWidth = 1.25;
    for (let band = 0; band < 2; band++) {
      ctx.beginPath();
      const baseY = height * (0.72 + band * 0.09);
      for (let x = 0; x <= width; x += 24) {
        const y =
          baseY +
          Math.sin(x * 0.0055 + waveOffset * (band === 0 ? 1.4 : -1.1) + band * 1.8) * (18 + band * 7) +
          Math.cos(x * 0.011 - waveOffset) * 6;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    /* Update & draw drifting tech-art nodes + wireframe connections */
    const maxDist = 145;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.18;
          ctx.strokeStyle =
            n.gold || m.gold
              ? "rgba(255, 213, 61, " + (alpha * 0.85).toFixed(3) + ")"
              : "rgba(52, 209, 191, " + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 175) {
          const pAlpha = (1 - pdist / 175) * 0.3;
          ctx.strokeStyle = "rgba(52, 209, 191, " + pAlpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = n.gold ? "rgba(255, 213, 61, 0.72)" : "rgba(52, 209, 191, 0.72)";
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(time) {
    if (!isVisible) return;
    drawFrame(time);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function start() {
    if (rafId !== null) return;
    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  resize();
  start();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (reducedMotion) drawFrame(0);
    }, 150);
  });

  const heroSection = canvas.parentElement;
  if (heroSection) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });

    heroSection.addEventListener("mouseleave", () => {
      pointer.active = false;
    });

    if ("IntersectionObserver" in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting && !document.hidden;
        if (isVisible) start();
        else stop();
      });
      heroObserver.observe(heroSection);
    }
  }

  document.addEventListener("visibilitychange", () => {
    isVisible = !document.hidden;
    if (isVisible) start();
    else stop();
  });
})();
