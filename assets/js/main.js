/* ==========================================================================
   CREEK YARD — Interactive UI, Carousel, Table Tray & Page Modules
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const TRAY_KEY = "creekyard_table_list_v1";

  /* ------------------------------------------------------------------------
     1. Shortlist / Table Tray State (Persisted Across All Pages)
     ------------------------------------------------------------------------ */
  function loadTray() {
    try {
      const raw = localStorage.getItem(TRAY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveTray(items) {
    localStorage.setItem(TRAY_KEY, JSON.stringify(items));
    renderTray();
  }

  function addToTray(itemId) {
    const product = DATA.menuItems.find((m) => m.id === itemId);
    if (!product) return;
    const tray = loadTray();
    const existing = tray.find((t) => t.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      tray.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: 1
      });
    }
    saveTray(tray);
    openTray();
  }

  function updateTrayQty(itemId, delta) {
    let tray = loadTray();
    tray = tray
      .map((item) => (item.id === itemId ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    saveTray(tray);
  }

  function renderTray() {
    const tray = loadTray();
    const countEls = document.querySelectorAll("[data-tray-count]");
    const totalCount = tray.reduce((sum, i) => sum + i.qty, 0);
    countEls.forEach((el) => {
      el.textContent = String(totalCount);
    });

    const listEl = document.getElementById("trayList");
    const subtotalEl = document.getElementById("traySubtotal");
    if (!listEl || !subtotalEl) return;

    if (tray.length === 0) {
      listEl.innerHTML =
        '<p style="opacity:0.72;margin:1rem 0;">Your table shortlist is empty. Add starters, pizzas, pastas, or coolers to attach to a table booking.</p>';
      subtotalEl.textContent = "₹ 0";
      return;
    }

    let total = 0;
    listEl.innerHTML = tray
      .map((item) => {
        total += item.price * item.qty;
        return `
          <div class="tray-item">
            <div>
              <strong style="font-family:var(--font-serif);font-size:1.12rem;">${escapeHtml(item.name)}</strong>
              <div style="font-family:var(--font-mono);font-size:0.78rem;opacity:0.78;">₹ ${item.price} approx.</div>
            </div>
            <div class="tray-qty">
              <button type="button" aria-label="Decrease ${escapeHtml(item.name)}" data-qty-id="${escapeHtml(item.id)}" data-delta="-1">−</button>
              <span style="font-family:var(--font-mono);min-width:1.4rem;text-align:center;">${item.qty}</span>
              <button type="button" aria-label="Increase ${escapeHtml(item.name)}" data-qty-id="${escapeHtml(item.id)}" data-delta="1">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    subtotalEl.textContent = `₹ ${total.toLocaleString("en-IN")}`;
  }

  function openTray() {
    document.getElementById("trayDrawer")?.classList.add("is-open");
    document.getElementById("trayBackdrop")?.classList.add("is-open");
  }

  function closeTray() {
    document.getElementById("trayDrawer")?.classList.remove("is-open");
    document.getElementById("trayBackdrop")?.classList.remove("is-open");
  }

  /* ------------------------------------------------------------------------
     2. Navigation Drawer + Sticky Header Scroll State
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

    document.getElementById("trayOpenBtn")?.addEventListener("click", openTray);
    document.getElementById("trayCloseBtn")?.addEventListener("click", closeTray);
    document.getElementById("trayBackdrop")?.addEventListener("click", closeTray);

    document.getElementById("trayInquiryBtn")?.addEventListener("click", () => {
      closeTray();
      window.location.href = "contact.html?from=tray";
    });

    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        addToTray(addBtn.getAttribute("data-add-id"));
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        const id = qtyBtn.getAttribute("data-qty-id");
        const delta = Number(qtyBtn.getAttribute("data-delta"));
        updateTrayQty(id, delta);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        drawer?.classList.remove("is-open");
        closeTray();
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Editorial Modal (Press Articles + Gallery Lightbox)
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
     4. Homepage Renderers: Testimonials, Carousel (7 dots + arrows), Press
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

  function initMenuCarousel() {
    const track = document.getElementById("menuCarouselTrack");
    const dotsWrap = document.getElementById("carouselDots");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    if (!track || !dotsWrap || !DATA) return;

    const stars = DATA.menuItems.slice(0, 7);

    track.innerHTML = stars
      .map(
        (item) => `
        <article class="menu-star-card">
          <div class="menu-star-card__img">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
            <span class="diet-badge">${item.jain ? "Veg · Jain Opt." : "Pure Veg"} · ${escapeHtml(item.badge)}</span>
          </div>
          <div class="menu-star-card__body">
            <span class="menu-star-card__category">${escapeHtml(item.category)}</span>
            <h3 class="menu-star-card__name">${escapeHtml(item.name)}</h3>
            <p class="menu-star-card__desc">${escapeHtml(item.description)}</p>
            <div class="menu-star-card__foot">
              <span class="price-tag">₹ ${item.price}</span>
              <button type="button" class="btn-tray-add" data-add-id="${escapeHtml(item.id)}">+ Shortlist</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    dotsWrap.innerHTML = stars
      .map(
        (_, idx) =>
          `<button type="button" class="carousel-dot ${idx === 0 ? "is-active" : ""}" aria-label="Show item ${idx + 1}" data-dot-index="${idx}"></button>`
      )
      .join("");

    let activeIndex = 0;

    function updateCarousel() {
      const cards = track.querySelectorAll(".menu-star-card");
      if (!cards.length) return;
      const gap = parseFloat(getComputedStyle(track).gap) || 20;
      const cardWidth = cards[0].getBoundingClientRect().width + gap;
      const maxOffset = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      const offset = Math.min(activeIndex * cardWidth, maxOffset);
      track.style.transform = `translateX(-${offset}px)`;

      dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === activeIndex);
      });
    }

    prevBtn?.addEventListener("click", () => {
      activeIndex = activeIndex > 0 ? activeIndex - 1 : stars.length - 1;
      updateCarousel();
    });

    nextBtn?.addEventListener("click", () => {
      activeIndex = activeIndex < stars.length - 1 ? activeIndex + 1 : 0;
      updateCarousel();
    });

    dotsWrap.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-dot-index]");
      if (!dot) return;
      activeIndex = Number(dot.getAttribute("data-dot-index"));
      updateCarousel();
    });

    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    track.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 40) {
          activeIndex =
            diff < 0
              ? (activeIndex + 1) % stars.length
              : (activeIndex - 1 + stars.length) % stars.length;
          updateCarousel();
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", updateCarousel);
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
     5. Subpage Modules (Menu Page, Gallery Page, About Pillars, Contact Form)
     ------------------------------------------------------------------------ */
  function initMenuPage() {
    const grid = document.getElementById("fullMenuGrid");
    if (!grid || !DATA) return;

    const pillsWrap = document.getElementById("menuCategoryPills");
    const searchEl = document.getElementById("menuSearch");
    const jainEl = document.getElementById("jainOnly");

    const categories = ["All", ...new Set(DATA.menuItems.map((m) => m.category))];
    let activeCategory = "All";

    if (pillsWrap) {
      pillsWrap.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="filter-pill ${cat === "All" ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join("");

      pillsWrap.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-cat]");
        if (!pill) return;
        activeCategory = pill.getAttribute("data-cat");
        pillsWrap.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        draw();
      });
    }

    function draw() {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const jainOnly = Boolean(jainEl?.checked);

      const filtered = DATA.menuItems.filter((item) => {
        const matchCat = activeCategory === "All" || item.category === activeCategory;
        const matchJain = !jainOnly || item.jain;
        const matchQ =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        return matchCat && matchJain && matchQ;
      });

      if (!filtered.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;font-size:1.05rem;">No dishes matched your filter. Try clearing the search box.</p>`;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (item) => `
          <article class="menu-star-card" style="flex:unset;">
            <div class="menu-star-card__img">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
              <span class="diet-badge">${item.jain ? "Veg · Jain Opt." : "Pure Veg"} · ${escapeHtml(item.badge)}</span>
            </div>
            <div class="menu-star-card__body">
              <span class="menu-star-card__category">${escapeHtml(item.category)}</span>
              <h3 class="menu-star-card__name">${escapeHtml(item.name)}</h3>
              <p class="menu-star-card__desc">${escapeHtml(item.description)}</p>
              <div class="menu-star-card__foot">
                <span class="price-tag">₹ ${item.price}</span>
                <button type="button" class="btn-tray-add" data-add-id="${escapeHtml(item.id)}">+ Shortlist</button>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    searchEl?.addEventListener("input", draw);
    jainEl?.addEventListener("change", draw);
    draw();
  }

  function initGalleryPage() {
    const grid = document.getElementById("galleryGrid");
    const pillsWrap = document.getElementById("galleryFilterPills");
    if (!grid || !DATA) return;

    const cats = ["All", ...new Set(DATA.galleryItems.map((g) => g.category))];
    let active = "All";

    if (pillsWrap) {
      pillsWrap.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="filter-pill ${c === "All" ? "is-active" : ""}" data-gcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        )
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
              <span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.72;">${escapeHtml(g.category)}</span>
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
        <p style="font-family:var(--font-mono);font-size:0.82rem;margin:0;">${escapeHtml(item.caption)}</p>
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

    const notesEl = document.getElementById("inqMessage");
    const params = new URLSearchParams(window.location.search);
    if (params.get("from") === "tray" && notesEl) {
      const tray = loadTray();
      if (tray.length) {
        const lines = tray.map((t) => `- ${t.qty}x ${t.name} (₹${t.price * t.qty})`).join("\n");
        notesEl.value = `Table Dish Shortlist:\n${lines}\n\nPreferred seating (Waterfall Patio / Indoor Booth) & guest count: `;
      }
    }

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
          <strong>Reservation / Inquiry Logged for ${escapeHtml(name)}</strong><br/>
          Type: ${escapeHtml(type)} · Requested Date: ${escapeHtml(date)}.<br/>
          Our hospitality desk will confirm seating availability shortly.
        `;
        feedback.classList.add("is-shown");
      }

      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer (Sections + Hand-Drawn SVG Arrows)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll(".reveal-up, .curved-arrow-wrap");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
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
    renderTray();
    initNavigation();
    initModals();
    renderTestimonials();
    initMenuCarousel();
    renderPressCards();
    initMenuPage();
    initGalleryPage();
    initAboutPillars();
    initContactForm();
    initScrollReveals();
  });
})();
