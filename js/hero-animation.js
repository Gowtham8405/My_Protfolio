/* ==========================================================================
   PREMIUM HERO REVEAL ANIMATION CONTROLLER (HIGH-PERFORMANCE & OPTIMIZED)
   ========================================================================== */

function initHeroAnimation() {
  if (typeof gsap === "undefined") {
    console.warn("GSAP is not loaded. Skipping Hero reveal animation.");
    return;
  }

  // 1. CALCULATE DYNAMIC RESPONSIVE METRICS
  const width = window.innerWidth;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 992;

  // Reduced translation distances for layout-safe shifts
  const headingY = isMobile ? 15 : (isTablet ? 30 : 40);
  const subtitleY = isMobile ? 12 : (isTablet ? 20 : 25);
  const buttonY = isMobile ? 12 : (isTablet ? 20 : 25);
  const navbarY = isMobile ? -20 : -40;

  // Scale multipliers
  const containerScale = isMobile ? 1.02 : 1.04;
  const imageScale = isMobile ? 0.96 : 0.92;

  // 2. SET INITIAL STATES FOR REVEAL TIMELINE (Transforms and Opacities only)
  // No blur filters or heavy box-shadow drop glows are set to guarantee 60 FPS
  gsap.set(".nav_container", { 
    y: navbarY, 
    opacity: 0 
  });
  
  gsap.set(".home_page", { 
    opacity: 0 
  });

  gsap.set(".home_container", { 
    scale: containerScale, 
    opacity: 0 
  });
  
  gsap.set(".home_container .img_div", { 
    scale: imageScale, 
    opacity: 0
  });

  gsap.set(".hero-title-prefix", {
    y: headingY,
    opacity: 0
  });

  gsap.set(".home_container .highlight", {
    y: headingY,
    opacity: 0
  });

  gsap.set(".home_container .subline", {
    y: subtitleY,
    opacity: 0
  });

  gsap.set(".home_container .say_hello_btn", { 
    y: buttonY, 
    opacity: 0 
  });

  gsap.set(".hero-tech-stack i", { 
    scale: 0.7, 
    opacity: 0 
  });

  gsap.set(".scroll-indicator", { 
    y: 15, 
    opacity: 0 
  });

  // Make parent containers visible
  gsap.set(".home_page", { opacity: 1 });
  gsap.set(".home_container", { opacity: 1 });

  // 3. REVEAL TIMELINE SEQUENCE
  // The entire timeline runs in 1.2 seconds, well under the 1.8-second threshold
  const tl = gsap.timeline({
    onComplete: () => {
      startInfiniteAnimations(isMobile);
    }
  });

  // Step 1: Navbar (0.4s duration, Fade Down)
  tl.to(".nav_container", {
    y: 0,
    opacity: 1,
    duration: 0.4,
    ease: "power2.out",
    clearProps: "transform,opacity"
  })

  // Step 2: Hero Container (0.4s duration, Scale 1.04 -> 1.0)
  .to(".home_container", {
    scale: 1.0,
    duration: 0.4,
    ease: "power2.out",
    clearProps: "scale,opacity"
  }, "-=0.3")

  // Step 3: Hero Image (0.5s duration, Scale 0.92 -> 1.0, Fade In)
  .to(".home_container .img_div", {
    scale: 1.0,
    opacity: 1,
    duration: 0.5,
    ease: "power2.out",
    clearProps: "transform,opacity"
  }, "-=0.3")

  // Step 4a: Heading Prefix - "Hello, I'm" (0.5s duration)
  .to(".hero-title-prefix", {
    y: 0,
    opacity: 1,
    duration: 0.5,
    ease: "power2.out",
    clearProps: "transform,opacity"
  }, "-=0.4")

  // Step 4b: Heading Highlight - "Gowtham M" (0.5s duration, overlaps prefix by 0.35s)
  .to(".home_container .highlight", {
    y: 0,
    opacity: 1,
    duration: 0.5,
    ease: "power2.out",
    clearProps: "transform,opacity"
  }, "-=0.35")

  // Step 5 & 6: Subtitle/Description block (0.4s duration, overlaps name by 0.35s)
  .to(".home_container .subline", {
    y: 0,
    opacity: 1,
    duration: 0.4,
    ease: "power2.out",
    clearProps: "transform,opacity"
  }, "-=0.35")

  // Step 7: CTA Buttons (0.4s duration, overlaps description by 0.25s)
  .to(".home_container .say_hello_btn", {
    y: 0,
    opacity: 1,
    duration: 0.4,
    ease: "power2.out",
    clearProps: "transform,opacity"
  }, "-=0.25")

  // Step 8: Tech Stack Icons (0.4s duration, overlaps buttons by 0.3s)
  .to(".hero-tech-stack i", {
    scale: 1,
    opacity: 1,
    duration: 0.4,
    stagger: 0.05,
    ease: "power2.out",
    clearProps: "transform,opacity"
  }, "-=0.3")

  // Step 9: Scroll Indicator (0.3s duration, overlaps icons by 0.3s)
  .to(".scroll-indicator", {
    y: 0,
    opacity: 1,
    duration: 0.3,
    ease: "power2.out",
    clearProps: "opacity"
  }, "-=0.3");
}

/* ==========================================================================
   INFINITE SECONDARY AMBIENT MOTIONS
   ========================================================================== */
function startInfiniteAnimations(isMobile = false) {
  const floatDistance = isMobile ? -3 : -6;
  const floatDuration = isMobile ? 3.5 : 3.0;

  // 1. Subtle Hero Image Floating Animation (smooth, linear sine loops)
  gsap.to(".home_container .img_div", {
    y: floatDistance,
    duration: floatDuration,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });

  // 2. Scroll Indicator Mouse-Wheel infinite scroll effect
  gsap.to(".scroll-indicator .mouse-icon .wheel", {
    y: isMobile ? 4 : 6,
    opacity: 0,
    duration: 1.6,
    ease: "power1.inOut",
    repeat: -1
  });

  // 3. Scroll Indicator overall hover floating
  gsap.to(".scroll-indicator", {
    y: isMobile ? -2 : -4,
    duration: 2.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
}
