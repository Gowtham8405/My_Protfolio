/* ==========================================================================
   PREMIUM ABOUT ME ANIMATION CONTROLLER (GSAP + SCROLLTRIGGER)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initAboutAnimations();
  });

  function initAboutAnimations() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".about_stat_box .stat_number").forEach(numEl => {
        numEl.textContent = numEl.dataset.target;
      });
      return;
    }

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);


    // 2. Section entrance reveal sequence timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 75%", // Starts animation when the section top is at 75% of viewport height
        once: true // Runs entrance sequence exactly once on first scroll reveal
      }
    });

    // Sequential fade & slide: wrapper image -> subtitle -> title -> paragraphs -> info grid -> statistics
    tl.fromTo(".about_img_wrapper",
      {
        opacity: 0,
        scale: 0.92,
        y: 40
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.0,
        ease: "power3.out"
      }
    )
    .fromTo(".about_subtitle",
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      },
      "-=0.75" // Overlaps animations to maintain sequence speed (under 1.2s total wait)
    )
    .fromTo(".about_title",
      {
        opacity: 0,
        y: 30
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out"
      },
      "-=0.55"
    )
    .fromTo(".about_paragraphs p",
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.14 // Staggers paragraphs sequentially
      },
      "-=0.45"
    )
    .fromTo(".about_info_card",
      {
        opacity: 0,
        y: 25
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08, // Staggers card reveal offsets
        ease: "power2.out"
      },
      "-=0.45"
    );

    // 3. Sequential Stat Box Reveal & Countup Animations
    const statBoxes = document.querySelectorAll(".about_stat_box");
    
    statBoxes.forEach((box, i) => {
      const numEl = box.querySelector(".stat_number");
      if (!numEl) return;

      const targetVal = parseInt(numEl.getAttribute("data-target"), 10);
      const counterObj = { value: 0 };

      // Fade up the box container
      tl.fromTo(box,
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
        i === 0 ? "-=0.3" : "-=0.4"
      );

      // Perform numeric count animation alongside the box reveal
      tl.to(counterObj,
        {
          value: targetVal,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            numEl.textContent = Math.floor(counterObj.value);
          }
        },
        "-=0.55"
      );
    });
  }
})();
