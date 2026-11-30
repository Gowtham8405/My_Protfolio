/* ==========================================================================
   PREMIUM CTA CONTROLLER (GSAP + SCROLLTRIGGER STAGGERS)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initCtaSection();
  });

  function initCtaSection() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Entrance timeline reveal on viewport scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#cta",
        start: "top 80%", // Triggers timeline when section top reaches 80% of viewport height
        once: true // Runs entrance reveal exactly once
      }
    });

    // Sequential fade & slide: subtitle -> main title -> description -> action buttons
    tl.fromTo(".cta_subtitle",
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
    .fromTo(".cta_title",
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
    .fromTo(".cta_desc",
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
    .fromTo(".cta_actions",
      {
        opacity: 0,
        y: 15
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      },
      "-=0.35"
    );
  }
})();
