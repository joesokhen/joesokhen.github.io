// Contents island: a reading-progress ring and the current section's name
// in a pill at the bottom of the page. It appears once the first section
// is reached, and opens a list of the sections to jump between.
(function () {
  var island = document.querySelector("[data-island]");
  if (!island) return;

  var button = island.querySelector("[data-island-button]");
  var list = island.querySelector("[data-island-list]");
  var label = island.querySelector("[data-island-label]");
  var meter = island.querySelector("[data-island-meter]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var sections = Array.prototype.slice
    .call(document.querySelectorAll("main section[id]"))
    .map(function (section) {
      var heading = section.querySelector("h2");
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + section.id;
      link.textContent = heading ? heading.textContent : section.id;
      item.appendChild(link);
      list.appendChild(item);
      return { element: section, name: link.textContent, link: link };
    });
  if (!sections.length) return;

  var current = null;
  var ticking = false;

  function setOpen(open) {
    list.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  }

  function showSection(section) {
    if (section === current) return;
    if (current) current.link.removeAttribute("aria-current");
    current = section;
    if (!section) return;
    section.link.setAttribute("aria-current", "true");
    label.textContent = section.name;
    button.setAttribute("aria-label", "Contents. " + section.name);
    if (!reduceMotion.matches && label.animate) {
      label.animate(
        [
          { opacity: 0, transform: "translateY(0.25rem)", filter: "blur(2px)" },
          { opacity: 1, transform: "none", filter: "none" }
        ],
        { duration: 220, easing: "ease-out" }
      );
    }
  }

  function update() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var read = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
    meter.style.strokeDashoffset = String(1 - read);

    // The current section is the last one whose top has passed 40% of the
    // screen height.
    var line = window.innerHeight * 0.4;
    var active = null;
    sections.forEach(function (section) {
      if (section.element.getBoundingClientRect().top <= line) active = section;
    });
    showSection(active);

    var hide = !active;
    island.classList.toggle("is-hidden", hide);
    if (hide) setOpen(false);
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  button.addEventListener("click", function () {
    setOpen(list.hidden);
  });
  list.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", function (event) {
    if (!island.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !list.hidden) {
      setOpen(false);
      button.focus();
    }
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  island.hidden = false;
  update();
})();
