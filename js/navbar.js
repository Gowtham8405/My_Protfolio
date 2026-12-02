/* ==========================================================================
   PREMIUM NAVBAR INTERACTION CONTROLLER (GSAP TIMELINES & ACTIVE UNDERLINES)
   ========================================================================== */

(function () {
  let indicator = null;
  let menuList = null;
  let isNavClickScrolling = false;
  let scrollTimeout = null;
  let scrollDebounceTimeout = null;

  document.addEventListener("DOMContentLoaded", () => {
    menuList = document.querySelector("nav ul");
    initScrollNavbar();
    initActiveIndicator();
    initMobileMenu();
    initLogoScroll();
    initFontLoadWatcher();
  });

  /* ==========================================================================
     NAVBAR BACKGROUND TRANSITION ON SCROLL
     ========================================================================== */
  function initScrollNavbar() {
    const nav = document.getElementById("navbar");
    if (!nav) return;

    if (window.scrollY > 20) {
      nav.classList.add("scrolled");
    }

    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });

    // Recalculate active indicator coordinates when navbar padding transitions end
    nav.addEventListener("transitionend", (e) => {
      // ONLY trigger when the nav container itself transitions, 
      // preventing link color hover transitions from bubbling up and forcing updates
      if (e.target === nav) {
        realignActiveIndicator(false);
      }
    });
  }

  /* ==========================================================================
     SINGLE ACTIVE UNDERLINE INDICATOR MOVEMENT
     ========================================================================== */
  function initActiveIndicator() {
    if (!menuList) return;

    // Create and append the single active indicator line
    indicator = document.createElement("div");
    indicator.className = "nav-active-indicator";
    menuList.appendChild(indicator);

    const navLinks = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll("section[id]");

    // Setup IntersectionObserver for high-performance active navigation detection
    const observerOptions = {
      root: null, // Use browser viewport
      threshold: 0.6 // Detect when 60% of the section is visible in view
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // Only trigger active status changes when the section crosses our threshold
        if (entry.isIntersecting) {
          // If we are currently click-scrolling programmatically, block automatic updates
          if (isNavClickScrolling) return;

          const sectionId = entry.target.id;
          const activeLink = document.querySelector(`nav a[href="#${sectionId}"]`);
          
          if (activeLink) {
            // Synchronously toggle DOM classes and trigger indicator translation
            navLinks.forEach(a => a.classList.remove("active"));
            activeLink.classList.add("active");
            updateActiveIndicator(activeLink, false);
          }
        }
      });
    }, observerOptions);

    // Observe all page layout sections with IDs
    sections.forEach(sec => observer.observe(sec));

    // Initial position setup on page load
    setTimeout(() => {
      realignActiveIndicator(true); // Snaps indicator directly to active DOM element (Home) on load
    }, 200);

    // Bind click events on nav links
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        isNavClickScrolling = true;
        clearTimeout(scrollTimeout);

        // Remove active class from other items, only set active on clicked target instantly
        navLinks.forEach(a => a.classList.remove("active"));
        link.classList.add("active");

        // Animate the active indicator directly to the clicked link exactly once
        updateActiveIndicator(link, false);

        // Fallback safety timeout to release the lock in case scroll stops or scrollbar is used
        scrollTimeout = setTimeout(() => {
          isNavClickScrolling = false;
          realignActiveIndicator(false);
        }, 1200);
      });
    });

    // Window scroll listener used ONLY to release programmatic locks when smooth scrolling stops
    window.addEventListener("scroll", () => {
      if (isNavClickScrolling) {
        // Integrate directly with Lenis scroll completion if active
        if (window.lenis) {
          const isScrollStopped = !window.lenis.isScrolling || Math.abs(window.lenis.velocity) < 0.05;
          if (isScrollStopped) {
            isNavClickScrolling = false;
            realignActiveIndicator(false);
          }
        } else {
          // Native browser scrolling debounce fallback
          clearTimeout(scrollDebounceTimeout);
          scrollDebounceTimeout = setTimeout(() => {
            isNavClickScrolling = false;
            realignActiveIndicator(false);
          }, 150);
        }
      }
    });

    // Release programmatic scroll locks instantly when the user scrolls manually
    const userScrollEvents = ["wheel", "touchmove", "keydown"];
    userScrollEvents.forEach(event => {
      window.addEventListener(event, () => {
        if (isNavClickScrolling) {
          isNavClickScrolling = false;
          realignActiveIndicator(false);
        }
      }, { passive: true });
    });

    // Recalculate coordinates on viewport resize
    window.addEventListener("resize", () => {
      realignActiveIndicator(true); // Snap instantly on resize
    });

    // Recalculate coordinates on screen orientation shift
    window.addEventListener("orientationchange", () => {
      realignActiveIndicator(true); // Snap instantly on orientation shift
    });
  }

  // Centralized function to safely realign the active indicator
  function realignActiveIndicator(snapInstant = false) {
    const activeLink = document.querySelector("nav a.active");
    if (activeLink) {
      updateActiveIndicator(activeLink, snapInstant);
    }
  }

  // Calculate coordinates relative to menu container and animate indicator
  // Used as a single shared function for clicks, observer triggers, resizes, and loads
  function updateActiveIndicator(activeLink, snapInstant = false) {
    if (!indicator || !activeLink || !menuList) return;

    // Don't show indicator on mobile viewports
    if (window.innerWidth < 768) {
      gsap.set(indicator, { opacity: 0 });
      return;
    }

    // Prevent animation queue buildup and stop current tweens instantly
    gsap.killTweensOf(indicator);

    const linkRect = activeLink.getBoundingClientRect();
    const wrapperRect = menuList.getBoundingClientRect();

    // Calculate left translation coordinate inside parent
    const leftOffset = linkRect.left - wrapperRect.left + (menuList.scrollLeft || 0);
    const targetWidth = linkRect.width;

    if (snapInstant) {
      gsap.set(indicator, {
        x: leftOffset,
        width: targetWidth,
        opacity: 1
      });
    } else {
      gsap.to(indicator, {
        x: leftOffset,
        width: targetWidth,
        opacity: 1,
        duration: 0.3,
        ease: "power3.out"
      });
    }
  }

  /* ==========================================================================
     FONT LOADING REALIGNMENT WATCHER
     ========================================================================== */
  function initFontLoadWatcher() {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        // Re-align indicator once Google Fonts load and resize the characters
        realignActiveIndicator(true);
      });
    }
  }

  /* ==========================================================================
     MOBILE HAMBURGER MENU & FULL-SCREEN OVERLAY
     ========================================================================== */
  function initMobileMenu() {
    const hamburger = document.querySelector(".hamburger");
    const menu = document.getElementById("menu");
    const menuLinks = document.querySelectorAll("#menu li a");
    
    if (!hamburger || !menu) return;

    let isMenuOpen = false;

    function toggleMenu() {
      isMenuOpen = !isMenuOpen;
      hamburger.setAttribute("aria-expanded", String(isMenuOpen));
      hamburger.setAttribute(
        "aria-label",
        isMenuOpen ? "Close navigation menu" : "Open navigation menu"
      );

      if (isMenuOpen) {
        hamburger.classList.add("active");
        menu.classList.add("active");
        document.body.classList.add("nav-menu-open");

        if (typeof gsap !== "undefined") {
          gsap.fromTo(menuLinks, 
            { 
              y: -25, 
              opacity: 0 
            }, 
            { 
              y: 0, 
              opacity: 1, 
              duration: 0.5, 
              stagger: 0.08, 
              ease: "power2.out",
              delay: 0.15
            }
          );
        }
      } else {
        hamburger.classList.remove("active");
        menu.classList.remove("active");
        document.body.classList.remove("nav-menu-open");
      }
    }

    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    menuLinks.forEach(link => {
      link.addEventListener("click", () => {
        if (isMenuOpen) {
          toggleMenu();
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (isMenuOpen && !menu.contains(e.target) && !hamburger.contains(e.target)) {
        toggleMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isMenuOpen) {
        toggleMenu();
      }
    });
  }

  /* ==========================================================================
     LOGO SCROLL TO TOP
     ========================================================================== */
  function initLogoScroll() {
    const logo = document.querySelector(".logo");
    if (!logo) return;

    logo.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
})();
