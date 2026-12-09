// Swap my name for a back arrow once a sub-page scrolls past its first
// 40 px. A small marker at the top of the page is watched, so nothing
// runs on every scroll event.
(function () {
  var side = document.querySelector("[data-side]");
  var sentinel = document.querySelector("[data-side-sentinel]");
  if (!side || !sentinel || !("IntersectionObserver" in window)) return;

  new IntersectionObserver(function (entries) {
    side.classList.toggle("is-scrolled", !entries[0].isIntersecting);
  }).observe(sentinel);
})();
