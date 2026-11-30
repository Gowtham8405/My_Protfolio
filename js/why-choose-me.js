/* ==========================================================================
   PREMIUM WHY CHOOSE ME CONTROLLER (GSAP + SCROLLTRIGGER STAGGERS)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initWhyChooseMeSection();
  });

  function initWhyChooseMeSection() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Entrance timeline reveal on viewport scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#why-choose-me",
        start: "top 75%", // Triggers timeline when section top reaches 75% of viewport height
        once: true // Runs entrance reveal exactly once
      }
    });

    // Sequential fade & slide: subtitle -> main title -> description -> why cards stagger
    tl.fromTo(".why_subtitle",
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
    .fromTo(".why_main_title",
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
    .fromTo(".why_desc",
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
    )
    .fromTo(".why_card",
      {
        opacity: 0,
        y: 35
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08, // Staggered cards entrance
        ease: "power3.out"
      },
      "-=0.35"
    );
  }
})();
