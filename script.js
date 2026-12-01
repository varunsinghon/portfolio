/*
 * Portfolio — Varun Singh
 * Main JavaScript
 *
 * Handles theme preferences, mobile navigation, scroll effects,
 * reveal animations, footer year, and project dialogs.
 */

"use strict";

const pageElements = {
  body: document.body,
  header: document.querySelector(".top"),
  progress: document.querySelector("#progress"),
  themeButton: document.querySelector("#mode"),
  menuButton: document.querySelector("#menu"),
  mobileNavigation: document.querySelector("#mobile"),
  footerYear: document.querySelector("#year")
};

const projectDetails = {
  performance: [
    "Marketing performance, made useful.",
    "A multi-channel reporting model covering spend, impressions, CTR, CPC, conversions, CAC, ROAS and budget variance. The case study was designed to turn platform metrics into clear decisions for campaign owners."
  ],
  lifecycle: [
    "Lifecycle journeys that feel timely.",
    "A structured nurture approach using segmentation, triggers and email journeys across the customer lifecycle. The work focused on relevance, conversion intent and measurable follow-through."
  ],
  seo: [
    "Search clarity and long-term discovery.",
    "An SEO audit and prioritisation framework covering on-page structure, technical opportunities, competitor gaps and answer-focused content planning."
  ]
};

function applySavedTheme() {
  const savedTheme = localStorage.getItem("varun-theme");
  const darkModeIsActive = savedTheme === "dark";

  pageElements.body.classList.toggle("dark", darkModeIsActive);
  pageElements.themeButton?.setAttribute("aria-pressed", String(darkModeIsActive));
}

function toggleTheme() {
  const darkModeIsActive = pageElements.body.classList.toggle("dark");

  localStorage.setItem(
    "varun-theme",
    darkModeIsActive ? "dark" : "light"
  );

  pageElements.themeButton?.setAttribute(
    "aria-pressed",
    String(darkModeIsActive)
  );
}

function toggleMobileNavigation() {
  if (!pageElements.mobileNavigation || !pageElements.menuButton) {
    return;
  }

  const navigationIsOpen = pageElements.mobileNavigation.classList.toggle("open");

  pageElements.menuButton.setAttribute("aria-expanded", String(navigationIsOpen));
}

function closeMobileNavigation() {
  pageElements.mobileNavigation?.classList.remove("open");
  pageElements.menuButton?.setAttribute("aria-expanded", "false");
}

function updateScrollInterface() {
  if (!pageElements.progress) {
    return;
  }

  const scrollableDistance =
    document.documentElement.scrollHeight - window.innerHeight;

  const scrollPercentage = scrollableDistance > 0
    ? (window.scrollY / scrollableDistance) * 100
    : 0;

  pageElements.progress.style.width = `${scrollPercentage}%`;
  pageElements.header?.classList.toggle("scrolled", window.scrollY > 16);
}

function initialiseRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal, .section-reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("show"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

function openProject(projectKey) {
  const project = projectDetails[projectKey];
  const modal = document.querySelector("#modal");
  const title = document.querySelector("#modalTitle");
  const description = document.querySelector("#modalText");

  if (!project || !modal || !title || !description) {
    return;
  }

  title.textContent = project[0];
  description.textContent = project[1];
  modal.classList.add("open");

  modal.querySelector(".close")?.focus();
}

function closeProjectModal() {
  document.querySelector("#modal")?.classList.remove("open");
}

applySavedTheme();

if (pageElements.themeButton) {
  pageElements.themeButton.addEventListener("click", toggleTheme);
}

if (pageElements.menuButton) {
  pageElements.menuButton.addEventListener("click", toggleMobileNavigation);
}

pageElements.mobileNavigation
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMobileNavigation));

if (pageElements.footerYear) {
  pageElements.footerYear.textContent = String(new Date().getFullYear());
}

document.querySelectorAll("[data-p]").forEach((projectCard) => {
  projectCard.addEventListener("click", () => {
    openProject(projectCard.dataset.p);
  });
});

document.querySelector("#close")?.addEventListener("click", closeProjectModal);

document.querySelector("#modal")?.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
    closeMobileNavigation();
  }
});

window.addEventListener("scroll", updateScrollInterface, { passive: true });
window.addEventListener("resize", updateScrollInterface);

initialiseRevealAnimations();
updateScrollInterface();
