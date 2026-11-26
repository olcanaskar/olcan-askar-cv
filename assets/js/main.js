/* Olcan Askar — CV site interactions */
(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const toast = document.querySelector("[data-toast]");
  const menu = document.querySelector("[data-menu]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let menuOpen = false;
  let menuTimer = 0;
  let toastTimer = 0;

  /* ------------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------------ */

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */

  const getMenuFocusables = () => {
    if (!menu) return [];
    return [...menu.querySelectorAll("a[href], button:not([disabled])")];
  };

  const openMenu = () => {
    if (!menu || !menuToggle) return;
    window.clearTimeout(menuTimer);
    menuOpen = true;
    menu.hidden = false;
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");

    requestAnimationFrame(() => menu.classList.add("is-open"));

    const first = getMenuFocusables()[0];
    if (first) {
      window.setTimeout(() => first.focus({ preventScroll: true }), 80);
    }
  };

  const closeMenu = (returnFocus = false) => {
    if (!menu || !menuToggle) return;
    menuOpen = false;
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");

    window.clearTimeout(menuTimer);
    menuTimer = window.setTimeout(() => {
      if (!menuOpen) menu.hidden = true;
    }, reduceMotion.matches ? 0 : 220);

    if (returnFocus) menuToggle.focus();
  };

  if (menu && menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (menuOpen) closeMenu();
      else openMenu();
    });

    menu.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", () => {
        const href = link.getAttribute("href") || "";
        const target = href.startsWith("#") ? document.querySelector(href) : null;

        closeMenu();

        if (target) {
          window.setTimeout(() => {
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }, reduceMotion.matches ? 0 : 240);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (!menuOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") return;

      const items = [menuToggle, ...getMenuFocusables()];
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 861px)");
    const onDesktop = (event) => {
      if (event.matches && menuOpen) closeMenu();
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", onDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(onDesktop);
    }
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */

  const revealElements = [...document.querySelectorAll("[data-reveal]")];

  if (revealElements.length) {
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      revealElements.forEach((element) => revealObserver.observe(element));
    }
  }

  /* ------------------------------------------------------------------------
     Project filters
     ------------------------------------------------------------------------ */

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const work = document.querySelector("#work");

  if (filterButtons.length && work) {
    const projects = [...work.querySelectorAll("[data-project]")];
    const grid = work.querySelector("[data-project-grid]");
    const featured = work.querySelector(".feature");
    const toolGroup = work.querySelector("[data-tool-group]");
    const visibleCount = work.querySelector("[data-visible-count]");
    const countLabel = work.querySelector("[data-count-label]");

    const applyFilter = (category) => {
      let total = 0;

      projects.forEach((project) => {
        const matches = category === "all" || project.dataset.category === category;
        project.hidden = !matches;

        if (!matches) return;
        total += 1;

        if (!reduceMotion.matches) {
          project.classList.remove("is-popping");
          void project.offsetWidth;
          project.classList.add("is-popping");
        }
      });

      if (featured) {
        featured.hidden = category !== "all" && category !== "apps";
      }

      if (grid) {
        const cards = [...grid.querySelectorAll("[data-project]")];
        const shownCards = cards.filter((card) => !card.hidden);

        grid.hidden = shownCards.length === 0;
        grid.classList.toggle("is-single", shownCards.length === 1);
      }

      if (toolGroup) {
        toolGroup.hidden = category !== "all" && category !== "devtools";
      }

      if (visibleCount) visibleCount.textContent = String(total);
      if (countLabel) countLabel.textContent = total === 1 ? "project" : "projects";
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        applyFilter(button.dataset.filter || "all");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy email
     ------------------------------------------------------------------------ */

  const fallbackCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }

    area.remove();
    return copied;
  };

  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  };

  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-copy-email") || "";

      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          showToast("Email copied — " + email);
          return;
        }
      } catch {
        /* fall back below */
      }

      const copied = fallbackCopy(email);
      showToast(copied ? "Email copied — " + email : "Copy failed — " + email);
    });
  });

  /* ------------------------------------------------------------------------
     Print
     ------------------------------------------------------------------------ */

  document.querySelectorAll("[data-print]").forEach((button) => {
    button.addEventListener("click", () => {
      if (menuOpen) closeMenu();
      window.print();
    });
  });

  /* ------------------------------------------------------------------------
     Active section in navigation
     ------------------------------------------------------------------------ */

  const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (navLinks.length && navSections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const current = "#" + entry.target.id;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === current) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-24% 0px -62% 0px", threshold: 0 }
    );

    navSections.forEach((section) => navObserver.observe(section));
  }
})();
