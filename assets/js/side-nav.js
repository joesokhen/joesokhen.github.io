// Swap my name for a back arrow once a sub-page scrolls past its first
// 40 px (a small marker at the top of the page is watched for that), and
// fill the slim reading ring beside the arrow as the page is read.
(function () {
  var side = document.querySelector("[data-side]");
  var sentinel = document.querySelector("[data-side-sentinel]");
  if (!side || !sentinel || !("IntersectionObserver" in window)) return;

  new IntersectionObserver(function (entries) {
    side.classList.toggle("is-scrolled", !entries[0].isIntersecting);
  }).observe(sentinel);

  var meter = side.querySelector("[data-read-meter]");
  if (!meter) return;
  var fill = meter.querySelector(".meter-fill");
  var ticking = false;

  function update() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var read = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
    fill.style.strokeDashoffset = String(1 - read);
    meter.setAttribute("aria-valuenow", String(Math.round(read * 100)));
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
})();
