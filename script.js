"use strict";

var themeToggle = document.getElementById("themeToggle");
var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");
var navbar = document.getElementById("navbar");
var backToTop = document.getElementById("backToTop");
var typewriter = document.getElementById("typewriter");
var themeColor = document.querySelector('meta[name="theme-color"]');

function updateTheme(theme, persist) {
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    var icon = themeToggle.querySelector("i");
    var label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.title = label;
    if (icon) {
      icon.classList.toggle("fa-sun", theme === "dark");
      icon.classList.toggle("fa-moon", theme !== "dark");
    }
  }

  if (themeColor) {
    themeColor.content = theme === "dark" ? "#0d0e14" : "#f7f7f4";
  }

  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.error("Could not save the theme preference.", error);
    }
  }
}

updateTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    var nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    updateTheme(nextTheme, true);
  });
}

function closeNavigation(restoreFocus) {
  if (!hamburger || !navLinks) return;
  navLinks.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-label", "Open navigation menu");
  var icon = hamburger.querySelector("i");
  if (icon) {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
  if (restoreFocus) hamburger.focus();
}

if (hamburger && navLinks) {
  hamburger.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    var icon = hamburger.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-xmark", isOpen);
      icon.classList.toggle("fa-bars", !isOpen);
    }
  });

  navLinks.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeNavigation(false);
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navLinks && navLinks.classList.contains("open")) {
    closeNavigation(true);
  }
});

var roles = [
  "Web Developer",
  "Cybersecurity Learner",
  "Technology Educator",
  "Data Analyst",
  "Microsoft Excel Specialist"
];

if (typewriter) {
  var roleIndex = 0;
  var characterIndex = 0;
  var deleting = false;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    typewriter.textContent = roles[0];
  } else {
    function typeNextCharacter() {
      var role = roles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      typewriter.textContent = role.slice(0, characterIndex);

      var delay = deleting ? 42 : 78;
      if (!deleting && characterIndex === role.length) {
        deleting = true;
        delay = 1300;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }

      window.setTimeout(typeNextCharacter, delay);
    }

    window.setTimeout(typeNextCharacter, 350);
  }
}

function updateScrollControls() {
  var scrollPosition = window.scrollY || document.documentElement.scrollTop;
  if (navbar) navbar.classList.toggle("scrolled", scrollPosition > 24);
  if (backToTop) backToTop.classList.toggle("visible", scrollPosition > 400);
}

window.addEventListener("scroll", updateScrollControls, { passive: true });
updateScrollControls();

if (backToTop) {
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

var projectLightbox = document.getElementById("projectLightbox");
var lightboxImage = document.getElementById("lightboxImage");
var lightboxTitle = document.getElementById("lightboxTitle");
var lightboxImageScroll = document.getElementById("lightboxImageScroll");
var lightboxClose = document.getElementById("lightboxClose");

if (projectLightbox && lightboxImage && lightboxTitle && lightboxImageScroll && lightboxClose) {
  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("#egtamsGallery [data-lightbox-trigger], .sbs-case-study [data-lightbox-trigger]");
    if (!trigger) return;

    var image = trigger.querySelector("img");
    if (!image || !image.getAttribute("src")) return;

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || "Enlarged EGTAMS project screenshot";
    lightboxTitle.textContent = trigger.dataset.lightboxTitle || lightboxImage.alt;
    lightboxImageScroll.scrollTop = 0;
    projectLightbox.showModal();
  });

  lightboxClose.addEventListener("click", function () {
    projectLightbox.close();
  });

  projectLightbox.addEventListener("click", function (event) {
    if (event.target === projectLightbox) projectLightbox.close();
  });

  projectLightbox.addEventListener("close", function () {
    lightboxImageScroll.scrollTop = 0;
  });
}

window.addEventListener("resize", function () {
  if (window.innerWidth > 960) closeNavigation(false);
});
