/* Mochi Stack site script: anti-framing, image save deterrent, visitor analytics loader */
(function () {
  "use strict";

  // 1) Anti-framing: GitHub Pages cannot send X-Frame-Options / frame-ancestors headers,
  //    so stop other sites from embedding this page inside their own frame.
  //    Browsers often block a framed page from redirecting the top window, so the page is
  //    always hidden when framed; the redirect is a best-effort extra.
  if (window.top !== window.self) {
    document.documentElement.style.display = "none";
    try { window.top.location.replace(window.location.href); } catch (e) { /* blocked: stay hidden */ }
  }

  // 2) Deterrent only: block right-click and drag on images.
  //    This does not stop screenshots or downloading from the source; it reduces casual copying.
  document.addEventListener("contextmenu", function (e) {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
  document.addEventListener("dragstart", function (e) {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });

  // 3) Visitor analytics (Cloudflare Web Analytics, cookie-free).
  //    Paste the site token from the Cloudflare dashboard below to turn it on.
  //    The token is public by design (it is visible in every page), so it is safe to commit.
  var CF_ANALYTICS_TOKEN = "";
  if (CF_ANALYTICS_TOKEN) {
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_ANALYTICS_TOKEN }));
    document.head.appendChild(s);
  }
})();
