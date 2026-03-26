// Small interactions for the landing page
document.addEventListener("DOMContentLoaded", () => {
  const waBtn = document.getElementById("waBtn");
  if (waBtn) {
    const phone = "6282383062047";
    waBtn.href = `https://wa.me/${phone}?text=${encodeURIComponent(
      "Halo Manda Design, saya ingin memesan...",
    )}`;
  }

  // Animate About section from top when it is fully in view
  const aboutSection = document.getElementById("about");
  const aboutInner = aboutSection && aboutSection.querySelector(".about-inner");

  if (aboutSection && aboutInner) {
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            // toggle: add when almost fully visible, remove otherwise
            if (entry.intersectionRatio >= 0.99) {
              aboutInner.classList.add("in-view");
            } else {
              aboutInner.classList.remove("in-view");
            }
          });
        },
        { threshold: [0, 0.25, 0.5, 0.75, 0.99, 1] },
      );
      obs.observe(aboutSection);
    } else {
      // fallback: always visible (no IntersectionObserver support)
      aboutInner.classList.add("in-view");
    }
  }

  // Observe pricelist cards: 2 from left and 2 from right will animate on enter/exit
  const prCards = document.querySelectorAll(".pricelist .card");
  if (prCards && prCards.length) {
    if ("IntersectionObserver" in window) {
      const cardObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            // show when at least half visible, hide otherwise
            if (entry.intersectionRatio >= 0.5) {
              el.classList.add("in-view");
            } else {
              el.classList.remove("in-view");
            }
          });
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] },
      );

      prCards.forEach((c) => cardObserver.observe(c));
    } else {
      // fallback: show all
      prCards.forEach((c) => c.classList.add("in-view"));
    }
  }
});
