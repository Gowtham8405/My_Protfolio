/* ==========================================================================
   PREMIUM SERVICES CONTROLLER (GSAP + SCROLLTRIGGER STAGGERS)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initServicesSection();
  });

  function initServicesSection() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Entrance timeline reveal on viewport scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#services",
        start: "top 75%", // Triggers timeline when section top reaches 75% of viewport height
        once: true // Runs entrance reveal exactly once
      }
    });

    // Sequential fade & slide: subtitle -> main title -> description -> serv cards stagger
    tl.fromTo(".serv_subtitle",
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
    .fromTo(".serv_main_title",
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
    .fromTo(".serv_desc",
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
    .fromTo(".serv_card",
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
