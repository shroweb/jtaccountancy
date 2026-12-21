const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const header = document.querySelector(".site-header");

const updateHeaderState = () => {
  if (!header) return;
  header.toggleAttribute("data-scrolled", window.scrollY > 8);
};

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navMenu.toggleAttribute("data-open", !isOpen);
  });
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const animatedSelectors = [
    ".hero h1",
    ".hero-copy",
    ".hero-actions",
    ".hero-panel",
    ".page-hero .section-inner > *",
    ".section-head > *",
    ".card",
    ".trust-item",
    ".quote",
    ".portrait",
    ".office-image",
    ".office-copy",
    ".fact-box",
    ".cta-band",
    ".map-embed"
  ];

  const animatedItems = document.querySelectorAll(animatedSelectors.join(","));

  animatedItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 30}ms`);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  animatedItems.forEach((item) => revealObserver.observe(item));
}

// Cookie consent: GA4 is only loaded after the visitor accepts (see the
// loader in the page head). The choice is kept for 12 months.
(() => {
  const storageKey = "jt-cookie-consent";
  const maxAge = 365 * 24 * 60 * 60 * 1000;
  const banner = document.querySelector("[data-cookie-banner]");
  if (!banner) return;

  const readChoice = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (stored && (stored.choice === "accepted" || stored.choice === "rejected") && Date.now() - stored.at < maxAge) {
        return stored.choice;
      }
    } catch (error) {}
    return null;
  };

  const saveChoice = (choice) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ choice, at: Date.now() }));
    } catch (error) {}
  };

  const clearAnalyticsCookies = () => {
    const hostParts = location.hostname.split(".");
    const domains = ["", location.hostname, `.${location.hostname}`];
    if (hostParts.length > 2) domains.push(`.${hostParts.slice(-3).join(".")}`, `.${hostParts.slice(-2).join(".")}`);
    document.cookie.split(";").map((part) => part.split("=")[0].trim())
      .filter((name) => name === "_ga" || name.startsWith("_ga_") || name === "_gid")
      .forEach((name) => {
        domains.forEach((domain) => {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ""}`;
        });
      });
  };

  const showBanner = () => {
    banner.hidden = false;
    document.body.classList.add("has-cookie-banner");
  };

  const hideBanner = () => {
    banner.hidden = true;
    document.body.classList.remove("has-cookie-banner");
  };

  banner.querySelector("[data-cookie-accept]")?.addEventListener("click", () => {
    saveChoice("accepted");
    hideBanner();
    if (typeof window.jtLoadAnalytics === "function") window.jtLoadAnalytics();
  });

  banner.querySelector("[data-cookie-reject]")?.addEventListener("click", () => {
    const wasLoaded = Boolean(window.jtAnalyticsLoaded);
    saveChoice("rejected");
    clearAnalyticsCookies();
    hideBanner();
    // Reload so the Google Analytics script already on the page stops running.
    if (wasLoaded) location.reload();
  });

  document.querySelectorAll("[data-cookie-settings]").forEach((button) => {
    button.addEventListener("click", () => {
      showBanner();
      banner.querySelector("[data-cookie-accept]")?.focus();
    });
  });

  if (!readChoice()) showBanner();
})();
