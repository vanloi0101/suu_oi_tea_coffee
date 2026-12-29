document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  renderMenuFilters();
  renderMenuItems("all");
  setupMenuFilterEvents();
  setupScrollEvents();
  setupCopyAddress();
  setupLazyMap();
  setupStoreDetails();
  setupSocialLinks();
  setupLightbox();
  setupRevealMotion();
  setCopyrightYear();
}

function getStoreInfo() {
  return SUUOI_DATA.store;
}

function getCategoryName(categoryId) {
  const category = SUUOI_DATA.categories.find((item) => item.id === categoryId);
  return category ? category.name : "";
}

function getSocialIconSvg(id) {
  if (id === "tiktok") {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z"/></svg>';
  }
  if (id === "facebook") {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>';
  }
  return "";
}

function renderMenuFilters() {
  const filterContainer = document.getElementById("menu-filters");
  if (!filterContainer) return;

  const filters = [
    { id: "all", name: "Tất cả" },
    ...SUUOI_DATA.categories
      .filter((category) => category.isVisible)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((category) => ({ id: category.id, name: category.name }))
  ];

  filterContainer.replaceChildren(...filters.map((filter, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${index === 0 ? " active" : ""}`;
    button.dataset.category = filter.id;
    button.setAttribute("aria-pressed", String(index === 0));
    button.textContent = filter.name;
    return button;
  }));
}

function renderMenuItems(categoryId) {
  const menuGrid = document.getElementById("menu-grid");
  const emptyState = document.getElementById("menu-empty");
  if (!menuGrid || !emptyState) return;

  menuGrid.setAttribute("aria-busy", "true");
  const categoryOrder = new Map(SUUOI_DATA.categories.map((category) => [category.id, category.sortOrder]));
  const items = SUUOI_DATA.menuItems
    .filter((item) => item.status !== "hidden")
    .filter((item) => categoryId === "all" || item.categoryId === categoryId)
    .sort((a, b) => {
      const orderDifference = (categoryOrder.get(a.categoryId) || 0) - (categoryOrder.get(b.categoryId) || 0);
      return orderDifference || (a.sortOrder || 0) - (b.sortOrder || 0);
    });
  const cards = items.map(createMenuCard);
  menuGrid.replaceChildren(...cards);
  emptyState.hidden = items.length > 0;
  menuGrid.setAttribute("aria-busy", "false");
}

function createMenuCard(item) {
  const card = document.createElement("article");
  card.className = `menu-card${item.status === "sold_out" ? " is-sold-out" : ""}${item.image ? "" : " menu-card--text"}`;

  const media = document.createElement("div");
  media.className = `menu-card-media menu-card-media--${item.categoryId}`;

  if (item.image) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `${item.name} tại SUU ƠI Tea & Coffee Quận 7`;
    image.loading = "lazy";
    image.decoding = "async";
    image.width = 520;
    image.height = 640;
    media.append(image);
  } else {
    media.setAttribute("aria-hidden", "true");
    const artwork = document.createElement("div");
    artwork.className = `menu-art menu-art--${item.categoryId}`;
    const artworkCategory = document.createElement("span");
    artworkCategory.className = "menu-art-category";
    artworkCategory.textContent = getCategoryName(item.categoryId);
    const artworkName = document.createElement("span");
    artworkName.className = "menu-art-name";
    artworkName.textContent = "SUU ƠI";
    artwork.append(artworkCategory, artworkName);
    media.append(artwork);
  }

  const content = document.createElement("div");
  content.className = "menu-card-content";

  const category = document.createElement("p");
  category.className = "menu-card-category";
  category.textContent = getCategoryName(item.categoryId);

  const title = document.createElement("h3");
  title.className = "menu-card-name";
  title.textContent = item.name;

  const footer = document.createElement("div");
  footer.className = "menu-card-footer";

  if (Array.isArray(item.prices) && item.prices.length) {
    const prices = document.createElement("div");
    prices.className = "menu-card-prices";
    item.prices.forEach((itemPrice) => {
      const price = document.createElement("span");
      price.className = "menu-card-price";
      price.textContent = `${itemPrice.size} ${itemPrice.amount.toLocaleString("vi-VN")}đ`;
      prices.append(price);
    });
    footer.append(prices);
  } else if (item.price !== null && item.price !== undefined) {
    const price = document.createElement("p");
    price.className = "menu-card-price";
    const unit = item.priceUnit ? ` ${item.priceUnit}` : "";
    price.textContent = `${item.price.toLocaleString("vi-VN")}đ${unit}`;
    footer.append(price);
  }

  if (item.status === "sold_out") {
    const badge = document.createElement("span");
    badge.className = "badge-sold-out";
    badge.textContent = "Tạm hết";
    footer.append(badge);
  }

  if (Array.isArray(item.tags) && item.tags.length) {
    const tags = document.createElement("div");
    tags.className = "menu-card-tags";
    item.tags.forEach((tag) => {
      const tagElement = document.createElement("span");
      tagElement.textContent = tag;
      tags.append(tagElement);
    });
    footer.append(tags);
  }

  content.append(category, title);
  if (item.description) {
    const description = document.createElement("p");
    description.className = "menu-card-description";
    description.textContent = item.description;
    content.append(description);
  }
  content.append(footer);
  card.append(media, content);
  return card;
}

function setupMenuFilterEvents() {
  const filterContainer = document.getElementById("menu-filters");
  if (!filterContainer) return;

  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-chip");
    if (!button || !filterContainer.contains(button)) return;

    filterContainer.querySelectorAll(".filter-chip").forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    const update = () => renderMenuItems(button.dataset.category);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !prefersReducedMotion) document.startViewTransition(update);
    else update();
  });
}

function setupStoreDetails() {
  const store = getStoreInfo();
  if (!store) return;

  document.querySelectorAll("[data-store-address]").forEach((element) => {
    element.textContent = store.address;
  });
  document.querySelectorAll("[data-store-hours]").forEach((element) => {
    element.textContent = store.hours;
  });
  document.querySelectorAll("[data-store-phone]").forEach((element) => {
    element.textContent = store.phoneDisplay;
  });
  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.href = store.phoneHref;
  });
  document.querySelectorAll("[data-map-link]").forEach((link) => {
    link.href = getDirectionsUrl(store.mapQuery || store.address);
  });
  const copyButton = document.getElementById("btn-copy-address");
  if (copyButton) copyButton.dataset.address = store.address;
}

function getDirectionsUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function setupScrollEvents() {
  const header = document.getElementById("header");
  const hero = document.getElementById("top");
  const location = document.getElementById("location");
  const bottomBar = document.getElementById("bottom-bar");
  if (!header || !hero || !location || !bottomBar) return;

  let scheduled = false;
  const updateScrollState = () => {
    scheduled = false;
    header.classList.toggle("scrolled", window.scrollY > 12);

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const passedHero = hero.getBoundingClientRect().bottom <= header.offsetHeight + 80;
    const beforeFooter = location.getBoundingClientRect().top > window.innerHeight * 0.65;
    bottomBar.classList.toggle("visible", isMobile && passedHero && beforeFooter);
  };

  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateScrollState);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  updateScrollState();
}

function setupCopyAddress() {
  const button = document.getElementById("btn-copy-address");
  const feedback = document.getElementById("copy-feedback");
  if (!button || !feedback) return;

  button.addEventListener("click", async () => {
    const address = button.dataset.address;
    if (!address) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(address);
        feedback.textContent = "Đã sao chép địa chỉ quán.";
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = address;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      textarea.remove();
      feedback.textContent = ok
        ? "Đã sao chép địa chỉ quán."
        : `Bạn có thể sao chép địa chỉ này: ${address}`;
    }
  });
}

function setupLazyMap() {
  const mapContainer = document.getElementById("map-container");
  const button = document.getElementById("btn-load-map");
  const store = getStoreInfo();
  if (!mapContainer || !button || !store) return;

  button.addEventListener("click", () => {
    const map = document.createElement("iframe");
    map.title = `Bản đồ chỉ đường đến SUU ƠI Tea & Coffee, ${store.address}`;
    map.src = `https://www.google.com/maps?q=${encodeURIComponent(store.mapQuery || store.address)}&output=embed`;
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    map.allowFullscreen = true;
    mapContainer.replaceChildren(map);
  });
}

function setupSocialLinks() {
  const links = getStoreInfo() && getStoreInfo().socialLinks;
  if (!Array.isArray(links) || links.length === 0) return;

  const validLinks = links.filter((social) => Boolean(social.url));
  if (!validLinks.length) return;

  const heroSocial = document.getElementById("hero-social");
  if (heroSocial) {
    heroSocial.replaceChildren(...validLinks.map((social) => {
      const a = document.createElement("a");
      a.className = `social-pill social-pill--${social.id || "default"}`;
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `${getSocialIconSvg(social.id)}<span>${social.name}${social.handle ? ` · ${social.handle}` : ""}</span>`;
      return a;
    }));
  }

  const locSocial = document.getElementById("location-social");
  if (locSocial) {
    locSocial.replaceChildren(...validLinks.map((social) => {
      const a = document.createElement("a");
      a.className = `social-pill social-pill--${social.id || "default"}`;
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `${getSocialIconSvg(social.id)}<span>${social.name}${social.handle ? ` ${social.handle}` : ""}</span>`;
      return a;
    }));
  }

  const footerSocial = document.getElementById("footer-social");
  if (footerSocial) {
    footerSocial.replaceChildren(...validLinks.map((social) => {
      const a = document.createElement("a");
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = social.handle ? `${social.name} (${social.handle})` : social.name;
      return a;
    }));
    footerSocial.hidden = false;
  }
}

function setupLightbox() {
  const dialog = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  if (!dialog || !img || !caption || !closeBtn) return;

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      img.src = trigger.dataset.lightboxSrc;
      img.alt = trigger.dataset.lightboxCaption || "";
      caption.textContent = trigger.dataset.lightboxCaption || "";
      if (typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function setupRevealMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -4% 0px" });

  elements.forEach((element) => observer.observe(element));
}

function setCopyrightYear() {
  const year = document.getElementById("copyright-year");
  if (year) year.textContent = new Date().getFullYear();
}
