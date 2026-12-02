/* ==========================================================================
   CINEMATIC INTRO LOADER LOGIC (POLISHED & PERFORMANCE-OPTIMIZED)
   ========================================================================== */

(function () {
  // 1. EARLY SESSION STORAGE CHECK (Prevents FOUC/Flashes on page refreshes)
  const isIntroPlayed = sessionStorage.getItem("portfolio-intro-played");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isIntroPlayed === "true") {
    document.documentElement.classList.add("intro-skipped");
    document.addEventListener("DOMContentLoaded", () => {
      document.body.classList.add("intro-skipped");
      const loader = document.getElementById("intro-loader");
      if (loader) loader.remove();
      // Initialize Lenis scroll immediately
      initLenis();
      if (typeof initHeroAnimation === "function") {
        initHeroAnimation();
      } else if (typeof startHeroRoleTyping === "function") {
        startHeroRoleTyping();
      }
    });
    return;
  }

  // Active state - lock scroll and hide portfolio contents
  document.documentElement.classList.add("intro-active");
  document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("intro-active");
  });

  // 2. TIMELINE ORCHESTRATION ON WINDOW LOAD
  window.addEventListener("load", () => {
    if (typeof gsap === "undefined" || typeof SplitType === "undefined") {
      console.warn("GSAP or SplitType CDN failed to load. Bypassing intro loader.");
      completeLoaderInstant();
      return;
    }

    if (prefersReducedMotion) {
      playReducedMotionLoader();
    } else {
      playCinematicLoader();
    }
  });

  /* ==========================================================================
     CINEMATIC INTRO SEQUENCE
     ========================================================================== */
  function playCinematicLoader() {
    const loaderOverlay = document.getElementById("intro-loader");
    const path = document.querySelector(".logo-path");
    
    if (!path) {
      completeLoaderInstant();
      return;
    }

    const isMobile = window.innerWidth < 768;

    // Set initial path coordinates for perfect stroke animation
    const pathLength = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
      fillOpacity: 0
    });

    // Create the master timeline
    const tl = gsap.timeline({
      onComplete: finishAndReveal
    });

    // Step 1: SVG Logo Draw (1.0 sec)
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 1.0,
      ease: "power2.inOut"
    });

    // Step 2: SVG Logo Gradient Fill (0.5 sec) + glow backdrop fade-in
    tl.to(path, {
      fill: "url(#logo-fill-grad)",
      fillOpacity: 1,
      duration: 0.5,
      ease: "power1.out"
    }, "-=0.3")
    .to(".logo-glow", {
      opacity: 0.5,
      scale: 1.0,
      duration: 0.5,
      ease: "power2.out"
    }, "<");

    // Logo Glow Soft Pulse (1-2 times only)
    tl.to(".logo-glow", {
      opacity: 0.8,
      scale: 1.18,
      duration: 0.3,
      yoyo: true,
      repeat: 1,
      ease: "power1.inOut"
    }, "-=0.1");

    // Step 3: Name Reveal (0.8 sec total, letter-by-letter fade-up + blur-to-sharp)
    const titleSplit = new SplitType("#loaderTitle", { types: "chars" });
    
    // Disable blur filter on mobile to maintain 60 FPS
    const titleBlur = isMobile ? "none" : "blur(12px)";
    gsap.set(titleSplit.chars, { 
      y: 20, 
      opacity: 0, 
      filter: titleBlur 
    });

    tl.to(titleSplit.chars, {
      y: 0,
      opacity: 1,
      filter: "none",
      duration: 0.8,
      stagger: 0.06,
      ease: "power3.out"
    }, "-=0.55");

    // Step 4: Subtitles Reveal (0.5 sec each line)
    tl.to(".loader-subtitle-1", {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.7")
    .to(".loader-subtitle-2", {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.4");

    // Step 5: Loading Progress wrapper reveal + milestones sweep (1.2 sec total)
    tl.to(".loader-progress-wrap", {
      y: 0,
      opacity: 1,
      duration: 0.3,
      ease: "power2.out"
    }, "-=0.5");

    const progressVal = { value: 0 };
    const steps = [0, 12, 28, 46, 67, 81, 94, 100];
    const progressText = document.getElementById("loaderProgressText");
    const progressFill = document.getElementById("loaderProgressFill");

    const progressTimeline = gsap.timeline();
    steps.forEach((targetVal, index) => {
      if (index === 0) return;
      const prevVal = steps[index - 1];
      const diff = targetVal - prevVal;
      const stepDuration = (diff / 100) * 1.2;

      progressTimeline.to(progressVal, {
        value: targetVal,
        duration: stepDuration,
        ease: "power1.inOut",
        onUpdate: () => {
          const currentPercent = Math.floor(progressVal.value);
          if (progressText) progressText.textContent = `${currentPercent}%`;
          if (progressFill) progressFill.style.width = `${currentPercent}%`;
        }
      });
    });

    tl.add(progressTimeline, "-=0.4");

    // Step 6: Loader Exit Transition
    // Bypassing filter/shadow glow operations on mobile to avoid CPU hangs
    const outroGlow = isMobile ? "none" : "drop-shadow(0 0 25px rgba(37, 99, 235, 0.75))";
    const outroBlur = isMobile ? "none" : "blur(20px)";

    tl.to(".loader-logo-wrap", {
      scale: 1.12,
      filter: outroGlow,
      duration: 0.5,
      ease: "power2.out"
    }, "+=0.1");

    tl.to(loaderOverlay, {
      backdropFilter: outroBlur,
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut"
    }, "-=0.2");
  }

  /* ==========================================================================
     REDUCED MOTION ACCESSIBILITY ANIMATION
     ========================================================================== */
  function playReducedMotionLoader() {
    const loaderOverlay = document.getElementById("intro-loader");
    const path = document.querySelector(".logo-path");

    gsap.set(path, { strokeDashoffset: 0, fill: "url(#logo-fill-grad)", fillOpacity: 1 });
    gsap.set(".loader-subtitle, .loader-progress-wrap, .logo-glow", { opacity: 1, y: 0, scale: 1 });

    const progressObj = { value: 0 };
    const progressText = document.getElementById("loaderProgressText");
    const progressFill = document.getElementById("loaderProgressFill");

    const tl = gsap.timeline({
      onComplete: finishAndReveal
    });

    tl.to(progressObj, {
      value: 100,
      duration: 1.2,
      ease: "none",
      onUpdate: () => {
        const percent = Math.floor(progressObj.value);
        if (progressText) progressText.textContent = `${percent}%`;
        if (progressFill) progressFill.style.width = `${percent}%`;
      }
    });

    tl.to(loaderOverlay, {
      opacity: 0,
      duration: 0.5,
      ease: "power1.inOut"
    });
  }

  /* ==========================================================================
     TRANSITION END & PORTFOLIO REVEAL
     ========================================================================== */
  function finishAndReveal() {
    const loader = document.getElementById("intro-loader");
    if (loader) loader.remove();

    // Set initial layout blocks on parent containers to prevent FOUC flash
    gsap.set(".nav_container", { y: -50, opacity: 0 });
    gsap.set(".home_container", { opacity: 0 });

    // Release scroll controls
    document.body.classList.remove("intro-active");
    document.documentElement.classList.remove("intro-active");
    document.body.classList.add("intro-complete");
    document.documentElement.classList.add("intro-complete");

    // Lock session state
    sessionStorage.setItem("portfolio-intro-played", "true");

    // Initialize smooth scrolling
    initLenis();

    // Run polished hero reveal animation
    if (typeof initHeroAnimation === "function") {
      initHeroAnimation();
    } else {
      revealPortfolio(); // Fallback if script is missing
    }
  }

  function completeLoaderInstant() {
    const loader = document.getElementById("intro-loader");
    if (loader) loader.remove();
    document.body.classList.remove("intro-active");
    document.documentElement.classList.remove("intro-active");
    document.body.classList.add("intro-skipped");
    document.documentElement.classList.add("intro-skipped");
    sessionStorage.setItem("portfolio-intro-played", "true");
    initLenis();

    if (typeof initHeroAnimation === "function") {
      initHeroAnimation();
    } else if (typeof startHeroRoleTyping === "function") {
      startHeroRoleTyping();
    }
  }

  function revealPortfolio() {
    const revealTl = gsap.timeline();

    revealTl
      .to(".nav_container", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
      })
      .to(".home_container .img_div", {
        scale: 1,
        opacity: 1,
        duration: 1.0,
        ease: "power4.out"
      }, "-=0.6")
      .to(".home_container h1", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.7")
      .to(".home_container .subline", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.6")
      .to(".home_container .say_hello_btn", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.5");
  }

  /* ==========================================================================
     LENIS SMOOTH SCROLLING CONTROLLER
     ========================================================================== */
  function initLenis() {
    if (window.lenis || typeof Lenis === "undefined") return;

    window.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Luxurious cubic bezier decel
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      infinite: false
    });

    function raf(time) {
      if (window.lenis) window.lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    if (typeof ScrollTrigger !== "undefined" && window.lenis) {
      window.lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        if (window.lenis) window.lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }
})();
