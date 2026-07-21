(() => {
  "use strict";

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  const closeMenu = () => {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    menu.classList.remove("is-open");
  };

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      menu.classList.toggle("is-open", !open);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  /* ---------- Commercial Yield & Rental Value Estimator ---------- */
  const valuationEl = document.getElementById("valuation");
  const capRateEl = document.getElementById("cap-rate");
  const valuationOut = document.getElementById("valuation-output");
  const capRateOut = document.getElementById("cap-rate-output");
  const rentalEl = document.getElementById("rental-value");
  const yieldEl = document.getElementById("yield-value");
  const monthlyEl = document.getElementById("monthly-value");

  const formatGBP = (value) =>
    new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      maximumFractionDigits: 0,
    }).format(value);

  const formatCompact = (value) => {
    if (value >= 1_000_000) {
      return (
        "£" +
        (value / 1_000_000).toLocaleString("en-GB", {
          maximumFractionDigits: 2,
        }) +
        "M"
      );
    }
    return formatGBP(value);
  };

  const updateEstimator = () => {
    if (!valuationEl || !capRateEl) return;

    const valuation = Number(valuationEl.value);
    const capRate = Number(capRateEl.value);
    const annualRent = valuation * (capRate / 100);
    const monthlyRent = annualRent / 12;

    if (valuationOut) {
      valuationOut.textContent = formatCompact(valuation);
    }
    if (capRateOut) {
      capRateOut.textContent =
        capRate.toLocaleString("en-GB", {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        }) + "%";
    }

    if (rentalEl) {
      rentalEl.classList.add("is-updating");
      rentalEl.textContent = formatGBP(Math.round(annualRent));
      window.setTimeout(() => rentalEl.classList.remove("is-updating"), 180);
    }
    if (yieldEl) {
      yieldEl.textContent =
        capRate.toLocaleString("en-GB", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }) + "%";
    }
    if (monthlyEl) {
      monthlyEl.textContent = formatGBP(Math.round(monthlyRent));
    }
  };

  if (valuationEl && capRateEl) {
    valuationEl.addEventListener("input", updateEstimator);
    capRateEl.addEventListener("input", updateEstimator);
    updateEstimator();
  }

  /* ---------- Contact form (demo) ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name");
      const email = form.querySelector("#email");

      status.hidden = false;

      if (!name?.value.trim() || !email?.validity.valid) {
        status.textContent = "Please provide a valid name and email address.";
        status.classList.add("is-error");
        return;
      }

      status.classList.remove("is-error");
      status.textContent =
        "Thank you. A partner will be in touch within one business day.";
      form.reset();
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
