document.addEventListener("DOMContentLoaded", function () {
  function scrollToElement(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const targetY = rect.top + window.scrollY - 20;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  // Smooth scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      const targetId = href.startsWith("/#") ? href.slice(2) : href.slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      scrollToElement(target);
    });
  });

  // Minimal back-to-top button
  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.textContent = "↑ Top";
  document.body.appendChild(backToTop);

  const toggleBackToTop = function () {
    backToTop.classList.toggle("back-to-top--visible", window.scrollY > 280);
  };

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();
});
