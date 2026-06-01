(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback, { once: true });
    } else {
      callback();
    }
  }

  ready(function () {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav-links");
    var lastY = window.scrollY || 0;

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
        if (header) header.classList.remove("is-hidden");
      });

      nav.addEventListener("click", function (event) {
        if (event.target && event.target.closest("a")) {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
        }
      });
    }

    function update() {
      var currentY = window.scrollY || 0;
      var delta = currentY - lastY;

      if (header) {
        header.classList.toggle("is-scrolled", currentY > 12);
        if (Math.abs(delta) > 2) {
          header.classList.toggle("is-hidden", currentY > 120 && delta > 0 && !(nav && nav.classList.contains("is-open")));
          lastY = currentY;
        }
      }

      var videoSection = document.querySelector(".video-scroll-section");
      var videoFrame = document.querySelector(".video-frame");
      if (videoSection && videoFrame) {
        var rect = videoSection.getBoundingClientRect();
        var viewport = window.innerHeight || 1;
        var travel = Math.max(rect.height - viewport, 1);
        var progress = Math.min(Math.max(-rect.top / travel, 0), 1);
        var wave = Math.sin(progress * Math.PI);
        var scale = 0.72 + wave * 0.28;
        var radius = 24 - wave * 14;
        videoFrame.style.setProperty("--video-scale", scale.toFixed(3));
        videoFrame.style.setProperty("--video-radius", radius.toFixed(1) + "px");
      }

      window.requestAnimationFrame(update);
    }

    update();
  });
})();
