(function () {
  document.addEventListener("DOMContentLoaded", initAboutSection);

  function initAboutSection() {
    const section = document.querySelector("#about");
    if (!section) return;

    const statNumbers = [...section.querySelectorAll(".stat_number[data-target]")];
    const revealTargets = [...section.querySelectorAll("[data-about-reveal]")];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setFinalValues = () => {
      statNumbers.forEach(number => {
        number.textContent = number.dataset.target;
      });
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setFinalValues();
      return;
    }

    section.classList.add("about-motion-ready");
    revealTargets.forEach((target, index) => {
      const delay = Math.min(index * 55, 330);
      target.style.setProperty("--about-reveal-delay", `${delay}ms`);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    revealTargets.forEach(target => revealObserver.observe(target));

    const statsRow = section.querySelector(".about_stats_row");
    if (!statsRow || !statNumbers.length) return;

    const statsObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      animateCounters(statNumbers);
    }, { threshold: 0.3 });

    statsObserver.observe(statsRow);
  }

  function animateCounters(numbers) {
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      numbers.forEach(number => {
        const target = Number(number.dataset.target);
        number.textContent = String(Math.round(target * easedProgress));
      });

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }
})();
