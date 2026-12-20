/* Client-side ad guard for the Ayoub Bnmr sites.
   Removes native-banner tiles whose text or links look like software/APK install
   offers, fake browser or system notifications, streaming/piracy, betting or adult
   inventory. Fails open: any error leaves the tile alone. */
(function () {
  "use strict";
  var BLOCK = ["apk","download","install","installer","chrome","notification","notifications",
    "update your browser","virus","your phone is","your device","warning","cleaner","vpn",
    "free movie","watch free","stream","torrent","casino","betting","bet ","slot","poker",
    "dating","singles near","porn","xxx","adult"];
  function bad(node) {
    var t = (node.innerText || "").toLowerCase();
    if (t.length > 4000) { t = t.slice(0, 4000); }
    for (var i = 0; i < BLOCK.length; i++) {
      if (t.indexOf(BLOCK[i]) > -1) { return true; }
    }
    var links = node.querySelectorAll("a[href]");
    for (var j = 0; j < links.length; j++) {
      var h = (links[j].getAttribute("href") || "").toLowerCase();
      if (/\.apk|\.exe|\.dmg|download|install/.test(h)) { return true; }
    }
    return false;
  }
  function sweep() {
    var wraps = document.querySelectorAll(".ad-wrap");
    for (var i = 0; i < wraps.length; i++) {
      var kids = wraps[i].children;
      for (var k = kids.length - 1; k >= 0; k--) {
        if (bad(kids[k])) { kids[k].parentNode.removeChild(kids[k]); }
      }
    }
  }
  function start() {
    try {
      sweep();
      var obs = new MutationObserver(function () { try { sweep(); } catch (e) {} });
      var wraps = document.querySelectorAll(".ad-wrap");
      for (var i = 0; i < wraps.length; i++) {
        obs.observe(wraps[i], { childList: true, subtree: true });
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else { start(); }
})();
