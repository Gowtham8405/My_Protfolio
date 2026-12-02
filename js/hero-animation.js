function initHeroAnimation() {
  startHeroRoleTyping();

  if (typeof gsap === "undefined") {
    console.warn("GSAP is not loaded. Skipping Hero reveal animation.");
    return;
  }

  const isMobile = window.innerWidth <= 900;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = [
    ".hero-kicker",
    ".hero-title-prefix",
    ".home_container .highlight",
    ".hero-profession",
    ".home_container .subline",
    ".hero-actions a",
    ".hero-socials a"
  ];

  if (prefersReducedMotion) {
    gsap.set(".nav_container, .home_page, .home_container, .home_container .img_div", {
      clearProps: "all",
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0
    });
    gsap.set(revealItems, { clearProps: "all", opacity: 1, scale: 1, x: 0, y: 0 });
    return;
  }

  gsap.set(".nav_container", { y: isMobile ? -18 : -32, opacity: 0 });
  gsap.set(".home_page", { opacity: 0 });
  gsap.set(".home_container", { scale: isMobile ? 1.01 : 1.025, opacity: 0 });
  gsap.set(".home_container .img_div", {
    scale: isMobile ? 0.97 : 0.93,
    y: isMobile ? 12 : 18,
    opacity: 0
  });
  gsap.set(revealItems, { y: isMobile ? 14 : 22, opacity: 0 });

  gsap.set(".home_page", { opacity: 1 });
  gsap.set(".home_container", { opacity: 1 });

  const timeline = gsap.timeline({
    onComplete: () => startInfiniteAnimations(isMobile)
  });

  timeline
    .to(".nav_container", {
      y: 0,
      opacity: 1,
      duration: 0.38,
      ease: "power2.out",
      clearProps: "transform,opacity"
    })
    .to(".home_container", {
      scale: 1,
      duration: 0.42,
      ease: "power2.out",
      clearProps: "scale,opacity"
    }, "-=0.28")
    .to(".home_container .img_div", {
      scale: 1,
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.3")
    .to(".hero-title-prefix, .home_container .highlight", {
      y: 0,
      opacity: 1,
      duration: 0.48,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform,opacity"
    }, "-=0.18")
    .to(".hero-profession, .home_container .subline", {
      y: 0,
      opacity: 1,
      duration: 0.42,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.2")
    .to(".hero-actions a", {
      y: 0,
      opacity: 1,
      duration: 0.38,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.16")
    .to(".hero-socials a", {
      y: 0,
      opacity: 1,
      duration: 0.32,
      stagger: 0.035,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.12");
}

function startInfiniteAnimations(isMobile = false) {
  if (typeof gsap === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (isMobile) {
    gsap.to(".home_container .img_div", {
      y: -3,
      duration: 3.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });
  }
}

let heroRoleTypingStarted = false;
let heroRoleTypingTimer = null;

function startHeroRoleTyping() {
  const roleElement = document.querySelector(".hero-typing-text");
  const roles = ["Python Developer", "Full Stack Developer", "Django Developer"];

  if (!roleElement || heroRoleTypingStarted) {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    roleElement.textContent = roles[0];
    return;
  }

  heroRoleTypingStarted = true;
  let roleIndex = 0;
  let typedRole = "";
  roleElement.textContent = typedRole;

  function schedule(nextStep, delay) {
    if (heroRoleTypingTimer !== null) {
      window.clearTimeout(heroRoleTypingTimer);
    }

    heroRoleTypingTimer = window.setTimeout(() => {
      heroRoleTypingTimer = null;
      if (heroRoleTypingStarted) nextStep();
    }, delay);
  }

  function typeNextCharacter() {
    const role = roles[roleIndex];
    typedRole = role.slice(0, typedRole.length + 1);
    roleElement.textContent = typedRole;

    if (typedRole === role) {
      schedule(deleteNextCharacter, 1100);
      return;
    }

    schedule(typeNextCharacter, 58);
  }

  function deleteNextCharacter() {
    typedRole = typedRole.slice(0, -1);
    roleElement.textContent = typedRole;

    if (typedRole.length === 0) {
      roleIndex = (roleIndex + 1) % roles.length;
      schedule(typeNextCharacter, 160);
      return;
    }

    schedule(deleteNextCharacter, 32);
  }

  function stopTyping() {
    if (heroRoleTypingTimer !== null) {
      window.clearTimeout(heroRoleTypingTimer);
    }

    heroRoleTypingTimer = null;
    heroRoleTypingStarted = false;
    window.addEventListener("pageshow", startHeroRoleTyping, { once: true });
  }

  window.addEventListener("pagehide", stopTyping, { once: true });
  schedule(typeNextCharacter, 350);
}
