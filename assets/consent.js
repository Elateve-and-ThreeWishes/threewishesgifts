/* Cookie consent for Google Tag Manager / Analytics (Consent Mode).
   Loads before GTM: analytics storage is denied until the visitor accepts.
   The choice is kept in localStorage and can be changed from the footer link. */
(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  var KEY = "tw-cookie-consent";
  var DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
  var GRANTED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var base = { wait_for_update: 500 };
  for (var k in DENIED) base[k] = DENIED[k];
  gtag("consent", "default", base);
  if (read() === "granted") gtag("consent", "update", GRANTED);

  var box = null;
  function closeBanner() { if (box && box.parentNode) box.parentNode.removeChild(box); box = null; }
  function choose(v) {
    write(v);
    gtag("consent", "update", v === "granted" ? GRANTED : DENIED);
    closeBanner();
  }

  function showBanner() {
    if (box) return;
    box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookie choices");
    box.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:620px;margin:0 auto;" +
      "background:#fffaf0;color:#2b2a28;border:1px solid #e6d3a3;border-radius:18px;padding:18px 20px;" +
      "box-shadow:0 18px 40px -12px rgba(60,45,10,.35);font:15px/1.5 Outfit,system-ui,sans-serif;";
    var btn = "flex:1;min-width:130px;padding:11px 18px;border-radius:999px;font:600 15px Outfit,system-ui,sans-serif;cursor:pointer;border:1.5px solid #c79a3f;";
    box.innerHTML =
      '<p style="margin:0 0 12px;">We use cookies to measure how our site is used (Google Analytics). Nothing is collected unless you accept.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" data-c="granted" style="' + btn + 'background:#c79a3f;color:#fff;">Accept</button>' +
      '<button type="button" data-c="denied" style="' + btn + 'background:transparent;color:#2b2a28;">Decline</button>' +
      '</div>';
    box.addEventListener("click", function (e) {
      var c = e.target && e.target.getAttribute && e.target.getAttribute("data-c");
      if (c) choose(c);
    });
    document.body.appendChild(box);
  }

  function addFooterLink() {
    var host = document.querySelector(".site-footer .container");
    if (!host) return;
    var p = document.createElement("p");
    p.style.cssText = "margin:14px 0 0;font-size:.85rem;text-align:center;";
    var a = document.createElement("a");
    a.href = "#";
    a.textContent = "Cookie settings";
    a.style.cssText = "color:inherit;text-decoration:underline;opacity:.8;";
    a.addEventListener("click", function (e) { e.preventDefault(); showBanner(); });
    p.appendChild(a);
    host.appendChild(p);
  }

  function init() {
    addFooterLink();
    if (!read()) showBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
