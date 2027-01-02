/* chuckVT Games — the way back.
   A thin tab on the left edge of every game: one tap returns to the game
   library. It never appears in the game's own UI tree, so it cannot be
   swallowed by a canvas or a React re-render. */
(function () {
  "use strict";
  if (window.__cvBack) return;
  window.__cvBack = true;

  var HUB = "/";

  function build() {
    var a = document.createElement("a");
    a.href = HUB;
    a.id = "cvBackTab";
    a.setAttribute("aria-label", "Back to the chuckVT games library");
    a.innerHTML = '<span aria-hidden="true">&#8249;</span><b>games</b>';
    var css =
      '#cvBackTab{position:fixed;left:0;top:50%;transform:translateY(-50%);' +
      'z-index:2147483647;display:flex;flex-direction:column;align-items:center;gap:5px;' +
      'width:26px;padding:11px 0;text-decoration:none;' +
      'background:rgba(4,9,16,.62);border:1px solid rgba(127,224,201,.30);border-left:0;' +
      'border-radius:0 9px 9px 0;color:#9fe8d8;' +
      '-webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px);' +
      'font:800 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.18em;' +
      'text-transform:uppercase;opacity:.62;' +
      'transition:opacity .2s,border-color .2s,background .2s,color .2s,width .2s;' +
      '-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
      '#cvBackTab span{font-size:13px;line-height:.7;letter-spacing:0}' +
      '#cvBackTab b{writing-mode:vertical-rl;font-weight:800;' +
      'transform:rotate(180deg);text-orientation:mixed}' +
      '#cvBackTab:hover,#cvBackTab:active{opacity:1;color:#04120f;' +
      'background:#7fe0c9;border-color:#7fe0c9}';
    var st = document.createElement("style");
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    document.body.appendChild(a);

    /* the games own the whole screen; keep our tab out of their input */
    ["pointerdown", "pointerup", "mousedown", "touchstart", "touchend", "click", "keydown"].forEach(function (t) {
      window.addEventListener(t, function (e) {
        if (e.target === a || (a.contains && a.contains(e.target))) {
          if (t !== "click") e.stopPropagation();
        }
      }, true);
    });

    a.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      try { location.href = HUB; } catch (err) {}
    });
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
