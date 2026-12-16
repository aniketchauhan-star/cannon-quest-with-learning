/*
 * Zippy's Crown Quest as the learning section of Cannon Quest (its page, ../index.html, opens this one in a
 * frame with ?embed=1). Loaded first, before anything else on the page: it tells that page at once that the
 * learning is here, so the page knows its frame holds this game and not an error page. ("hello", from
 * js/main.js, comes once the game's scripts have run: then it is listening. CQ.embed there does the rest.)
 */
(function () {
  "use strict";
  if (/[?&]embed=1(&|$)/.test(location.search) && window.parent !== window) {
    try {
      window.parent.postMessage({ cq: "here" }, "*");
    } catch (e) {
      /* no page to tell */
    }
  }
})();
