/* ==========================================================================
   CREEKYARD VADODARA — Interactive UI, Scrollable Menu Carousel & Gallery
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;

  /* ------------------------------------------------------------------------
     1. Navigation Drawer + Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.querySelector(".site-header");
    const drawer = document.getElementById("navDrawer");
    const openBtn = document.getElementById("menuOpenBtn");
    const closeBtn = document.getElementById("menuCloseBtn");

    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      },
      { passive: true }
    );

    openBtn?.addEventListener("click", () => {
      drawer?.classList.add("is-open");
      drawer?.setAttribute("aria-hidden", "false");
    });

    closeBtn?.addEventListener("click", () => {
      drawer?.classList.remove("is-open");
      drawer?.setAttribute("aria-hidden", "true");
    });

    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        drawer?.classList.remove("is-open");
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Editorial Modal (Press Articles + Photo Lightbox)
     ------------------------------------------------------------------------ */
  function openModal(htmlContent) {
    const overlay = document.getElementById("editorialModal");
    const body = document.getElementById("modalBody");
    if (!overlay || !body) return;
    body.innerHTML = htmlContent;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const overlay = document.getElementById("editorialModal");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  }

  function initModals() {
    document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
    document.getElementById("editorialModal")?.addEventListener("click", (e) => {
      if (e.target.id === "editorialModal") closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     3. Homepage Renderers: Testimonials, Native Scrollable Food Carousel, Press
     ------------------------------------------------------------------------ */
  function renderTestimonials() {
    const grid = document.getElementById("testimonialGrid");
    if (!grid || !DATA) return;

    grid.innerHTML = DATA.testimonials
      .map((item) => {
        const ratingLines = Object.entries(item.ratings)
          .map(([k, v]) => `<div>${escapeHtml(k)}: <strong>${escapeHtml(v)}</strong></div>`)
          .join("");
        return `
          <article class="testimonial-card reveal-up">
            <div class="testimonial-card__left">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.author)} visit photo" loading="lazy" />
              <div class="testimonial-card__meta">${ratingLines}</div>
            </div>
            <div class="testimonial-card__right">
              <div>
                <h3 class="testimonial-card__author">${escapeHtml(item.author)}</h3>
                <p class="testimonial-card__quote">“${escapeHtml(item.quote)}”</p>
              </div>
              <p class="testimonial-card__text">${escapeHtml(item.review)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function initFoodCarousel() {
    const viewport = document.getElementById("foodCarouselViewport");
    const dotsWrap = document.getElementById("carouselDots");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const countNote = document.getElementById("foodCountNote");
    if (!viewport || !DATA) return;

    const photos = DATA.foodCarouselPhotos;
    if (countNote) {
      countNote.textContent = `${photos.length} plates · Scroll horizontally`;
    }

    viewport.innerHTML = photos
      .map(
        (src, idx) => `
        <figure class="food-photo-card" data-food-idx="${idx}">
          <img src="${escapeHtml(src)}" alt="Creekyard culinary creation ${idx + 1}" loading="lazy" />
        </figure>
      `
      )
      .join("");

    // 7 Pali-Bhavan style indicator dots mapped across the horizontal scroll range
    const dotCount = 7;
    if (dotsWrap) {
      dotsWrap.innerHTML = Array.from({ length: dotCount }, (_, idx) =>
        `<button type="button" class="carousel-dot ${idx === 0 ? "is-active" : ""}" aria-label="Jump to section ${idx + 1}" data-dot-index="${idx}"></button>`
      ).join("");

      dotsWrap.addEventListener("click", (e) => {
        const dot = e.target.closest("[data-dot-index]");
        if (!dot) return;
        const idx = Number(dot.getAttribute("data-dot-index"));
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        viewport.scrollTo({ left: (maxScroll * idx) / (dotCount - 1), behavior: "smooth" });
      });

      viewport.addEventListener(
        "scroll",
        () => {
          const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
          const ratio = viewport.scrollLeft / maxScroll;
          const active = Math.min(dotCount - 1, Math.round(ratio * (dotCount - 1)));
          dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
            d.classList.toggle("is-active", i === active);
          });
        },
        { passive: true }
      );
    }

    const scrollStep = () => Math.max(260, viewport.clientWidth * 0.72);
    prevBtn?.addEventListener("click", () => {
      viewport.scrollBy({ left: -scrollStep(), behavior: "smooth" });
    });
    nextBtn?.addEventListener("click", () => {
      viewport.scrollBy({ left: scrollStep(), behavior: "smooth" });
    });

    // Click any food photo to view larger in Lightbox
    viewport.addEventListener("click", (e) => {
      const card = e.target.closest("[data-food-idx]");
      if (!card) return;
      const idx = Number(card.getAttribute("data-food-idx"));
      const src = photos[idx];
      openModal(`
        <span class="eyebrow">From the Creekyard Kitchen</span>
        <h2 class="display-serif display-md" style="margin:0.4rem 0 0.9rem;">Plate ${idx + 1} of ${photos.length}</h2>
        <img src="${escapeHtml(src)}" alt="Creekyard culinary dish ${idx + 1}" style="width:100%;border-radius:12px;border:1.5px solid var(--ink);" />
      `);
    });
  }

  function renderPressCards() {
    const grid = document.getElementById("pressGrid");
    if (!grid || !DATA) return;

    grid.innerHTML = DATA.pressFeatures
      .map(
        (item) => `
        <article class="press-card reveal-up">
          <div class="press-card__body">
            <span class="press-card__source">${escapeHtml(item.source)}</span>
            <h3 class="press-card__title">${escapeHtml(item.title)}</h3>
            <p class="press-card__excerpt">${escapeHtml(item.excerpt)}</p>
            <button type="button" class="btn-read-more" data-press-id="${escapeHtml(item.id)}">read more</button>
          </div>
          <img class="press-card__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </article>
      `
      )
      .join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-press-id]");
      if (!btn) return;
      const article = DATA.pressFeatures.find((p) => p.id === btn.getAttribute("data-press-id"));
      if (!article) return;
      openModal(`
        <span class="eyebrow">${escapeHtml(article.source)}</span>
        <h2 class="display-serif display-md" style="margin:0.5rem 0 1rem;">${escapeHtml(article.title)}</h2>
        <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" style="width:100%;border-radius:10px;border:1.5px solid var(--ink);margin-bottom:1rem;aspect-ratio:16/9;object-fit:cover;" />
        <p style="font-size:1.02rem;line-height:1.7;">${escapeHtml(article.fullArticle)}</p>
      `);
    });
  }

  /* ------------------------------------------------------------------------
     4. Subpage Modules (Gallery Page, About Pillars, Contact Form)
     ------------------------------------------------------------------------ */
  function initGalleryPage() {
    const grid = document.getElementById("galleryGrid");
    const pillsWrap = document.getElementById("galleryFilterPills");
    if (!grid || !DATA) return;

    const cats = ["All", ...new Set(DATA.galleryItems.map((g) => g.category))];
    let active = "All";

    if (pillsWrap) {
      pillsWrap.innerHTML = cats
        .map((c) => {
          const count = c === "All" ? DATA.galleryItems.length : DATA.galleryItems.filter((g) => g.category === c).length;
          return `<button type="button" class="filter-pill ${c === "All" ? "is-active" : ""}" data-gcat="${escapeHtml(c)}">${escapeHtml(c)} (${count})</button>`;
        })
        .join("");

      pillsWrap.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-gcat]");
        if (!pill) return;
        active = pill.getAttribute("data-gcat");
        pillsWrap.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        draw();
      });
    }

    function draw() {
      const items = DATA.galleryItems.filter((g) => active === "All" || g.category === active);
      grid.innerHTML = items
        .map(
          (g, idx) => `
          <figure class="gallery-tile" data-g-idx="${idx}">
            <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)}" loading="lazy" />
            <figcaption>
              <span>${escapeHtml(g.title)}</span>
              <span style="font-family:var(--font-sans);font-size:0.72rem;opacity:0.72;">${escapeHtml(g.category)}</span>
            </figcaption>
          </figure>
        `
        )
        .join("");
    }

    grid.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-g-idx]");
      if (!tile) return;
      const items = DATA.galleryItems.filter((g) => active === "All" || g.category === active);
      const item = items[Number(tile.getAttribute("data-g-idx"))];
      if (!item) return;
      openModal(`
        <span class="eyebrow">${escapeHtml(item.category)}</span>
        <h2 class="display-serif display-md" style="margin:0.45rem 0 1rem;">${escapeHtml(item.title)}</h2>
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" style="width:100%;border-radius:12px;border:1.5px solid var(--ink);margin-bottom:0.85rem;" />
        <p style="font-family:var(--font-sans);font-size:0.82rem;margin:0;">${escapeHtml(item.caption)}</p>
      `);
    });

    draw();
  }

  function initAboutPillars() {
    const wrap = document.getElementById("experiencePillarsGrid");
    if (!wrap || !DATA) return;
    wrap.innerHTML = DATA.experiencePillars
      .map(
        (slot) => `
        <article class="schedule-card reveal-up">
          <span class="schedule-card__time">${escapeHtml(slot.time)}</span>
          <h3>${escapeHtml(slot.title)}</h3>
          <p style="margin:0;font-size:0.92rem;color:var(--ink-soft);">${escapeHtml(slot.items)}</p>
        </article>
      `
      )
      .join("");
  }

  function initContactForm() {
    const form = document.getElementById("inquiryForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById("inqName")?.value.trim();
      const type = document.getElementById("inqType")?.value;
      const date = document.getElementById("inqDate")?.value || "Flexible";
      const feedback = document.getElementById("formFeedback");

      if (feedback) {
        feedback.innerHTML = `
          <strong>Inquiry Logged for ${escapeHtml(name)}</strong><br/>
          Seating / Occasion: ${escapeHtml(type)} · Date: ${escapeHtml(date)}.<br/>
          For instant live table slots, book directly via District or Zomato.
        `;
        feedback.classList.add("is-shown");
      }

      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Observer, Scroll-Driven Background Ribbon & Hover Spotlight
     ------------------------------------------------------------------------ */
  function initScrollRibbon() {
    const paths = document.querySelectorAll(".bg-ribbon-path, .bg-ribbon-path--echo");
    if (!paths.length) return;

    const lengths = Array.from(paths).map((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len * 0.82}`;
      return len;
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = "0";
      });
      return;
    }

    let ticking = false;
    function updateRibbon() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      paths.forEach((p, idx) => {
        const len = lengths[idx];
        const startOffset = idx === 0 ? 0.82 : 0.88;
        p.style.strokeDashoffset = `${len * startOffset * (1 - progress)}`;
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateRibbon);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateRibbon();
  }

  function initCardSpotlights() {
    if (window.matchMedia("(hover: none)").matches) return;
    document.addEventListener(
      "mousemove",
      (e) => {
        const card = e.target.closest(
          ".testimonial-card, .press-card, .food-photo-card, .gallery-tile, .schedule-card"
        );
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      },
      { passive: true }
    );
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll(".reveal-up, .curved-arrow-wrap, .editorial-divider");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("reveal-up")) {
              entry.target.style.transitionDelay = `${Math.min(batchIdx * 75, 240)}ms`;
              batchIdx += 1;
            }
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initModals();
    renderTestimonials();
    initFoodCarousel();
    renderPressCards();
    initGalleryPage();
    initAboutPillars();
    initContactForm();
    initScrollReveals();
    initScrollRibbon();
    initCardSpotlights();
  });
})();
