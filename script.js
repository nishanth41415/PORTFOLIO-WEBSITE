(function () {
  const root = document.documentElement;
  const navToggle = document.querySelector("[data-nav-toggle]");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const year = document.querySelector("[data-year]");

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) {
    root.dataset.theme = savedTheme;
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function setThemeIcon() {
    if (!themeToggle) return;
    const isDark = root.dataset.theme === "dark";
    themeToggle.innerHTML = isDark ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    refreshIcons();
  }

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
      refreshIcons();
    });
  }

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i data-lucide="menu"></i>';
        refreshIcons();
      }
    });
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "" : "dark";
      if (nextTheme) {
        root.dataset.theme = nextTheme;
        localStorage.setItem("portfolio-theme", nextTheme);
      } else {
        delete root.dataset.theme;
        localStorage.removeItem("portfolio-theme");
      }
      setThemeIcon();
    });
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll("[data-project]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      projects.forEach((project) => {
        const tags = project.dataset.tags || "";
        project.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
      });
    });
  });

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const status = document.querySelector("[data-form-status]");

      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
      window.location.href = `mailto:nishanth41415@gmail.com?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = "Opening your email app with the message prepared.";
      }
    });
  }

  setThemeIcon();
  refreshIcons();
})();
