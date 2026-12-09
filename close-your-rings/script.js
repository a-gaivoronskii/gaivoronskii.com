(function () {
  "use strict";

  var ba = document.querySelector("[data-ba]");

  if (!ba) return;

  var controls = ba.querySelector(".ba__controls");
  var buttons = Array.prototype.slice.call(ba.querySelectorAll("[data-ba-control]"));
  var panels = Array.prototype.slice.call(ba.querySelectorAll("[data-ba-panel]"));

  if (!controls || !buttons.length || !panels.length) return;

  var activate = function (name, moveFocus) {
    buttons.forEach(function (button) {
      var isActive = button.getAttribute("data-ba-control") === name;
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
      if (isActive && moveFocus) button.focus();
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-ba-panel") !== name;
    });
  };

  buttons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      activate(button.getAttribute("data-ba-control"), false);
    });

    button.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

      event.preventDefault();
      var next = buttons[(index + (event.key === "ArrowRight" ? 1 : buttons.length - 1)) % buttons.length];
      activate(next.getAttribute("data-ba-control"), true);
    });
  });

  controls.hidden = false;
  activate("before", false);
})();
