/**
 * Curated Brands — main application script
 * Handles search, filtering, sorting, and UI interactions.
 */

const BRANDS = [
  { name: "Atlas Form", category: "footwear", products: 142, description: "Performance-driven sneakers with architectural design." },
  { name: "Crimson Lane", category: "streetwear", products: 89, description: "Graphic-heavy pieces inspired by global subcultures." },
  { name: "Drift Collective", category: "lifestyle", products: 56, description: "Relaxed silhouettes for everyday movement." },
  { name: "Echo Atelier", category: "accessories", products: 34, description: "Leather goods and small essentials, made to last." },
  { name: "Form & Field", category: "footwear", products: 118, description: "Trail-ready boots reimagined for city terrain." },
  { name: "Harbor Unit", category: "lifestyle", products: 67, description: "Coastal-inspired apparel with muted palettes." },
  { name: "Ironframe", category: "streetwear", products: 95, description: "Workwear influences meet contemporary street cuts." },
  { name: "Kinetic Works", category: "footwear", products: 203, description: "Lightweight runners engineered for all-day comfort." },
  { name: "Lumen Supply", category: "accessories", products: 41, description: "Functional bags and carriers with modular details." },
  { name: "Meridian Co.", category: "footwear", products: 176, description: "Minimal silhouettes with technical materials." },
  { name: "Northline Studio", category: "lifestyle", products: 72, description: "Sustainable essentials with elevated tailoring." },
  { name: "Vault Standard", category: "streetwear", products: 134, description: "Bold graphics rooted in underground culture." },
];

const CATEGORY_LABELS = {
  footwear: "Footwear",
  streetwear: "Streetwear",
  lifestyle: "Lifestyle",
  accessories: "Accessories",
};

const state = {
  query: "",
  category: "all",
  sort: "name-asc",
};

const elements = {
  brandGrid: document.getElementById("brand-grid"),
  emptyState: document.getElementById("empty-state"),
  resultsCount: document.getElementById("results-count"),
  searchInput: document.getElementById("brand-search"),
  searchError: document.getElementById("search-error"),
  sortSelect: document.getElementById("sort-select"),
  filterPills: document.querySelectorAll(".filter-pill"),
  clearFilters: document.getElementById("clear-filters"),
  mobileNav: document.getElementById("mobile-nav"),
  menuToggle: document.querySelector(".menu-toggle"),
  newsletterForm: document.getElementById("newsletter-form"),
  emailInput: document.getElementById("email-input"),
  emailError: document.getElementById("email-error"),
  formSuccess: document.getElementById("form-success"),
  subscribeBtn: document.getElementById("subscribe-btn"),
};

function getInitial(name) {
  return name.charAt(0).toUpperCase();
}

function filterBrands() {
  let results = [...BRANDS];

  if (state.category !== "all") {
    results = results.filter((b) => b.category === state.category);
  }

  if (state.query.length >= 2) {
    const q = state.query.toLowerCase();
    results = results.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        CATEGORY_LABELS[b.category].toLowerCase().includes(q)
    );
  } else if (state.query.length === 1) {
    return [];
  }

  switch (state.sort) {
    case "name-desc":
      results.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "products-desc":
      results.sort((a, b) => b.products - a.products);
      break;
    default:
      results.sort((a, b) => a.name.localeCompare(b.name));
  }

  return results;
}

function createBrandCard(brand) {
  const card = document.createElement("article");
  card.className = "brand-card reveal is-visible";
  card.setAttribute("role", "listitem");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `${brand.name}, ${CATEGORY_LABELS[brand.category]}, ${brand.products} products`);

  card.innerHTML = `
    <div class="brand-initial" aria-hidden="true">${getInitial(brand.name)}</div>
    <div class="brand-info">
      <h3>${brand.name}</h3>
      <p>${brand.description}</p>
    </div>
    <div class="brand-meta">
      <span class="brand-category">${CATEGORY_LABELS[brand.category]}</span>
      <span class="brand-count">${brand.products} products</span>
    </div>
    <svg class="brand-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.click();
    }
  });

  card.addEventListener("click", () => {
    card.style.borderColor = "var(--color-surface-strong)";
    setTimeout(() => {
      card.style.borderColor = "";
    }, 300);
  });

  return card;
}

function renderBrands() {
  const results = filterBrands();
  elements.brandGrid.innerHTML = "";

  if (results.length === 0) {
    elements.emptyState.classList.add("is-visible");
    elements.brandGrid.setAttribute("aria-hidden", "true");
  } else {
    elements.emptyState.classList.remove("is-visible");
    elements.brandGrid.removeAttribute("aria-hidden");
    results.forEach((brand) => {
      elements.brandGrid.appendChild(createBrandCard(brand));
    });
  }

  const countLabel = results.length === 1 ? "1 brand" : `${results.length} brands`;
  elements.resultsCount.textContent = `Showing ${countLabel}`;
}

function validateSearch() {
  const value = elements.searchInput.value.trim();
  const isInvalid = value.length === 1;

  elements.searchInput.classList.toggle("is-error", isInvalid);
  elements.searchInput.setAttribute("aria-invalid", String(isInvalid));

  return !isInvalid;
}

function handleSearchInput() {
  if (!validateSearch()) return;

  state.query = elements.searchInput.value.trim();
  renderBrands();
}

function handleFilterClick(e) {
  const pill = e.target.closest(".filter-pill");
  if (!pill) return;

  state.category = pill.dataset.filter;
  elements.filterPills.forEach((p) => {
    p.setAttribute("aria-pressed", String(p === pill));
  });
  renderBrands();
}

function handleSortChange() {
  state.sort = elements.sortSelect.value;
  renderBrands();
}

function clearAllFilters() {
  state.query = "";
  state.category = "all";
  state.sort = "name-asc";

  elements.searchInput.value = "";
  elements.searchInput.classList.remove("is-error");
  elements.searchInput.removeAttribute("aria-invalid");
  elements.sortSelect.value = "name-asc";
  elements.filterPills.forEach((p) => {
    p.setAttribute("aria-pressed", String(p.dataset.filter === "all"));
  });

  renderBrands();
}

function initMobileNav() {
  const toggle = elements.menuToggle;
  const nav = elements.mobileNav;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    nav.hidden = isOpen;
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.hidden = true;
      nav.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.hidden = true;
      nav.classList.remove("is-open");
      toggle.focus();
    }
  });
}

function initScrollButtons() {
  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });

  document.querySelector(".back-to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initFeaturedCards() {
  document.querySelectorAll(".featured-card").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
      }
    });
    card.addEventListener("click", () => {
      document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function initRevealAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function initNewsletterForm() {
  elements.newsletterForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = elements.emailInput.value.trim();
    const isValid = isValidEmail(email);

    elements.emailInput.classList.toggle("is-error", !isValid);
    elements.emailInput.setAttribute("aria-invalid", String(!isValid));

    if (!isValid) {
      elements.emailInput.focus();
      return;
    }

    elements.subscribeBtn.classList.add("is-loading");
    elements.subscribeBtn.disabled = true;

    await new Promise((resolve) => setTimeout(resolve, 800));

    elements.subscribeBtn.classList.remove("is-loading");
    elements.subscribeBtn.disabled = false;
    elements.formSuccess.classList.add("is-visible");
    elements.newsletterForm.reset();
    elements.emailInput.classList.remove("is-error");
  });
}

function init() {
  renderBrands();

  elements.searchInput.addEventListener("input", handleSearchInput);
  elements.sortSelect.addEventListener("change", handleSortChange);
  document.querySelector(".filter-row")?.addEventListener("click", handleFilterClick);
  elements.clearFilters?.addEventListener("click", clearAllFilters);

  initMobileNav();
  initScrollButtons();
  initFeaturedCards();
  initRevealAnimations();
  initNewsletterForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
