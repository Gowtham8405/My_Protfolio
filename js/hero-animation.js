function initHeroAnimation() {
  if (typeof gsap === "undefined") {
    console.warn("GSAP is not loaded. Skipping Hero reveal animation.");
    return;
  }

  startHeroRoleTyping();

  const isMobile = window.innerWidth < 768;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = [
    ".hero-kicker",
    ".hero-availability",
    ".hero-title-prefix",
    ".home_container .highlight",
    ".hero-profession",
    ".home_container .subline",
    ".hero-actions a",
    ".hero-socials a",
    ".hero-tech-stack i"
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
  gsap.set(".home_container .img_div", { scale: isMobile ? 0.97 : 0.93, opacity: 0 });
  gsap.set(revealItems, { y: isMobile ? 14 : 22, opacity: 0 });
  gsap.set(".hero-tech-stack i", { scale: 0.8, opacity: 0 });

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
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.3")
    .to(".hero-availability", {
      y: 0,
      opacity: 1,
      duration: 0.34,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.38")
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
    .to(".hero-socials a, .hero-tech-stack i", {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 0.32,
      stagger: 0.035,
      ease: "power2.out",
      clearProps: "transform,opacity"
    }, "-=0.12");
}

function startInfiniteAnimations(isMobile = false) {
  startHeroRoleTyping();

  if (typeof gsap === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  gsap.to(".home_container .img_div", {
    y: isMobile ? -3 : -5,
    duration: isMobile ? 3.8 : 3.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
}

let heroRoleTypingStarted = false;

function startHeroRoleTyping() {
  const roleElement = document.querySelector(".hero-typing-text");
  const roles = ["Python Full Stack Developer", "Django Developer", "Full Stack Developer"];

  if (
    heroRoleTypingStarted ||
    !roleElement ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  heroRoleTypingStarted = true;
  let roleIndex = 0;
  let typedRole = roles[roleIndex];
  let isTyping = false;

  function updateRole() {
    const role = roles[roleIndex];

    if (isTyping) {
      typedRole = role.slice(0, typedRole.length + 1);
      roleElement.textContent = typedRole;

      if (typedRole === role) {
        isTyping = false;
        window.setTimeout(updateRole, 2600);
        return;
      }

      window.setTimeout(updateRole, 66);
      return;
    }

    typedRole = typedRole.slice(0, -1);
    roleElement.textContent = typedRole;

    if (typedRole.length === 0) {
      roleIndex = (roleIndex + 1) % roles.length;
      isTyping = true;
      window.setTimeout(updateRole, 120);
      return;
    }

    window.setTimeout(updateRole, 30);
  }

  window.setTimeout(updateRole, 1500);
}
