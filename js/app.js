/**
 * ============================================================================
 * LOGIKA INTERAKTIF - STELLANTIS BRAND HOUSE (JEEP • CITROËN • LEAPMOTOR)
 * ============================================================================
 */

(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const activeReelTimers = new WeakMap();

  function formatIDR(amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function buildWhatsAppUrl(customMessage) {
    const baseMsg = customMessage || cfg.contact.defaultWaMessage;
    const attribution = window.AdsTracker ? window.AdsTracker.formatAttributionSummary() : "";
    const fullMsg = encodeURIComponent(`${baseMsg}${attribution}`);
    return `https://wa.me/${cfg.contact.whatsappNumber}?text=${fullMsg}`;
  }

  function getInitials(name) {
    if (!name) return "SB";
    const parts = name.trim().split(/\s+/);
    return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  }

  function extractYouTubeEmbedUrl(urlOrId) {
    if (!urlOrId) return "";
    const match = urlOrId.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    const id = match ? match[1] : urlOrId.length === 11 ? urlOrId : "";
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : urlOrId;
  }

  function hydrateBusinessInfo() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = cfg.business.brandName;
    });
    document.querySelectorAll("[data-subbrand-tagline]").forEach((el) => {
      el.textContent = cfg.business.subBrandTagline;
    });
    document.querySelectorAll("[data-legal-entity]").forEach((el) => {
      el.textContent = cfg.business.legalEntity;
    });
    document.querySelectorAll("[data-address]").forEach((el) => {
      el.textContent = cfg.business.address;
    });
    document.querySelectorAll("[data-hours]").forEach((el) => {
      el.textContent = cfg.business.operationalHours;
    });
    document.querySelectorAll("[data-email]").forEach((el) => {
      el.textContent = cfg.business.email;
      if (el.tagName === "A") el.href = `mailto:${cfg.business.email}`;
    });
    document.querySelectorAll("[data-promo-deadline]").forEach((el) => {
      el.textContent = cfg.business.promoDeadlineText;
    });

    if (cfg.salesConsultant) {
      document.querySelectorAll("[data-sales-name]").forEach((el) => {
        el.textContent = cfg.salesConsultant.name;
      });
      document.querySelectorAll("[data-sales-role]").forEach((el) => {
        el.textContent = cfg.salesConsultant.role;
      });
      document.querySelectorAll("[data-sales-initials]").forEach((el) => {
        el.textContent = getInitials(cfg.salesConsultant.name);
      });
    }

    document.querySelectorAll("[data-phone-link]").forEach((el) => {
      el.href = `tel:${cfg.contact.phoneHref}`;
      const textTarget = el.querySelector("[data-phone-text]") || el;
      if (textTarget.hasAttribute("data-phone-text") || el.textContent.trim() === "") {
        textTarget.textContent = cfg.contact.phoneDisplay;
      }
    });
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const customMsg = el.getAttribute("data-wa-message");
      el.href = buildWhatsAppUrl(customMsg);
    });
  }

  function bindGlobalTrackingLinks() {
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      el.addEventListener("click", function () {
        if (window.AdsTracker) {
          window.AdsTracker.trackEvent(
            "contact_whatsapp",
            { location: el.getAttribute("data-location") || "unknown" },
            cfg.tracking.conversionLabelWhatsApp
          );
        }
      });
    });

    document.querySelectorAll("[data-phone-link]").forEach((el) => {
      el.addEventListener("click", function () {
        if (window.AdsTracker) {
          window.AdsTracker.trackEvent(
            "contact_phone",
            { location: el.getAttribute("data-location") || "unknown" },
            cfg.tracking.conversionLabelPhone
          );
        }
      });
    });
  }

  // ---------------- ENGINE VIDEO PLAYER (MP4 / YOUTUBE / SHOWROOM REEL) ----------------
  function stopReelTimer(container) {
    const existing = activeReelTimers.get(container);
    if (existing) {
      clearInterval(existing);
      activeReelTimers.delete(container);
    }
  }

  function mountVideoPlayer(container, videoData, options = {}) {
    if (!container || !videoData) return;
    stopReelTimer(container);

    const type = videoData.videoType || "reel";
    const autoPlay = Boolean(options.autoPlay);

    if (type === "youtube" && videoData.videoUrl) {
      const embedUrl = extractYouTubeEmbedUrl(videoData.videoUrl);
      container.innerHTML = `
        <iframe
          src="${embedUrl}"
          title="${videoData.title || "Video Produk Stellantis"}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
      return;
    }

    if (type === "mp4" && videoData.videoUrl) {
      container.innerHTML = `
        <video controls ${autoPlay ? "autoplay" : ""} playsinline preload="metadata" poster="${videoData.posterImage || ""}">
          <source src="${videoData.videoUrl}" type="video/mp4" />
          Browser Anda tidak mendukung pemutar video HTML5.
        </video>
      `;
      return;
    }

    // Mode Default: Interactive Cinematic Showroom Video Reel
    const frames = (videoData.frames && videoData.frames.length > 0)
      ? videoData.frames
      : [{ image: videoData.posterImage || "assets/images/showroom-overview.jpg", caption: videoData.title || "Stellantis Brand House" }];

    let frameIdx = 0;
    let progress = 0;
    let isPlaying = autoPlay;

    container.innerHTML = `
      <div class="reel-player ${isPlaying ? "is-playing" : ""}">
        <img src="${frames[0].image}" alt="${frames[0].caption}" />
        <div class="reel-overlay-top">
          <span class="reel-live-badge">▶ VIDEO SHOWROOM</span>
          <span class="reel-duration-badge">${videoData.duration || "01:00"}</span>
        </div>
        <button type="button" class="reel-center-play" aria-label="Putar atau Jeda Video">
          <span class="reel-play-circle">${isPlaying ? "❚❚" : "▶"}</span>
        </button>
        <div class="reel-controls-bar">
          <div class="reel-caption">${frames[0].caption}</div>
          <div class="reel-progress-track">
            <div class="reel-progress-fill"></div>
          </div>
          <div class="reel-controls-meta">
            <span class="reel-counter">Scene 1 / ${frames.length}</span>
            <button type="button" class="reel-toggle-btn">${isPlaying ? "⏸ Jeda" : "▶ Putar Video"}</button>
          </div>
        </div>
      </div>
    `;

    const reelEl = container.querySelector(".reel-player");
    const imgEl = reelEl.querySelector("img");
    const captionEl = reelEl.querySelector(".reel-caption");
    const fillEl = reelEl.querySelector(".reel-progress-fill");
    const counterEl = reelEl.querySelector(".reel-counter");
    const playIconEl = reelEl.querySelector(".reel-play-circle");
    const toggleBtn = reelEl.querySelector(".reel-toggle-btn");
    const centerBtn = reelEl.querySelector(".reel-center-play");

    function renderFrame(index) {
      const f = frames[index];
      imgEl.src = f.image;
      imgEl.alt = f.caption;
      captionEl.textContent = f.caption;
      counterEl.textContent = `Scene ${index + 1} / ${frames.length}`;
    }

    function setPlayingState(playing) {
      isPlaying = playing;
      reelEl.classList.toggle("is-playing", playing);
      playIconEl.textContent = playing ? "❚❚" : "▶";
      toggleBtn.textContent = playing ? "⏸ Jeda" : "▶ Putar Video";

      if (playing && window.AdsTracker) {
        window.AdsTracker.trackEvent("video_play", { video_title: videoData.title || "showroom_reel" });
      }
    }

    function togglePlay() {
      setPlayingState(!isPlaying);
    }

    centerBtn.addEventListener("click", togglePlay);
    toggleBtn.addEventListener("click", togglePlay);

    const timer = setInterval(() => {
      if (!isPlaying) return;
      progress += 5; // 100% dalam ~4 detik per scene (200ms tick)
      if (progress >= 100) {
        progress = 0;
        frameIdx = (frameIdx + 1) % frames.length;
        renderFrame(frameIdx);
      }
      const totalPercent = ((frameIdx * 100 + progress) / (frames.length * 100)) * 100;
      fillEl.style.width = `${Math.min(100, totalPercent)}%`;
    }, 200);

    activeReelTimers.set(container, timer);
  }

  // ---------------- VIDEO HIGHLIGHT SHOWCASE ----------------
  function initVideoHighlight() {
    const stageEl = document.getElementById("highlight-video-stage");
    const playlistEl = document.getElementById("highlight-playlist");
    const titleEl = document.getElementById("highlight-active-title");
    const descEl = document.getElementById("highlight-active-desc");
    const brandEl = document.getElementById("highlight-active-brand");
    const ctaBtn = document.getElementById("highlight-offer-btn");

    const items = cfg.videoHighlights || [];
    if (!stageEl || !playlistEl || items.length === 0) return;

    function selectHighlight(item, autoPlay = false) {
      playlistEl.querySelectorAll(".video-playlist-item").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-hl-id") === item.id);
      });

      if (brandEl) brandEl.textContent = item.brand;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.description;
      if (ctaBtn) {
        ctaBtn.onclick = () => openPromoModal(item.carId);
      }

      mountVideoPlayer(stageEl, item, { autoPlay });
    }

    playlistEl.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="video-playlist-item ${idx === 0 ? "active" : ""}" data-hl-id="${item.id}">
        <div class="playlist-thumb">
          <img src="${item.posterImage}" alt="${item.title}" loading="lazy" />
          <span class="playlist-play-tag">▶ ${item.duration}</span>
        </div>
        <div>
          <span class="playlist-brand">${item.brand}</span>
          <div class="playlist-title">${item.title}</div>
        </div>
      </button>
    `
      )
      .join("");

    playlistEl.querySelectorAll(".video-playlist-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = items.find((i) => i.id === btn.getAttribute("data-hl-id"));
        if (chosen) selectHighlight(chosen, true);
      });
    });

    // Muat video highlight pertama
    selectHighlight(items[0], false);
  }

  // ---------------- KATALOG MOBIL ----------------
  function renderCatalog(filterCategory = "all") {
    const grid = document.getElementById("car-grid");
    if (!grid) return;

    const filtered =
      filterCategory === "all"
        ? cfg.cars
        : cfg.cars.filter((car) => car.category === filterCategory);

    grid.innerHTML = filtered
      .map(
        (car) => `
      <article class="car-card" data-category="${car.category}">
        <div class="car-card-media">
          <span class="car-badge">${car.badge}</span>
          <img src="${car.image}" alt="${car.name} — Stellantis Brand House" loading="lazy" width="600" height="375" />
          <button type="button" class="car-video-pill js-open-video-modal" data-car-id="${car.id}">
            ▶ Video Unit (${car.video?.duration || "01:00"})
          </button>
        </div>
        <div class="car-card-body">
          <span class="car-category">${car.categoryLabel}</span>
          <h3 class="car-title">${car.name}</h3>
          <div class="car-pricing">
            <div>
              <span class="price-label">Harga OTR Mulai</span>
              <strong class="price-otr">${formatIDR(car.otrPrice)}</strong>
            </div>
            <div class="price-installment-box">
              <span class="price-label">Cicilan Mulai</span>
              <strong class="price-monthly">${formatIDR(car.monthlyStart)}<span>/bln</span></strong>
            </div>
          </div>
          <ul class="car-specs">
            <li><span>Transmisi</span><strong>${car.transmission}</strong></li>
            <li><span>Kapasitas</span><strong>${car.seats}</strong></li>
            <li><span>Performa</span><strong>${car.fuel}</strong></li>
          </ul>
          <ul class="car-highlights">
            ${car.highlights.map((h) => `<li>✓ ${h}</li>`).join("")}
          </ul>
          <div class="car-card-actions">
            <button type="button" class="btn btn-primary btn-block js-open-promo-modal" data-car-id="${car.id}">
              Minta Hitungan DP &amp; Promo Sales
            </button>
            <div class="car-card-secondary-row">
              <button type="button" class="btn btn-video js-open-video-modal" data-car-id="${car.id}">
                ▶ Tonton Video
              </button>
              <button type="button" class="btn btn-outline js-select-for-credit" data-car-id="${car.id}">
                🧮 Simulasi
              </button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".js-open-promo-modal").forEach((btn) => {
      btn.addEventListener("click", () => openPromoModal(btn.getAttribute("data-car-id")));
    });

    grid.querySelectorAll(".js-open-video-modal").forEach((btn) => {
      btn.addEventListener("click", () => openVideoModal(btn.getAttribute("data-car-id")));
    });

    grid.querySelectorAll(".js-select-for-credit").forEach((btn) => {
      btn.addEventListener("click", () => {
        const carId = btn.getAttribute("data-car-id");
        const simSelect = document.getElementById("sim-car-select");
        if (simSelect) {
          simSelect.value = carId;
          simSelect.dispatchEvent(new Event("change"));
          document.getElementById("simulasi-kredit")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function initCatalogFilters() {
    const filterButtons = document.querySelectorAll(".filter-tab");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCatalog(btn.getAttribute("data-filter"));
      });
    });
  }

  function populateCarSelects() {
    const selects = document.querySelectorAll(".js-car-select");
    selects.forEach((select) => {
      const keepFirst = select.querySelector("option[value='']");
      select.innerHTML = "";
      if (keepFirst) select.appendChild(keepFirst);

      cfg.cars.forEach((car) => {
        const opt = document.createElement("option");
        opt.value = car.id;
        opt.textContent = `${car.name} (${formatIDR(car.otrPrice)})`;
        select.appendChild(opt);
      });
    });
  }

  // ---------------- SIMULASI KREDIT ----------------
  function initCreditSimulator() {
    const carSelect = document.getElementById("sim-car-select");
    const otrInput = document.getElementById("sim-otr-input");
    const dpRange = document.getElementById("sim-dp-range");
    const dpPercentLabel = document.getElementById("sim-dp-percent");
    const tenorSelect = document.getElementById("sim-tenor-select");

    const outDpNominal = document.getElementById("out-dp-nominal");
    const outLoanPrincipal = document.getElementById("out-loan-principal");
    const outMonthly = document.getElementById("out-monthly");
    const simWaBtn = document.getElementById("btn-sim-whatsapp");

    if (!carSelect || !otrInput || !dpRange || !tenorSelect) return;

    function syncOtrFromSelectedCar() {
      const selectedCar = cfg.cars.find((c) => c.id === carSelect.value) || cfg.cars[0];
      if (selectedCar) {
        otrInput.value = selectedCar.otrPrice;
      }
      calculateAndRender();
    }

    function calculateAndRender() {
      const otr = Math.max(50000000, Number(otrInput.value) || 300000000);
      const dpPercent = Number(dpRange.value) || 20;
      const tenorMonths = Number(tenorSelect.value) || 60;
      const years = tenorMonths / 12;

      const dpNominal = Math.round(otr * (dpPercent / 100));
      const principal = otr - dpNominal;
      const annualRate = cfg.creditDefaults.annualInterestRatePercent / 100;
      const totalInterest = principal * annualRate * years;
      const monthly = Math.round((principal + totalInterest) / tenorMonths);

      const adminInsurance = Math.round(otr * (cfg.creditDefaults.adminAndInsurancePercent / 100));
      const estimatedTdp = dpNominal + adminInsurance;

      dpPercentLabel.textContent = `${dpPercent}%`;
      outDpNominal.textContent = formatIDR(estimatedTdp);
      outLoanPrincipal.textContent = formatIDR(principal);
      outMonthly.textContent = formatIDR(monthly);

      const selectedCar = cfg.cars.find((c) => c.id === carSelect.value);
      const carName = selectedCar ? selectedCar.name : `Mobil OTR ${formatIDR(otr)}`;

      if (simWaBtn) {
        const msg =
          `Halo Sales ${cfg.business.brandName}, saya baru hitung simulasi kredit di website:\n` +
          `• Unit: ${carName}\n` +
          `• Harga OTR: ${formatIDR(otr)}\n` +
          `• Estimasi TDP (${dpPercent}%): ${formatIDR(estimatedTdp)}\n` +
          `• Tenor: ${tenorMonths} Bulan\n` +
          `• Estimasi Cicilan: ${formatIDR(monthly)}/bln\n` +
          `Mohon info rincian hitungan resmi dan promo terbaiknya.`;
        simWaBtn.href = buildWhatsAppUrl(msg);
      }
    }

    carSelect.addEventListener("change", syncOtrFromSelectedCar);
    otrInput.addEventListener("input", calculateAndRender);
    dpRange.addEventListener("input", calculateAndRender);
    tenorSelect.addEventListener("change", calculateAndRender);

    if (simWaBtn) {
      simWaBtn.addEventListener("click", () => {
        if (window.AdsTracker) {
          window.AdsTracker.trackEvent(
            "calculate_credit",
            {
              car_id: carSelect.value,
              tenor: tenorSelect.value,
              dp_percent: dpRange.value
            },
            cfg.tracking.conversionLabelWhatsApp
          );
        }
      });
    }

    syncOtrFromSelectedCar();
  }

  // ---------------- FORM KONVERSI LEAD ----------------
  function normalizeIndonesianPhone(phone) {
    return phone.replace(/[\s\-()]/g, "");
  }

  function isValidIndonesianPhone(phone) {
    const cleaned = normalizeIndonesianPhone(phone);
    return /^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(cleaned);
  }

  function bindLeadForms() {
    document.querySelectorAll(".js-lead-form").forEach((form) => {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const errorBox = form.querySelector(".form-error");
        if (errorBox) errorBox.textContent = "";

        const nameInput = form.querySelector('input[name="full_name"]');
        const phoneInput = form.querySelector('input[name="whatsapp"]');
        const carSelect = form.querySelector('select[name="car_model"]');
        const cityInput = form.querySelector('input[name="city"]');
        const methodInput = form.querySelector('select[name="payment_method"]');
        const consentInput = form.querySelector('input[name="consent"]');

        const fullName = nameInput ? nameInput.value.trim() : "";
        const phone = phoneInput ? phoneInput.value.trim() : "";

        if (fullName.length < 2) {
          if (errorBox) errorBox.textContent = "Mohon masukkan nama lengkap Anda.";
          nameInput?.focus();
          return;
        }

        if (!isValidIndonesianPhone(phone)) {
          if (errorBox) errorBox.textContent = "Masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890).";
          phoneInput?.focus();
          return;
        }

        if (consentInput && !consentInput.checked) {
          if (errorBox) errorBox.textContent = "Mohon setujui Kebijakan Privasi agar sales kami dapat menghubungi Anda.";
          consentInput.focus();
          return;
        }

        const selectedCarObj = cfg.cars.find((c) => c.id === carSelect?.value);
        const carName = selectedCarObj ? selectedCarObj.name : "Jeep / Citroën / Leapmotor";

        const leadSummary = {
          fullName,
          phone: normalizeIndonesianPhone(phone),
          carName,
          city: cityInput ? cityInput.value.trim() : "",
          paymentMethod: methodInput ? methodInput.value : "Kredit",
          submittedAt: new Date().toISOString()
        };

        try {
          sessionStorage.setItem("latest_lead_summary", JSON.stringify(leadSummary));
        } catch (err) {}

        if (window.AdsTracker) {
          window.AdsTracker.trackEvent(
            "generate_lead",
            {
              form_id: form.id || "lead_form",
              car_model: carName,
              payment_method: leadSummary.paymentMethod,
              value: 1
            },
            cfg.tracking.conversionLabelLead
          );
        }

        window.location.href = cfg.tracking.redirectThankYouUrl;
      });
    });
  }

  // ---------------- MODALS (PROMO & VIDEO PRODUK) ----------------
  function openPromoModal(carId) {
    const modal = document.getElementById("promo-modal");
    if (!modal) return;
    const select = modal.querySelector('select[name="car_model"]');
    if (select && carId) {
      select.value = carId;
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (window.AdsTracker) {
      window.AdsTracker.trackEvent("select_car_promo", { car_id: carId });
    }
  }

  function closePromoModal() {
    const modal = document.getElementById("promo-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openVideoModal(carId) {
    const modal = document.getElementById("video-modal");
    const stage = document.getElementById("modal-video-stage");
    const titleEl = document.getElementById("video-modal-title");
    const waBtn = document.getElementById("video-modal-wa-btn");
    const promoBtn = document.getElementById("video-modal-promo-btn");

    const car = cfg.cars.find((c) => c.id === carId) || cfg.cars[0];
    if (!modal || !stage || !car) return;

    if (titleEl) titleEl.textContent = car.video?.title || car.name;
    if (waBtn) {
      waBtn.href = buildWhatsAppUrl(`Halo Sales ${cfg.business.brandName}, saya baru menonton video ${car.name} dan tertarik dengan unitnya. Boleh minta pricelist & promo?`);
    }
    if (promoBtn) {
      promoBtn.onclick = () => {
        closeVideoModal();
        openPromoModal(car.id);
      };
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    mountVideoPlayer(stage, {
      ...(car.video || {}),
      posterImage: car.image
    }, { autoPlay: true });
  }

  function closeVideoModal() {
    const modal = document.getElementById("video-modal");
    const stage = document.getElementById("modal-video-stage");
    if (!modal) return;
    if (stage) {
      stopReelTimer(stage);
      stage.innerHTML = "";
    }
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initModals() {
    const promoModal = document.getElementById("promo-modal");
    if (promoModal) {
      promoModal.querySelectorAll(".js-close-modal").forEach((btn) => btn.addEventListener("click", closePromoModal));
      promoModal.addEventListener("click", (e) => {
        if (e.target === promoModal) closePromoModal();
      });
    }

    const videoModal = document.getElementById("video-modal");
    if (videoModal) {
      videoModal.querySelectorAll(".js-close-video-modal").forEach((btn) => btn.addEventListener("click", closeVideoModal));
      videoModal.addEventListener("click", (e) => {
        if (e.target === videoModal) closeVideoModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (promoModal?.classList.contains("is-open")) closePromoModal();
        if (videoModal?.classList.contains("is-open")) closeVideoModal();
      }
    });
  }

  // ---------------- FAQ ACCORDION ----------------
  function initFaqAccordion() {
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("active");
          other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // ---------------- INIT ----------------
  document.addEventListener("DOMContentLoaded", function () {
    hydrateBusinessInfo();
    populateCarSelects();
    initVideoHighlight();
    renderCatalog("all");
    initCatalogFilters();
    initCreditSimulator();
    bindLeadForms();
    bindGlobalTrackingLinks();
    initModals();
    initFaqAccordion();

    if (window.AdsTracker) {
      window.AdsTracker.populateHiddenFormFields();
    }
  });
})();
