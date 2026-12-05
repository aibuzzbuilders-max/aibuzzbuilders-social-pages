/* Progressive enhancement only: theme toggle and mobile menu.
   The site is fully readable without JavaScript. */
(function () {
  "use strict";
  var root = document.documentElement;

  var themeButton = document.querySelector(".theme-toggle");
  if (themeButton) {
    var syncTheme = function () {
      themeButton.setAttribute("aria-pressed", String(root.classList.contains("dark")));
    };
    themeButton.addEventListener("click", function () {
      var dark = root.classList.toggle("dark");
      try { localStorage.setItem("site-theme", dark ? "dark" : "light"); } catch (e) {}
      syncTheme();
    });
    syncTheme();
  }

  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (menuButton && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
  }
})();
