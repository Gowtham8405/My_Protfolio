/* ==========================================================================
   PREMIUM CONTACT CONTROLLER (GSAP + SCROLLTRIGGER + VALIDATION DISPATCH)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initContactSection();
  });

  function initContactSection() {
    // 1. Entrance timeline reveals on viewport scroll
    if (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      typeof gsap !== "undefined" &&
      typeof ScrollTrigger !== "undefined"
    ) {
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top 75%", // Triggers timeline when section top reaches 75% of viewport height
          once: true // Runs entrance reveal exactly once
        }
      });

      // Sequential fade & slide: subtitle -> main title -> description -> panel cols -> map wrapper
      tl.fromTo(".contact_section_subtitle",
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
      .fromTo(".contact_section_main_title",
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
      .fromTo(".contact_section_desc",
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
      .fromTo(".contact_card_info",
        {
          opacity: 0,
          y: 35
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out"
        },
        "-=0.35"
      )
      .fromTo(".contact_form_panel",
        {
          opacity: 0,
          y: 35
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out"
        },
        "-=0.65" // Overlaps with left card animation
      )
      .fromTo(".contact_map_wrap",
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out"
        },
        "-=0.45"
      );
    }

    // 2. Premium Mail Dispatch Validation Handler
    const contactForm = document.getElementById("portfolioContactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameVal = document.getElementById("contact_name").value.trim();
        const emailVal = document.getElementById("contact_email").value.trim();
        const subjectVal = document.getElementById("contact_subject").value.trim();
        const messageVal = document.getElementById("contact_message").value.trim();

        if (!nameVal || !emailVal || !subjectVal || !messageVal) {
          alert("Please fill in all the fields before submitting.");
          return;
        }

        // Email validation checks
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
          alert("Please provide a valid email address.");
          return;
        }

        // Prepare email mailto parameters
        const mailSubject = encodeURIComponent(subjectVal);
        const mailBody = encodeURIComponent(
          `Hi Gowtham,\n\nYou have received a new message from your portfolio contact form:\n\n` +
          `Name: ${nameVal}\n` +
          `Email: ${emailVal}\n\n` +
          `Message:\n${messageVal}`
        );

        // Dispatch client window location client redirect
        window.location.href = `mailto:gowtham84005@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      });
    }
  }
})();
