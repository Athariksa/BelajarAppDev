// app.js -- navigation between page sections, home page wiring, and app init.
// This file owns the "router" (just show/hide of <section class="page-section">
// elements -- no router library needed for a small single-page site).

const PAGE_RENDERERS = {
  home: renderHomeRoadmapPreview,
  roadmap: renderRoadmapPage,
  lessons: renderLessonsPage,
  "lesson-detail": () => {
    if (_currentLessonId) renderLessonDetailPage();
  },
  glossary: renderGlossaryPage,
  prompts: renderPromptsPage,
  projects: renderProjectsPage,
  dashboard: renderDashboardPage,
};

function navigateTo(pageId) {
  document.querySelectorAll(".page-section").forEach((section) => section.classList.remove("active"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-page") === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  const renderFn = PAGE_RENDERERS[pageId];
  if (renderFn) renderFn();

  closeMobileNav();
}

function closeMobileNav() {
  const nav = document.getElementById("main-nav");
  if (nav) nav.classList.remove("nav-open");
}

// ---------------- Dark mode / light mode ----------------

const THEME_STORAGE_KEY = "appdevFromZero.theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    toggleBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (e) {
    console.warn("Could not save theme preference.", e);
  }
}

function setUpTheme() {
  // The current theme was already applied by the inline script in <head> (to avoid
  // a flash of the wrong theme); here we just sync the toggle button's icon/label
  // and wire up the click handler.
  const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(currentTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }
}

function setUpNavigation() {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(link.getAttribute("data-page"));
    });
  });

  const brandLink = document.getElementById("brand-link");
  if (brandLink) {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("home");
    });
  }

  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => nav.classList.toggle("nav-open"));
  }
}

function setUpHomePage() {
  const startBtn = document.getElementById("start-here-btn");
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      const next = getNextRecommendedLesson(LESSONS_DATA);
      if (next) openLessonDetail(next.id);
      else navigateTo("roadmap");
    });
  }

  const goalEl = document.getElementById("home-current-goal-text");
  if (goalEl) {
    const next = getNextRecommendedLesson(LESSONS_DATA);
    goalEl.textContent = next
      ? `Next up: "${next.title}" (Level ${next.level}) -- then keep climbing toward a published Android app.`
      : "You've completed every lesson! Focus on Practice Projects and your PetroLearn MVP next.";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setUpTheme();
  setUpNavigation();
  setUpHomePage();
  navigateTo("home");
});
