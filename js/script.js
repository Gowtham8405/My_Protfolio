
/* ================= DARK MODE ================= */
const toggle = document.getElementById("themeToggle");
const icon = toggle?.querySelector("i");

if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      icon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "dark");
      toggle.setAttribute("aria-pressed", "true");
      toggle.setAttribute("aria-label", "Switch to light theme");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "light");
      toggle.setAttribute("aria-pressed", "false");
      toggle.setAttribute("aria-label", "Switch to dark theme");
    }
  });

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    icon.classList.replace("fa-moon", "fa-sun");
    toggle.setAttribute("aria-pressed", "true");
    toggle.setAttribute("aria-label", "Switch to light theme");
  }
}

/* ================= LOADER ================= */
// Old loader removed. Cinematic loader is now configured in intro-loader.js.

/* ================= MOBILE MENU (MIGRATED TO NAVBAR.JS) =================
const hamburger = document.querySelector(".hamburger");
const menu = document.getElementById("menu");
const menuLinks = document.querySelectorAll("#menu li a");

function toggleMenu(e) {
  e?.stopPropagation();
  hamburger.classList.toggle("active");
  menu.classList.toggle("active");

  menuLinks.forEach((link, i) => {
    setTimeout(() => link.classList.toggle("show"), i * 80);
  });
}

hamburger?.addEventListener("click", toggleMenu);

menuLinks.forEach(link => {
  link.addEventListener("click", closeMenu);
});

function closeMenu() {
  hamburger.classList.remove("active");
  menu.classList.remove("active");
  menuLinks.forEach(l => l.classList.remove("show"));
}

document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 768 &&
    menu?.classList.contains("active") &&
    !menu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMenu();
  }
});
======================================================================== */

/* ================= SCROLL REVEAL + SKILLS ================= */
const reveals = document.querySelectorAll(".scroll-reveal");

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");

      entry.target.querySelectorAll(".skill_bar_fill").forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width;
        }, i * 400);
      });
    }
  });
}, { threshold: 0.25 });

reveals.forEach(el => revealObs.observe(el));

const sectionRevealTargets = document.querySelectorAll(
  "#about, #skills, #projects, #services, #contact"
);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  sectionRevealTargets.forEach(section => {
    section.classList.add("section-reveal", "section-revealed");
  });
} else {
  sectionRevealTargets.forEach(section => section.classList.add("section-reveal"));

  const sectionRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -48px 0px"
  });

  sectionRevealTargets.forEach(section => sectionRevealObserver.observe(section));
}

/* ================= FADEUP QUEUE ================= */
const fadeItems = [...document.querySelectorAll(".fadeUp")];
const centerLine = document.querySelector(".center_line");

let idx = 0;
let running = false;

const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      centerLine?.classList.add("show");
      runFade();
    }
  });
}, { threshold: 0.3 });

fadeItems.forEach(i => fadeObs.observe(i));

function runFade() {
  if (running || idx >= fadeItems.length) return;
  running = true;

  fadeItems[idx].classList.add("show");
  fadeObs.unobserve(fadeItems[idx]);

  setTimeout(() => {
    idx++;
    running = false;
    runFade();
  }, 160);
}

/* ================= NAV ACTIVE (MIGRATED TO NAVBAR.JS) =================
const sections = document.querySelectorAll("section[id]");
const navA = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 150) current = sec.id;
  });

  navA.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});
======================================================================== */

