(function () {
  "use strict";

  var doorframe = document.getElementById("doorframe");
  var form = document.getElementById("greeting-form");
  var input = document.getElementById("greeting");
  var skipLink = document.getElementById("skip-doors");
  var site = document.getElementById("site");
  var body = document.body;

  if (!doorframe || !form || !input) {
    return;
  }

  var PASSWORD = "mellon";
  var opened = false;

  function unlockSite() {
    body.classList.remove("doors-locked");
    site.removeAttribute("aria-hidden");
    site.removeAttribute("inert");
  }

  function finishClose() {
    doorframe.setAttribute("aria-hidden", "true");
    doorframe.setAttribute("inert", "");
    var heading = site.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function openDoors(withGlow) {
    if (opened) {
      return;
    }
    opened = true;

    var startOpening = function () {
      doorframe.classList.add(withGlow ? "opening" : "opening-plain");
      // Fade the whole overlay out in step with the swing, instead of
      // waiting for it to finish, so the site appears through the doors
      // as they open rather than in a separate reveal afterward.
      doorframe.classList.add("hidden");
      unlockSite();

      var leftLeaf = doorframe.querySelector(".door-leaf.left");
      var settled = false;
      var onEnd = function (e) {
        if (settled || e.target !== leftLeaf || e.propertyName !== "transform") {
          return;
        }
        settled = true;
        finishClose();
      };
      leftLeaf.addEventListener("transitionend", onEnd);
      // Fallback in case transitionend doesn't fire (e.g. reduced motion).
      setTimeout(function () {
        if (!settled) {
          settled = true;
          finishClose();
        }
      }, withGlow ? 2200 : 1400);
    };

    if (withGlow) {
      doorframe.classList.add("glowing");
      setTimeout(startOpening, 1300);
    } else {
      startOpening();
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = input.value.trim().toLowerCase();
    openDoors(value === PASSWORD);
  });

  if (skipLink) {
    skipLink.addEventListener("click", function () {
      openDoors(false);
    });
  }

  input.focus();
})();
