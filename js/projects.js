/* ==========================================================================
   PREMIUM FEATURED PROJECTS CONTROLLER (GSAP + SCROLLTRIGGER + CHIP FILTERS)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initProjectsSection();
  });

  function initProjectsSection() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    if (!prefersReducedMotion) {
      // 1. Entrance timeline reveal on viewport scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects",
          start: "top 75%", // Triggers timeline when section top reaches 75% of viewport height
          once: true // Runs entrance reveal exactly once
        }
      });

      // Sequential fade & slide: subtitle -> main title -> description -> filter bar -> project cards
      tl.fromTo(".projects_subtitle",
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
      .fromTo(".projects_main_title",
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
      .fromTo(".projects_desc",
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
      .fromTo(".projects_filter_bar",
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
      )
      .fromTo(".project_card",
        {
          opacity: 0,
          y: 35
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08, // Staggered cards entrance
          ease: "power3.out",
          clearProps: "transform"
        },
        "-=0.35"
      );
    }

    // 2. High-performance, animated filter chips logic
    const filterChips = document.querySelectorAll(".filter_chip");
    const projectCards = document.querySelectorAll(".project_card");
    const projectGroups = document.querySelectorAll(".projects_group");

    filterChips.forEach(chip => {
      chip.addEventListener("click", () => {
        if (chip.classList.contains("active")) return;

        const filterVal = chip.getAttribute("data-filter");

        // Swap active chip states
        filterChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");

        // Stop any in-flight card filter tweens before starting the next transition
        gsap.killTweensOf(projectCards);

        // Animation transition
        const cardsToHide = [];
        const cardsToShow = [];

        projectCards.forEach(card => {
          const categories = (card.getAttribute("data-categories") || "").split(" ");
          
          if (filterVal === "all" || categories.includes(filterVal)) {
            cardsToShow.push(card);
          } else {
            cardsToHide.push(card);
          }
        });

        // Step 1: Fade out non-matching cards smoothly
        if (cardsToHide.length > 0) {
          if (prefersReducedMotion) {
            cardsToHide.forEach(card => card.style.display = "none");
            revealMatchingCards(cardsToShow);
            return;
          }

          gsap.to(cardsToHide, {
            opacity: 0,
            y: 8,
            duration: 0.22,
            ease: "power2.in",
            overwrite: "auto",
            onComplete: () => {
              cardsToHide.forEach(card => card.style.display = "none");
              // Step 2: Fade in matching cards
              revealMatchingCards(cardsToShow);
            }
          });
        } else {
          // If no cards need to hide, instantly reveal matching cards
          revealMatchingCards(cardsToShow);
        }
      });
    });

    function syncGroupVisibility(cardsToShow) {
      const showSet = new Set(cardsToShow);
      projectGroups.forEach(group => {
        const hasVisibleCard = Array.from(group.querySelectorAll(".project_card"))
          .some(card => showSet.has(card));
        group.classList.toggle("is-hidden", !hasVisibleCard);
      });
    }

    function revealMatchingCards(cardsToShow) {
      cardsToShow.forEach(card => {
        card.style.display = "";
      });
      syncGroupVisibility(cardsToShow);

      if (prefersReducedMotion) return;

      gsap.fromTo(cardsToShow,
        {
          opacity: 0,
          y: 12
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform",
          overwrite: "auto",
          onComplete: () => {
            // Force refresh ScrollTrigger to update active positions after list collapses/extends
            ScrollTrigger.refresh();
          }
        }
      );
    }
  }
})();
