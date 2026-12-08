// Light, dark or system theme. The choice is saved in this browser; the
// small script in each page's head applies it before the page draws.
(function () {
  var root = document.documentElement;
  var group = document.querySelector("[data-theme-switch]");
  if (!group) return;

  function render() {
    var current = root.dataset.theme || "system";
    group.querySelectorAll("button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.value === current));
    });
  }

  group.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    try {
      if (button.value === "system") {
        delete root.dataset.theme;
        localStorage.removeItem("theme");
      } else {
        root.dataset.theme = button.value;
        localStorage.setItem("theme", button.value);
      }
    } catch (error) {
      // Storage can be blocked; the theme still changes for this visit.
    }
    render();
  });

  group.hidden = false;
  render();
})();
