document.documentElement.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("active"));
}

const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const THEME_KEY = "portfolio-theme";
const LANGUAGE_KEY = "portfolio-language";

const applyTheme = (theme) => {
  if (!themeToggle) return;

  if (theme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "🌙";
    themeToggle.setAttribute(
      "aria-label",
      document.documentElement.lang === "en" ? "Switch to dark mode" : "Chuyển sang chế độ tối"
    );
  } else {
    document.body.classList.remove("light");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute(
      "aria-label",
      document.documentElement.lang === "en" ? "Switch to light mode" : "Chuyển sang chế độ sáng"
    );
  }

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", theme === "light" ? "#f5f7f4" : "#111915");
  }
};

const localizedElements = Array.from(document.querySelectorAll("[data-en]"));
const vietnameseContent = new Map(localizedElements.map((element) => [element, element.innerHTML]));
const localizedAttributes = [
  ...Array.from(document.querySelectorAll("[data-en-aria-label]"), (element) => ({
    element,
    name: "aria-label",
    english: element.dataset.enAriaLabel,
  })),
  ...Array.from(document.querySelectorAll("[data-en-alt]"), (element) => ({
    element,
    name: "alt",
    english: element.dataset.enAlt,
  })),
  ...Array.from(document.querySelectorAll("[data-en-content]"), (element) => ({
    element,
    name: "content",
    english: element.dataset.enContent,
  })),
  ...Array.from(document.querySelectorAll("[data-en-title]"), (element) => ({
    element,
    name: "title",
    english: element.dataset.enTitle,
  })),
];
const vietnameseAttributes = new Map(
  localizedAttributes.map(({ element, name }) => [element, element.getAttribute(name)])
);

const applyLanguage = (language) => {
  const isEnglish = language === "en";
  localizedElements.forEach((element) => {
    element.innerHTML = isEnglish ? element.dataset.en : vietnameseContent.get(element);
  });
  localizedAttributes.forEach(({ element, name, english }) => {
    element.setAttribute(name, isEnglish ? english : vietnameseAttributes.get(element));
  });

  document.documentElement.lang = language;
  document.title = isEnglish
    ? "Pham Gia Bao | AI & Digital Operations"
    : "Phạm Gia Bảo | AI & Vận hành số";

  if (languageToggle) {
    languageToggle.textContent = isEnglish ? "VI" : "EN";
    languageToggle.setAttribute(
      "aria-label",
      isEnglish ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"
    );
  }

  applyTheme(document.body.classList.contains("light") ? "light" : "dark");
};

const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
applyLanguage(savedLanguage === "en" ? "en" : "vi");

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const language = document.documentElement.lang === "en" ? "vi" : "en";
    localStorage.setItem(LANGUAGE_KEY, language);
    applyLanguage(language);
  });
}

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) {
  applyTheme(savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    const currentTheme = isLight ? "light" : "dark";
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme(currentTheme);
  });
}

const closeAllProjectRolePanels = () => {
  document.querySelectorAll(".project-card--role-open").forEach((card) => {
    card.classList.remove("project-card--role-open");
    const btn = card.querySelector(".project-title");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
};

document.querySelectorAll(".project-title").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = btn.closest(".project-card");
    if (!card) return;
    const wasOpen = card.classList.contains("project-card--role-open");
    closeAllProjectRolePanels();
    if (!wasOpen) {
      card.classList.add("project-card--role-open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", (e) => {
  if (e.target.closest(".project-card")) return;
  closeAllProjectRolePanels();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const openCard = document.querySelector(".project-card--role-open");
    const projectButton = openCard ? openCard.querySelector(".project-title") : null;
    closeAllProjectRolePanels();
    if (projectButton) projectButton.focus();
  }
});
