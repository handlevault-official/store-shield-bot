// analytics.js — Reusable loader for HandleVault & Crisp Suite
(function () {
  var GA_MEASUREMENT_ID = "G-MD145YHSEB";
  var GTM_CONTAINER_ID = "GTM-NCH45NF3";

  // 1. Load Google Tag Manager (GTM)
  if (GTM_CONTAINER_ID && !window.__hvGtmLoaded) {
    window.__hvGtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });

    var gtmScript = document.createElement("script");
    gtmScript.async = true;
    gtmScript.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_CONTAINER_ID);
    document.head.appendChild(gtmScript);
  }

  // 2. Load Google Analytics 4 (gtag.js)
  if (GA_MEASUREMENT_ID && !window.__hvGaLoaded) {
    window.__hvGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = window.gtag || gtag;

    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: true
    });

    var gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(gaScript);
  }

  // Optional helper for custom events (e.g., outbound clicks or rewards views)
  window.hvTrackEvent = function (eventName, params) {
    if (typeof window.gtag === "function" && eventName) {
      window.gtag("event", eventName, params || {});
    }
  };
})();
