(function () {
  "use strict";
  if (window.__presselTracking) return;
  window.__presselTracking = true;

  // Mesmo dashboard da loja. O script oficial envia PageView e ViewContent.
  // Não inicializar outro pixel Meta nem repetir PageView manualmente.
  window.pixelId = "6b2214dc2507c8a8676955f1";

  function load(src, attributes) {
    if (document.querySelector('script[src="' + src + '"]')) return;
    var script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.defer = true;
    Object.keys(attributes || {}).forEach(function (key) {
      script.setAttribute(key, attributes[key]);
    });
    document.head.appendChild(script);
  }

  load("https://cdn.utmify.com.br/scripts/pixel/pixel.js");
  load("https://cdn.utmify.com.br/scripts/utms/latest.js", {
    "data-utmify-prevent-xcod-sck": "",
    "data-utmify-prevent-subids": ""
  });

  // Continuar leva à página do produto. O IC pertence ao checkout da loja.
  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") return;
    var link = target.closest("a.btn, a.go");
    if (!link) return;
    try {
      var destination = new URL(link.href, window.location.href);
      if (destination.origin !== "https://final-do-anodo-consumidor.vercel.app") return;
      var match = destination.pathname.match(/^\/produto\/([^/]+)\/?$/);
      if (!match || typeof window.fbq !== "function") return;
      window.fbq("trackCustom", "ProductClick", {
        content_ids: [match[1]],
        content_type: "product",
        action: "presell_continue"
      });
    } catch (_) {
      // O rastreamento nunca deve impedir a navegação.
    }
  }, true);
})();
