// Automatic "Go to Top" button for all current and future pages
(function () {
  function initGoToTop() {
    if (document.getElementById("go-to-top-btn")) return;

    const btn = document.createElement("button");
    btn.id = "go-to-top-btn";
    btn.type = "button";
    btn.className = "go-to-top";
    btn.setAttribute("aria-label", "Go to top");
    btn.innerHTML = "&#8593; Top";

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.body.appendChild(btn);

    function toggleVisibility() {
      if (window.scrollY > 300) {
        btn.classList.add("show");
      } else {
        btn.classList.remove("show");
      }
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGoToTop);
  } else {
    initGoToTop();
  }
})();