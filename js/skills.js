/* ==========================================================================
   PREMIUM SKILLS ANIMATION CONTROLLER (GSAP + SCROLLTRIGGER)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initSkillsAnimations();
  });

  function initSkillsAnimations() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Entrance reveal sequence timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#skills",
        start: "top 75%", // Starts animation when the section top reaches 75% of viewport height
        once: true // Runs entrance sequence exactly once on first scroll reveal
      }
    });

    // 1. Header fade up
    tl.fromTo(".skills_subtitle",
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out"
      }
    )
    .fromTo(".skills_main_title",
      {
        opacity: 0,
        y: 25
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out"
      },
      "-=0.45"
    )
    .fromTo(".skills_desc",
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out"
      },
      "-=0.45"
    );

    // 2. Sequential category & card staggers
    const categories = document.querySelectorAll(".skills_category_block");

    categories.forEach((catBlock, index) => {
      const catTitle = catBlock.querySelector(".category_title");
      const techCards = catBlock.querySelectorAll(".tech_card");

      // Animate category header
      tl.fromTo(catTitle,
        {
          opacity: 0,
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out"
        },
        index === 0 ? "-=0.3" : "-=0.35"
      );

      // Stagger animate tech cards inside category
      if (techCards.length > 0) {
        tl.fromTo(techCards,
          {
            opacity: 0,
            y: 25
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.06, // Fast staggered reveal for smooth UI entry
            ease: "power3.out"
          },
          "-=0.3"
        );
      }
    });
  }
})();
