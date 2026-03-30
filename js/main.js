document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const navCollapseElement = document.querySelector("#primaryNav");
  const navLinks = document.querySelectorAll("#primaryNav .nav-link");
  const revealItems = document.querySelectorAll(".reveal");

  const syncNavbar = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 32);
  };

  syncNavbar();
  window.addEventListener("scroll", syncNavbar, { passive: true });

  // Collapse the mobile menu after a navigation item is selected.
  if (navCollapseElement && window.bootstrap) {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const collapseInstance =
          window.bootstrap.Collapse.getInstance(navCollapseElement);

        if (collapseInstance) {
          collapseInstance.hide();
        }
      });
    });
  }

  // Reveal content sections as they enter the viewport.
  if (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "IntersectionObserver" in window
  ) {
    document.body.classList.add("has-reveal");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealItems.forEach((item) => {
      if (!item.classList.contains("is-visible")) {
        revealObserver.observe(item);
      }
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
});
