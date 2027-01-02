/* chuckVT — play counter + "you've played this" chips.
   No accounts, no cookies, no IDs leave the device.
   The only thing sent to the server is an increment: game + new/returning.
   Set window.CV_STATS_URL before this file loads to point somewhere else. */
(function () {
  "use strict";
  var ENDPOINT = window.CV_STATS_URL || "https://chuckvt.site.je/stats.php";
  var KEY = "chuckvt.plays.v1";
  var BOOK = {
    "dusk-jump": "Dusk Jump",
    overclock: "Overclock",
    "zanzo-rush": "Zanzo Rush",
    "vector-stickman": "Vector in a Stickman"
  };

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function save(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function today() { return new Date().toISOString().slice(0, 10); }

  function send(slug, kind) {
    if (!ENDPOINT) return;
    var url = ENDPOINT + "?g=" + encodeURIComponent(slug) + "&t=" + kind;
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(url);
      else fetch(url, { mode: "no-cors", keepalive: true });
    } catch (e) {}
  }

  function css() {
    if (document.getElementById("cv-plays-css")) return;
    var s = document.createElement("style");
    s.id = "cv-plays-css";
    s.textContent =
      ".cv-plays{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:3px 7px;" +
      "border-radius:999px;border:1px solid rgba(127,224,201,.3);background:rgba(127,224,201,.08);" +
      "font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#7fe0c9;" +
      "vertical-align:middle;white-space:nowrap}" +
      ".cv-plays b{color:#eaf2ff;font-weight:800}";
    document.head.appendChild(s);
  }

  /* ---------- a game page: count one play per visit ---------- */
  var m = location.pathname.match(/\/games\/([a-z0-9-]+)\//i);
  if (m) {
    var slug = m[1].toLowerCase();
    var started = Date.now(), interacted = false, counted = false;

    function count() {
      if (counted || !interacted) return;
      if (document.visibilityState !== "visible") return;
      if (Date.now() - started < 12000) return;   /* a bounce is not a play */
      counted = true;
      var all = read();
      var rec = all[slug] || { n: 0 };
      var kind = (rec.n || 0) > 0 ? "returning" : "new";
      rec.n = (rec.n || 0) + 1;
      rec.first = rec.first || today();
      rec.last = today();
      all[slug] = rec;
      save(all);
      send(slug, kind);
    }

    /* capture phase: a game that stops propagation cannot hide the first touch from us */
    ["pointerdown", "keydown", "touchstart", "click"].forEach(function (ev) {
      window.addEventListener(ev, function () {
        if (interacted) return;
        interacted = true;
        setTimeout(count, 13000);
      }, { passive: true, capture: true });
    });
    setInterval(count, 4000);
    var last = read()[slug];
    if (last && last.n > 1) {
      try {
        var name = BOOK[slug] || "this game";
        console.log("[chuckVT] welcome back — run #" + last.n + " of " + name);
      } catch (e) {}
    }
  }

  /* ---------- the hub: show this device's own numbers ---------- */
  function decorate() {
    var cards = document.querySelectorAll('a.game-card[href*="games/"]');
    if (!cards.length) return;
    css();
    var all = read();
    Array.prototype.forEach.call(cards, function (card) {
      if (card.querySelector(".cv-plays")) return;
      var mm = (card.getAttribute("href") || "").match(/games\/([a-z0-9-]+)\//i);
      if (!mm) return;
      var rec = all[mm[1].toLowerCase()];
      if (!rec || !rec.n) return;
      var chip = document.createElement("span");
      chip.className = "cv-plays";
      chip.innerHTML = "played <b>" + rec.n + "</b>\u00d7";
      chip.title = "Counted on this device only. Nothing is sent about you.";
      var target = card.querySelector(".card-top h3") || card.querySelector("h3");
      (target ? target.parentNode : card).appendChild(chip);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decorate);
  else decorate();

  window.cvPlays = read;
})();
