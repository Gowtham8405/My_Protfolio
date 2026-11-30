/* ==========================================================================
   PREMIUM FOOTER CONTROLLER (GSAP + SCROLLTRIGGER + BACK TO TOP ACTION)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initFooterSection();
    initBackToTopButton();
  });

  function initFooterSection() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Entrance timeline reveal on viewport scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".portfolio_footer",
        start: "top 95%", // Triggers timeline when footer top reaches 95% of viewport height
        once: true // Runs entrance reveal exactly once
      }
    });

    // Sequential fade & slide staggers: column items -> bottom bar elements
    tl.fromTo(".portfolio_footer",
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      }
    )
    .fromTo([".footer_logo_wrap", ".footer_brand_sub", ".footer_brand_desc"],
      {
        opacity: 0,
        y: 15
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out"
      },
      "-=0.35"
    )
    .fromTo(".footer_links_list li",
      {
        opacity: 0,
        y: 10
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out"
      },
      "-=0.45"
    )
    .fromTo(".footer_social_btn",
      {
        opacity: 0,
        scale: 0.85,
        y: 10
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out"
      },
      "-=0.35"
    )
    .fromTo(".footer_bottom_bar",
      {
        opacity: 0,
        y: 15
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      },
      "-=0.25"
    );
  }

  function initBackToTopButton() {
    const backToTopBtn = document.getElementById("backToTop");
    if (!backToTopBtn) return;

    // Listen to scroll to display/hide floating button
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add("show");
      } else {
        backToTopBtn.classList.remove("show");
      }
    });

    // Scroll to top programmatic click handler
    backToTopBtn.addEventListener("click", () => {
      // Check if global Lenis smooth scrolling instance is active
      if (window.lenis) {
        window.lenis.scrollTo(0, {
          duration: 1.2,
          immediate: false
        });
      } else {
        // Fallback default native browser scroll
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
    });
  }
})();
