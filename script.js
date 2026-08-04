(function () {
  const hero = document.getElementById("hero");
  const scrollBtn = document.getElementById("scroll-down");
  const theorySection = document.getElementById("theory");

  if (!hero) return;

  function updateReveal() {
    const scrolled = window.scrollY > 40;
    hero.classList.toggle("is-revealed", scrolled);
  }

  window.addEventListener("scroll", updateReveal, { passive: true });
  updateReveal();

  if (scrollBtn && theorySection) {
    scrollBtn.addEventListener("click", function () {
      theorySection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
})();
