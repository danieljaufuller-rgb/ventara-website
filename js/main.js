/* VENTARA concept — interactions
   1. Hero particle dot-wave (canvas)
   2. Scroll reveal (IntersectionObserver)
   3. Seamless marquee duplication
   4. Nav scroll state + mobile menu
*/

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Hero dot-wave ---------- */

  var canvas = document.getElementById("waveCanvas");
  if (canvas && !prefersReducedMotion) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, cols = 0, rows = 0;
    var SPACING = 26;
    var t = 0;
    var mouseX = 0.5, mouseY = 0.5;
    var running = true;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / SPACING) + 2;
      rows = Math.ceil(H / SPACING) + 2;
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      t += 0.012;

      var cx = W * 0.72 + (mouseX - 0.5) * 30; // wave energy centred right of hero text
      var cy = H * 0.42 + (mouseY - 0.5) * 24;
      var maxDist = Math.max(W, H) * 0.85;

      for (var i = 0; i < cols; i++) {
        for (var j = 0; j < rows; j++) {
          var x = i * SPACING;
          var y = j * SPACING;

          // layered travelling waves — echoes the dot-wave concept art
          var wave =
            Math.sin(x * 0.011 + t * 1.6 + y * 0.004) * 0.5 +
            Math.sin(y * 0.013 - t * 1.1 + x * 0.006) * 0.35 +
            Math.sin((x + y) * 0.007 + t * 0.7) * 0.3;

          var dx = x - cx, dy = y - cy;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var falloff = Math.max(0, 1 - dist / maxDist);
          falloff *= falloff;

          var intensity = (wave * 0.5 + 0.5) * falloff;
          if (intensity < 0.04) continue;

          var r = 0.6 + intensity * 1.9;
          var alpha = 0.05 + intensity * 0.38;

          // crest dots pick up the accent gradient hues
          if (intensity > 0.55) {
            var mix = (intensity - 0.55) / 0.45;
            ctx.fillStyle = "rgba(" + Math.round(79 + (6 - 79) * mix) + "," +
                                       Math.round(70 + (182 - 70) * mix) + "," +
                                       Math.round(229 + (212 - 229) * mix) + "," + alpha + ")";
          } else {
            ctx.fillStyle = "rgba(11,13,18," + alpha * 0.75 + ")";
          }

          ctx.beginPath();
          ctx.arc(x, y + wave * 9 * falloff, r, 0, 6.2832);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (e) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    }, { passive: true });

    // pause when hero is off-screen — no wasted frames
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; draw(); }
      else if (!visible) { running = false; }
    }).observe(canvas.parentElement);

    resize();
    draw();
  }

  /* ---------- 2. Scroll reveal ---------- */

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          ro.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 3. Marquee: duplicate track for a seamless loop ---------- */

  var track = document.querySelector(".marquee__track");
  if (track) {
    track.innerHTML += track.innerHTML;
  }

  /* ---------- 4. Nav behaviour ---------- */

  var nav = document.getElementById("nav");
  var onScroll = function () {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
