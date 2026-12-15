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
  media.className = "menu-card-media";
  media.setAttribute("aria-hidden", "true");

  if (item.image) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = "";
    image.loading = "lazy";
    image.width = 640;
    image.height = 640;
    media.append(image);
  } else {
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
  document.querySelectorAll("[data-map-link]").forEach((link) => {
    link.href = getDirectionsUrl(store.address);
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
    const passedHero = hero.getBoundingClientRect().bottom <= header.offsetHeight;
    const beforeLocation = location.getBoundingClientRect().top > window.innerHeight * 0.45;
    bottomBar.classList.toggle("visible", isMobile && passedHero && beforeLocation);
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
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error("Clipboard API is not available in this browser context.");
      }
      await navigator.clipboard.writeText(address);
      feedback.textContent = "Đã sao chép địa chỉ.";
    } catch (error) {
      console.error("Could not copy the store address.", error);
      feedback.textContent = `Không sao chép được. Bạn có thể sao chép địa chỉ này: ${address}`;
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
    map.src = `https://www.google.com/maps?q=${encodeURIComponent(store.address)}&output=embed`;
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    map.allowFullscreen = true;
    mapContainer.replaceChildren(map);
  });
}

function setupSocialLinks() {
  const container = document.getElementById("footer-social");
  const links = getStoreInfo() && getStoreInfo().socialLinks;
  if (!container || !Array.isArray(links) || links.length === 0) return;

  links.forEach((social) => {
    if (!social.url) return;
    const link = document.createElement("a");
    link.href = social.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = social.name;
    container.append(link);
  });
  container.hidden = container.children.length === 0;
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
  }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

  elements.forEach((element) => observer.observe(element));
}

function setCopyrightYear() {
  const year = document.getElementById("copyright-year");
  if (year) year.textContent = new Date().getFullYear();
}
