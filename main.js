// BLISS BY BEE — small page helpers
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile navigation
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Open / closed status in India Standard Time (Asia/Kolkata), 11:30–22:30 daily
  function istParts() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());
      var out = {};
      parts.forEach(function (p) { out[p.type] = p.value; });
      var h = parseInt(out.hour, 10);
      if (h === 24) h = 0;
      return { weekday: out.weekday, minutes: h * 60 + parseInt(out.minute, 10) };
    } catch (e) {
      return null;
    }
  }

  var now = istParts();
  var statusEl = document.getElementById("openStatus");
  if (now && statusEl) {
    var open = now.minutes >= 11 * 60 + 30 && now.minutes < 22 * 60 + 30;
    statusEl.dataset.open = open ? "true" : "false";
    statusEl.textContent = open
      ? "Open now · closes 10:30 PM"
      : "Closed now · opens 11:30 AM";
  }

  // Highlight today's row in the hours table
  if (now) {
    var rows = document.querySelectorAll(".hours-table tbody tr");
    rows.forEach(function (row) {
      var name = row.querySelector("th");
      if (name && name.textContent.trim() === now.weekday) row.classList.add("is-today");
    });
  }
})();
