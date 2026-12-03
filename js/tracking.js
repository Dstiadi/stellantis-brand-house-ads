/**
 * ============================================================================
 * GOOGLE ADS & GTM CONVERSION TRACKING + ATTRIBUTION CAPTURE
 * ============================================================================
 * Menangkap parameter UTM & GCLID dari URL iklan Google Ads, menyimpannya
 * di sessionStorage, dan mengirimkan event konversi ke dataLayer / gtag.
 */

(function () {
  const TRACKED_PARAMS = [
    "gclid",
    "gad_source",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content"
  ];

  const STORAGE_KEY = "ads_attribution_data";

  function captureAttributionParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const existing = getAttributionData();
    const updated = { ...existing };
    let hasNewParam = false;

    TRACKED_PARAMS.forEach((param) => {
      const value = urlParams.get(param);
      if (value) {
        updated[param] = value;
        hasNewParam = true;
      }
    });

    if (hasNewParam) {
      updated.landing_page = window.location.pathname;
      updated.captured_at = new Date().toISOString();
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        // Abaikan jika browser memblokir storage
      }
    }
    return updated;
  }

  function getAttributionData() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function populateHiddenFormFields() {
    const data = getAttributionData();
    document.querySelectorAll("form").forEach((form) => {
      TRACKED_PARAMS.forEach((param) => {
        const input = form.querySelector(`input[name="${param}"]`);
        if (input && data[param]) {
          input.value = data[param];
        }
      });
    });
  }

  /**
   * Mengirim event ke GTM dataLayer & Google Ads gtag (jika tersedia).
   */
  function trackEvent(eventName, eventParams = {}, conversionLabel = null) {
    window.dataLayer = window.dataLayer || [];
    const attribution = getAttributionData();

    const payload = {
      event: eventName,
      ...eventParams,
      gclid: attribution.gclid || "",
      utm_campaign: attribution.utm_campaign || "",
      utm_term: attribution.utm_term || ""
    };

    window.dataLayer.push(payload);

    // Jika gtag.js diaktifkan dan label konversi diisi
    const cfg = window.SITE_CONFIG && window.SITE_CONFIG.tracking;
    if (
      typeof window.gtag === "function" &&
      cfg &&
      cfg.googleAdsId &&
      !cfg.googleAdsId.includes("XXXX") &&
      conversionLabel
    ) {
      window.gtag("event", "conversion", {
        send_to: `${cfg.googleAdsId}/${conversionLabel}`,
        value: eventParams.value || 0,
        currency: "IDR"
      });
    }
  }

  function formatAttributionSummary() {
    const data = getAttributionData();
    const parts = [];
    if (data.utm_campaign) parts.push(`Campaign: ${data.utm_campaign}`);
    if (data.utm_term) parts.push(`Keyword: ${data.utm_term}`);
    if (data.gclid) parts.push(`Ref: Ads`);
    return parts.length > 0 ? `\n[Sumber: ${parts.join(" | ")}]` : "";
  }

  window.AdsTracker = {
    init: function () {
      captureAttributionParams();
      populateHiddenFormFields();
    },
    getAttributionData,
    populateHiddenFormFields,
    trackEvent,
    formatAttributionSummary
  };

  document.addEventListener("DOMContentLoaded", function () {
    window.AdsTracker.init();
  });
})();
