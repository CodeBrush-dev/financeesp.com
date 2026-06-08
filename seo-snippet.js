// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.financeesp.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.financeesp.com/","title_tag":"Behavioral Finance & International Finance | FinanceESP","meta_description":"Finance education, behavioral finance, international finance, and peer reviewed articles from Professor John Nofsinger at the University of Alaska Anchorage."},{"page_url":"https://www.financeesp.com/education","title_tag":"Financial Education & Blockchain Education | FinanceESP","meta_description":"Explore financial education resources, textbooks, fintech and blockchain education, behavioral finance, corporate finance, and investment psychology courses."},{"page_url":"https://www.financeesp.com/scholarship","title_tag":"Behavioral & Corporate Finance Research | FinanceESP","meta_description":"Access peer reviewed articles in behavioral finance, corporate finance, international finance, and financial theory by Professor John Nofsinger."},{"page_url":"https://www.financeesp.com/practice","title_tag":"Behavioral Finance & Corporate Finance Practice | FinanceESP","meta_description":"Consulting, presentations, and trade books on behavioral finance, corporate finance, and investment psychology for firms, associations, and investors."},{"page_url":"https://www.financeesp.com/media","title_tag":"Behavioral Finance & Investment Psychology Media | FinanceESP","meta_description":"Media interviews on behavioral finance, investment psychology, socially responsible finance, and markets by Professor John Nofsinger."},{"page_url":"https://www.financeesp.com/contact","title_tag":"Contact for Financial Education & Finance Research | FinanceESP","meta_description":"Contact Professor John Nofsinger about financial education, behavioral finance, corporate finance research, and consulting or speaking opportunities."},{"page_url":"https://www.financeesp.com/blog","title_tag":"Behavioral Finance & Financial Education Blog | FinanceESP","meta_description":"Read blogging updates on behavioral finance, investment psychology, and financial education from Professor John Nofsinger. New posts coming soon."}],"keywords":["behavioral finance","financial education","corporate finance","investment psychology","scholarship opportunities","alaska business policy","international finance","peer reviewed articles","financial theory","blockchain education"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.financeesp.com/#person",
  "name": "Professor John R. Nofsinger",
  "url": "https://www.financeesp.com/",
  "image": "https://static.wixstatic.com/media/20e417_d3ce8396be0f46d1a66bf9f669a500b9~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/20e417_d3ce8396be0f46d1a66bf9f669a500b9~mv2.jpg",
  "jobTitle": "Professor and William H. Seward Endowed Chair in International Finance",
  "worksFor": {
    "@type": "Organization",
    "name": "College of Business and Public Policy, University of Alaska Anchorage"
  },
  "brand": {
    "@type": "Brand",
    "name": "FinanceESP",
    "url": "https://www.financeesp.com/"
  },
  "description": "FinanceESP (Education, Scholarship, Practice) is the branding vehicle to host and channel Professor John R. Nofsinger\u2019s professional activities in finance education, behavioral finance scholarship, and industry practice.",
  "sameAs": [
    "https://scholar.google.com",
    "https://www.researchgate.net",
    "https://www.ssrn.com"
  ],
  "knowsAbout": [
    "behavioral finance",
    "investments",
    "corporate finance",
    "international finance",
    "socially responsible finance",
    "financial markets and institutions",
    "fintech",
    "blockchain",
    "crypto",
    "bitcoin",
    "robo-advising",
    "payment systems"
  ],
  "alumniOf": [
    {
      "@type": "CollegeOrUniversity",
      "name": "Washington State University"
    },
    {
      "@type": "CollegeOrUniversity",
      "name": "Marquette University"
    }
  ],
  "hasPart": [
    {
      "@type": "WebPage",
      "@id": "https://www.financeesp.com/education",
      "url": "https://www.financeesp.com/education",
      "name": "Education",
      "description": "Teaching books, materials, and creative course designs by Professor John R. Nofsinger."
    },
    {
      "@type": "WebPage",
      "@id": "https://www.financeesp.com/scholarship",
      "url": "https://www.financeesp.com/scholarship",
      "name": "Scholarship",
      "description": "Research, peer reviewed publications, and editorial activities of Professor John R. Nofsinger."
    },
    {
      "@type": "WebPage",
      "@id": "https://www.financeesp.com/practice",
      "url": "https://www.financeesp.com/practice",
      "name": "Practice",
      "description": "Industry consulting, presentations, and trade books by Professor John R. Nofsinger."
    },
    {
      "@type": "WebPage",
      "@id": "https://www.financeesp.com/media",
      "url": "https://www.financeesp.com/media",
      "name": "Media",
      "description": "Media interviews and appearances by Professor John R. Nofsinger on behavioral finance and investments."
    },
    {
      "@type": "ContactPage",
      "@id": "https://www.financeesp.com/contact",
      "url": "https://www.financeesp.com/contact",
      "name": "Contact",
      "description": "Contact form to reach Professor John R. Nofsinger regarding books, education services, research, or consulting and presentations."
    },
    {
      "@type": "Blog",
      "@id": "https://www.financeesp.com/blog",
      "url": "https://www.financeesp.com/blog",
      "name": "Blog",
      "description": "Blog space for Professor John R. Nofsinger, including links to his Psychology Today blog and recent posts hosted elsewhere."
    }
  ],
  "mainEntityOfPage": {
    "@type": "WebSite",
    "@id": "https://www.financeesp.com/#website",
    "url": "https://www.financeesp.com/",
    "name": "FinanceESP",
    "description": "FinanceESP (Education, Scholarship, Practice) showcases the finance education, research scholarship, and professional practice of Professor John R. Nofsinger.",
    "publisher": {
      "@id": "https://www.financeesp.com/#person"
    },
    "inLanguage": "en"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
