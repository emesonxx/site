/**
 * Aplicação — Bem Disfarçado | Magic Cuts
 * JavaScript Vanilla, modular e sem dependências externas.
 */
(function initSite() {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) return;

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function isValidHttpUrl(value) {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    if (!trimmed) return false;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }

  function buildWhatsAppUrl(phone, message) {
    const digits = String(phone || "").replace(/\D/g, "");
    if (!digits) return "";
    const base = `https://wa.me/${digits}`;
    const trimmedMessage = String(message || "").trim();
    return trimmedMessage
      ? `${base}?text=${encodeURIComponent(trimmedMessage)}`
      : base;
  }

  function buildMapsSearchUrl(query) {
    const clean = String(query || "").trim();
    return clean
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clean)}`
      : "";
  }

  function buildMapsUrl(location) {
    if (!location) return "";
    if (isValidHttpUrl(location.googleMapsUrl)) {
      return location.googleMapsUrl.trim();
    }
    const query =
      String(location.mapsQuery || "").trim() ||
      (Array.isArray(location.lines) ? location.lines.join(", ") : "");
    return buildMapsSearchUrl(query);
  }

  function buildInstagramUrl(social) {
    if (!social) return "";
    if (isValidHttpUrl(social.instagramUrl)) {
      return social.instagramUrl.trim();
    }
    const cleanHandle = String(social.instagramHandle || "")
      .trim()
      .replace(/^@/, "");
    return cleanHandle ? `https://www.instagram.com/${cleanHandle}/` : "";
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string" && value.trim()) {
      el.textContent = value.trim();
    }
  }

  /* ------------------------------------------------------------------------
     Seção 01 — Marca e preservação da logo original
     ------------------------------------------------------------------------ */
  function setupBrand() {
    const brand = config.brand || {};

    setText("brand-tagline", brand.tagline);
    setText("brand-subtitle", brand.locationSummary);
    setText("footer-signature", brand.footerSignature);

    const logoImg = document.getElementById("brand-logo");
    const logoSlot = document.getElementById("brand-logo-slot");
    if (!logoImg || !logoSlot) return;

    const showSlot = () => {
      logoImg.hidden = true;
      logoSlot.hidden = false;
    };

    const showLogo = () => {
      logoImg.hidden = false;
      logoSlot.hidden = true;
    };

    if (!brand.logoPath || !String(brand.logoPath).trim()) {
      showSlot();
      return;
    }

    if (brand.logoAlt) {
      logoImg.alt = brand.logoAlt;
    }

    logoImg.addEventListener("load", () => {
      if (logoImg.naturalWidth > 0) {
        showLogo();
      } else {
        showSlot();
      }
    });

    logoImg.addEventListener("error", showSlot);

    const configuredSrc = String(brand.logoPath).trim();
    if (logoImg.getAttribute("src") !== configuredSrc) {
      logoImg.setAttribute("src", configuredSrc);
    }

    if (logoImg.complete) {
      if (logoImg.naturalWidth > 0) {
        showLogo();
      } else {
        showSlot();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Seções 02, 04 e 05 — WhatsApp, Instagram, Maps, Avaliações e Rodapé
     ------------------------------------------------------------------------ */
  function setupLinksAndLocation() {
    const whatsapp = config.whatsapp || {};
    const social = config.social || {};
    const location = config.location || {};
    const links = config.links || {};
    const showUnconfigured = links.showUnconfiguredLinks !== false;

    const whatsappUrl = buildWhatsAppUrl(whatsapp.phone, whatsapp.defaultMessage);
    const ctaLink = document.getElementById("cta-whatsapp");
    const footerWhatsapp = document.getElementById("footer-whatsapp");
    const footerPipe = document.getElementById("footer-pipe");

    if (whatsappUrl) {
      if (ctaLink) ctaLink.href = whatsappUrl;
      if (footerWhatsapp) footerWhatsapp.href = whatsappUrl;
    } else {
      if (ctaLink) ctaLink.closest("section")?.setAttribute("hidden", "");
      if (footerWhatsapp) footerWhatsapp.hidden = true;
      if (footerPipe) footerPipe.hidden = true;
    }
    setText("cta-whatsapp-label", whatsapp.ctaLabel);

    const instagramUrl = buildInstagramUrl(social);
    const linkInstagram = document.getElementById("link-instagram");
    const itemInstagram = document.getElementById("item-instagram");
    const footerInstagram = document.getElementById("footer-instagram");

    if (instagramUrl) {
      if (linkInstagram) linkInstagram.href = instagramUrl;
      if (footerInstagram) {
        footerInstagram.href = instagramUrl;
        if (social.instagramHandle) {
          footerInstagram.setAttribute(
            "aria-label",
            `Instagram ${social.instagramHandle}`
          );
        }
      }
      setText("footer-instagram-handle", social.instagramHandle);
    } else {
      if (itemInstagram) itemInstagram.hidden = true;
      if (footerInstagram) footerInstagram.hidden = true;
      if (footerPipe) footerPipe.hidden = true;
    }

    const mapsUrl = buildMapsUrl(location);
    const linkMaps = document.getElementById("link-maps");
    const itemMaps = document.getElementById("item-maps");

    if (mapsUrl) {
      if (linkMaps) linkMaps.href = mapsUrl;
    } else if (itemMaps) {
      itemMaps.hidden = true;
    }

    const addressEl = document.getElementById("location-address");
    if (addressEl && Array.isArray(location.lines) && location.lines.length > 0) {
      const validLines = location.lines
        .map((line) => String(line || "").trim())
        .filter(Boolean);
      if (validLines.length > 0) {
        addressEl.textContent = "";
        validLines.forEach((line) => {
          const span = document.createElement("span");
          span.textContent = line;
          addressEl.appendChild(span);
        });
      }
    }

    const itemReviews = document.getElementById("item-reviews");
    const linkReviews = document.getElementById("link-reviews");
    if (itemReviews && linkReviews) {
      if (isValidHttpUrl(links.googleReviewsUrl)) {
        linkReviews.href = links.googleReviewsUrl.trim();
        itemReviews.hidden = false;
      } else if (showUnconfigured) {
        const fallbackUrl = buildMapsSearchUrl(
          links.googleReviewsFallbackQuery ||
            `${config.brand?.name || "Bem Disfarçado"} ${location.mapsQuery || ""}`
        );
        if (fallbackUrl) {
          linkReviews.href = fallbackUrl;
          itemReviews.hidden = false;
        } else {
          itemReviews.hidden = true;
        }
      } else {
        itemReviews.hidden = true;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Seção 03 — Acordeões (Serviços e valores / Horários de funcionamento)
     ------------------------------------------------------------------------ */
  const registeredAccordions = [];

  function closeAccordion(entry) {
    const { button, panel } = entry;
    if (button.getAttribute("aria-expanded") !== "true") return;

    button.setAttribute("aria-expanded", "false");
    panel.classList.remove("is-open");

    if (entry.closeTimer) {
      window.clearTimeout(entry.closeTimer);
      entry.closeTimer = null;
    }

    if (prefersReducedMotion()) {
      panel.hidden = true;
      return;
    }

    const onTransitionEnd = (event) => {
      if (event.target !== panel || event.propertyName !== "grid-template-rows") {
        return;
      }
      panel.removeEventListener("transitionend", onTransitionEnd);
      if (button.getAttribute("aria-expanded") === "false") {
        panel.hidden = true;
      }
    };

    panel.addEventListener("transitionend", onTransitionEnd);
    entry.closeTimer = window.setTimeout(() => {
      panel.removeEventListener("transitionend", onTransitionEnd);
      if (button.getAttribute("aria-expanded") === "false") {
        panel.hidden = true;
      }
    }, 240);
  }

  function openAccordion(entry) {
    const { button, panel } = entry;

    registeredAccordions.forEach((other) => {
      if (other !== entry) closeAccordion(other);
    });

    if (entry.closeTimer) {
      window.clearTimeout(entry.closeTimer);
      entry.closeTimer = null;
    }

    button.setAttribute("aria-expanded", "true");
    panel.hidden = false;

    if (prefersReducedMotion()) {
      panel.classList.add("is-open");
      return;
    }

    void panel.offsetHeight;
    panel.classList.add("is-open");
  }

  function wireAccordion(buttonId, panelId) {
    const button = document.getElementById(buttonId);
    const panel = document.getElementById(panelId);
    if (!button || !panel) return;

    const entry = { button, panel, closeTimer: null };
    registeredAccordions.push(entry);

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeAccordion(entry);
      } else {
        openAccordion(entry);
      }
    });
  }

  function renderWhatsAppFallback(listEl, text, linkLabel, inquiryMessage) {
    listEl.textContent = "";
    const li = document.createElement("li");
    li.className = "info-empty";

    const p = document.createElement("p");
    p.className = "info-empty-text";
    p.textContent = text;
    li.appendChild(p);

    const whatsapp = config.whatsapp || {};
    const url = buildWhatsAppUrl(
      whatsapp.phone,
      inquiryMessage || whatsapp.defaultMessage
    );

    if (url) {
      const a = document.createElement("a");
      a.className = "info-empty-link";
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = linkLabel;
      li.appendChild(a);
    }

    listEl.appendChild(li);
  }

  function setupServices() {
    const item = document.getElementById("item-services");
    const list = document.getElementById("services-list");
    if (!item || !list) return;

    const showUnconfigured = config.links?.showUnconfiguredLinks !== false;
    const validServices = Array.isArray(config.services)
      ? config.services.filter(
          (service) =>
            service && typeof service.name === "string" && service.name.trim()
        )
      : [];

    if (validServices.length === 0) {
      if (!showUnconfigured) {
        item.hidden = true;
        return;
      }
      renderWhatsAppFallback(
        list,
        "Consulte os serviços e valores disponíveis diretamente pelo WhatsApp.",
        "Consultar no WhatsApp",
        config.whatsapp?.defaultMessage
      );
      item.hidden = false;
      wireAccordion("btn-services", "panel-services");
      return;
    }

    list.textContent = "";
    validServices.forEach((service) => {
      const li = document.createElement("li");
      li.className = "info-row";

      const main = document.createElement("div");
      main.className = "info-row-main";

      const title = document.createElement("span");
      title.className = "info-row-title";
      title.textContent = service.name.trim();
      main.appendChild(title);

      if (typeof service.detail === "string" && service.detail.trim()) {
        const detail = document.createElement("span");
        detail.className = "info-row-detail";
        detail.textContent = service.detail.trim();
        main.appendChild(detail);
      }

      li.appendChild(main);

      if (typeof service.price === "string" && service.price.trim()) {
        const price = document.createElement("span");
        price.className = "info-row-value";
        price.textContent = service.price.trim();
        li.appendChild(price);
      }

      list.appendChild(li);
    });

    item.hidden = false;
    wireAccordion("btn-services", "panel-services");
  }

  function setupHours() {
    const item = document.getElementById("item-hours");
    const list = document.getElementById("hours-list");
    if (!item || !list) return;

    const showUnconfigured = config.links?.showUnconfiguredLinks !== false;
    const validHours = Array.isArray(config.hours)
      ? config.hours.filter(
          (row) =>
            row &&
            typeof row.days === "string" &&
            row.days.trim() &&
            typeof row.time === "string" &&
            row.time.trim()
        )
      : [];

    if (validHours.length === 0) {
      if (!showUnconfigured) {
        item.hidden = true;
        return;
      }
      renderWhatsAppFallback(
        list,
        "Confirme os horários de atendimento disponíveis pelo WhatsApp.",
        "Consultar horários",
        config.whatsapp?.defaultMessage
      );
      item.hidden = false;
      wireAccordion("btn-hours", "panel-hours");
      return;
    }

    list.textContent = "";
    validHours.forEach((row) => {
      const li = document.createElement("li");
      li.className = "info-row";

      const main = document.createElement("div");
      main.className = "info-row-main";

      const days = document.createElement("span");
      days.className = "info-row-title";
      days.textContent = row.days.trim();
      main.appendChild(days);

      li.appendChild(main);

      const time = document.createElement("span");
      time.className = row.closed
        ? "info-row-value is-muted"
        : "info-row-value";
      time.textContent = row.time.trim();
      li.appendChild(time);

      list.appendChild(li);
    });

    item.hidden = false;
    wireAccordion("btn-hours", "panel-hours");
  }

  /* ------------------------------------------------------------------------
     Galeria opcional — Nossos cortes (3 fotografias reais 3:4 lado a lado)
     ------------------------------------------------------------------------ */
  function setupGallery() {
    const section = document.getElementById("gallery-section");
    const grid = document.getElementById("gallery-grid");
    const moreLink = document.getElementById("gallery-more-link");
    if (!section || !grid) return;

    const gallery = config.gallery || {};
    const validPhotos = Array.isArray(gallery.photos)
      ? gallery.photos
          .filter(
            (photo) =>
              photo && typeof photo.src === "string" && photo.src.trim()
          )
          .slice(0, 3)
      : [];

    if (validPhotos.length < 3) {
      section.hidden = true;
      return;
    }

    setText("gallery-title", gallery.title);
    setText("gallery-more-link", gallery.moreLabel);

    const instagramUrl = buildInstagramUrl(config.social);
    if (moreLink) {
      if (instagramUrl) {
        moreLink.href = instagramUrl;
        moreLink.hidden = false;
      } else {
        moreLink.hidden = true;
      }
    }

    grid.textContent = "";
    let loadedCount = 0;
    let hasError = false;

    const checkAllLoaded = () => {
      if (!hasError && loadedCount === 3) {
        section.hidden = false;
      }
    };

    validPhotos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-item";

      const img = document.createElement("img");
      img.className = "gallery-photo";
      img.alt =
        typeof photo.alt === "string" && photo.alt.trim()
          ? photo.alt.trim()
          : `Corte da barbearia Bem Disfarçado ${index + 1}`;
      img.decoding = "async";

      let settled = false;
      const markLoaded = () => {
        if (settled) return;
        settled = true;
        loadedCount += 1;
        checkAllLoaded();
      };
      const markError = () => {
        if (settled) return;
        settled = true;
        hasError = true;
        section.hidden = true;
      };

      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markError();
        }
      });

      img.addEventListener("error", markError);

      img.src = photo.src.trim();
      figure.appendChild(img);
      grid.appendChild(figure);

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markError();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     URL de produção centralizada (sem domínios fictícios) e dados estruturados
     ------------------------------------------------------------------------ */
  function resolveBaseUrl() {
    const configured = config.seo && config.seo.siteUrl;
    if (isValidHttpUrl(configured)) {
      return new URL(configured.trim()).origin;
    }
    if (
      window.location &&
      (window.location.protocol === "https:" ||
        window.location.protocol === "http:") &&
      window.location.origin &&
      window.location.origin !== "null"
    ) {
      return window.location.origin;
    }
    return "";
  }

  function toAbsoluteAssetUrl(baseUrl, path) {
    if (!baseUrl || !path) return path;
    try {
      return new URL(path, `${baseUrl}/`).href;
    } catch {
      return path;
    }
  }

  function upsertMeta(attrName, attrValue, content) {
    if (!content) return;
    let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function syncSeoUrls() {
    const baseUrl = resolveBaseUrl();
    if (!baseUrl) return;

    const canonicalHref = `${baseUrl}/`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalHref);

    upsertMeta("property", "og:url", canonicalHref);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      ogImage.setAttribute(
        "content",
        toAbsoluteAssetUrl(baseUrl, ogImage.getAttribute("content"))
      );
    }

    const twImage = document.querySelector('meta[name="twitter:image"]');
    if (twImage) {
      twImage.setAttribute(
        "content",
        toAbsoluteAssetUrl(baseUrl, twImage.getAttribute("content"))
      );
    }
  }

  function syncStructuredData() {
    const script = document.getElementById("structured-data");
    if (!script) return;

    let schema;
    try {
      schema = JSON.parse(script.textContent || "");
    } catch {
      return;
    }

    const baseUrl = resolveBaseUrl();
    if (baseUrl) {
      schema["@id"] = `${baseUrl}/#barbearia`;
      schema.url = `${baseUrl}/`;
      if (schema.logo && schema.logo.url) {
        schema.logo.url = toAbsoluteAssetUrl(baseUrl, schema.logo.url);
      }
      if (typeof schema.image === "string") {
        schema.image = toAbsoluteAssetUrl(baseUrl, schema.image);
      }
    }

    const location = config.location || {};

    if (typeof location.postalCode === "string" && location.postalCode.trim()) {
      schema.address = schema.address || { "@type": "PostalAddress" };
      schema.address.postalCode = location.postalCode.trim();
    }

    if (
      location.geo &&
      typeof location.geo.latitude === "number" &&
      typeof location.geo.longitude === "number"
    ) {
      schema.geo = {
        "@type": "GeoCoordinates",
        latitude: location.geo.latitude,
        longitude: location.geo.longitude,
      };
    }

    if (isValidHttpUrl(location.googleMapsUrl)) {
      schema.hasMap = location.googleMapsUrl.trim();
    }

    const validServices = Array.isArray(config.services)
      ? config.services.filter(
          (service) =>
            service && typeof service.name === "string" && service.name.trim()
        )
      : [];

    if (validServices.length > 0) {
      schema.hasOfferCatalog = {
        "@type": "OfferCatalog",
        name: "Serviços de barbearia",
        itemListElement: validServices.map((service) => {
          const item = {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name.trim(),
            },
          };
          if (typeof service.detail === "string" && service.detail.trim()) {
            item.itemOffered.description = service.detail.trim();
          }
          return item;
        }),
      };
    }

    const validSchemaHours = Array.isArray(config.hours)
      ? config.hours.filter(
          (row) =>
            row &&
            !row.closed &&
            Array.isArray(row.schemaDays) &&
            row.schemaDays.length > 0 &&
            typeof row.opens === "string" &&
            row.opens.trim() &&
            typeof row.closes === "string" &&
            row.closes.trim()
        )
      : [];

    if (validSchemaHours.length > 0) {
      schema.openingHoursSpecification = validSchemaHours.map((row) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: row.schemaDays,
        opens: row.opens.trim(),
        closes: row.closes.trim(),
      }));
    }

    script.textContent = JSON.stringify(schema);
  }

  setupBrand();
  setupLinksAndLocation();
  setupServices();
  setupHours();
  setupGallery();
  syncSeoUrls();
  syncStructuredData();
})();
