var NUM = "5493492338908";
document.querySelectorAll("[data-msg]").forEach(function (a) {
  a.href =
    "https://wa.me/" + NUM + "?text=" + encodeURIComponent(a.dataset.msg);
  a.target = "_blank";
  a.rel = "noopener";
});
var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach(function (el) {
  io.observe(el);
});

/* mini galería de cada cabaña: botones, contador y swipe nativo */
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".gal-c").forEach(function (g) {
  var t = g.querySelector(".track"),
    n = t.children.length,
    prev = g.querySelector(".prev"),
    next = g.querySelector(".next"),
    c = g.querySelector(".count");
  if (n < 2) {
    prev.remove();
    next.remove();
    c.remove();
    return;
  }
  function idx() {
    return Math.round(t.scrollLeft / t.clientWidth);
  }
  function update() {
    var i = idx();
    c.textContent = i + 1 + " / " + n;
    prev.disabled = i === 0;
    next.disabled = i === n - 1;
  }
  function go(d) {
    t.scrollTo({
      left: (idx() + d) * t.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  }
  prev.addEventListener("click", function () {
    go(-1);
  });
  next.addEventListener("click", function () {
    go(1);
  });
  t.addEventListener("scroll", update, { passive: true });
  update();
});
