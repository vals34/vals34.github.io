/* Textes du site.
   I18N.fr doit rester identique au texte français écrit dans index.html
   (repli si JavaScript est désactivé). I18N.en est la version anglaise.
   Les liens Fiverr et ComeUp se règlent dans SITE_CONFIG, en tête de index.html.
*/
(function () {
  "use strict";

  var I18N = {
    fr: {
      "meta.title": "Mahery Valisoa RANDRIARIMALALA — Consultant freelance IT et business",
      "meta.description": "Consultant IT et business à Antananarivo. Automatisation, outils personnalisés, sites web, Linux, Android et conseil, à distance.",
      "meta.imageAlt": "Mahery Valisoa RANDRIARIMALALA, consultant freelance en informatique et business à Antananarivo.",
      "skip": "Aller au contenu",
      "nav.label": "Navigation",
      "nav.services": "Services",
      "nav.method": "Méthode",
      "nav.hire": "Missions",
      "nav.payments": "Paiements",
      "nav.contact": "Contact",
      "nav.menuOpen": "Ouvrir le menu",
      "nav.menuClose": "Fermer le menu",
      "lang.group": "Langue",
      "hero.eyebrow": "Conseil en informatique et business",
      "hero.aka": "dit Val",
      "hero.pitch": "J'accompagne des clients à distance sur des besoins informatiques concrets. Automatisation et outils personnalisés, sites web, administration Linux, configuration d'appareils Android et conseil technique. Les missions passent par Fiverr, ComeUp, ou un contact direct.",
      "hero.ctaMail": "Écrire",
      "hero.ctaServices": "Voir les services",
      "hero.location": "Antananarivo, Madagascar — travail à distance",
      "hero.indexLabel": "Sur cette page",
      "services.kicker": "Services",
      "services.title": "Ce que je prends en charge",
      "services.intro": "Des interventions décrites simplement. Le périmètre exact est fixé dans le devis, avant de commencer.",
      "services.tools.title": "Automatisation et développement d'outils personnalisés",
      "services.tools.lead": "Des outils construits selon votre besoin, dans le périmètre convenu au devis.",
      "services.tools.p1": "Scripts sur mesure (Bash, Python) pour des tâches répétitives",
      "services.tools.p2": "Automatisation de flux de travail",
      "services.tools.p3": "Petites applications web et outils internes",
      "services.tools.p4": "Bots et intégrations entre services",
      "services.web.title": "Sites web",
      "services.web.body": "Sites vitrines et pages simples, lisibles sur mobile. Mise en place, mises à jour de contenu et petites évolutions d'un site existant.",
      "services.linux.title": "Linux et administration système",
      "services.linux.body": "Installation et entretien courant de systèmes Linux. Comptes, mises à jour, sauvegardes simples, et suivi d'un serveur ou d'un poste.",
      "services.android.title": "Appareils Android",
      "services.android.body": "Configuration et optimisation d'appareils Android pour un usage courant. Comptes, applications, stockage et fluidité.",
      "services.consulting.title": "Conseil et support informatique",
      "services.consulting.body": "Conseil technique au service de l'activité. Clarifier un besoin, proposer une approche réaliste et aider à la mettre en œuvre, dans un cadre convenu.",
      "method.kicker": "Méthode",
      "method.title": "Comment je travaille",
      "method.intro": "Quatre étapes. Le travail commence seulement après votre accord sur le devis.",
      "method.1.title": "Cadrage",
      "method.1.body": "Vous décrivez le besoin, le contexte et le délai souhaité. Un échange court suffit pour préciser.",
      "method.2.title": "Devis",
      "method.2.body": "Je réponds avec le périmètre, le prix et le délai. Rien ne démarre sans votre accord.",
      "method.3.title": "Livraison",
      "method.3.body": "Je réalise ce qui a été convenu et je remets le résultat sous une forme vérifiable.",
      "method.4.title": "Suivi",
      "method.4.body": "Un court échange de suivi est inclus pour ajuster les points prévus au devis.",
      "hire.kicker": "Missions",
      "hire.title": "Où me missionner",
      "hire.intro": "Trois façons de travailler ensemble.",
      "hire.fiverr.body": "Mission cadrée sur Fiverr. Le paiement est géré par la plateforme.",
      "hire.comeup.body": "Mission cadrée sur ComeUp. Le paiement est géré par la plateforme.",
      "hire.direct.title": "En direct",
      "hire.direct.body": "Mission en direct, hors plateforme. Écrivez-moi, je réponds par e-mail avec un devis.",
      "hire.profile": "Voir le profil",
      "hire.directCta": "Écrire un e-mail",
      "pay.kicker": "Paiements",
      "pay.title": "Règlements internationaux",
      "pay.lead": "Les paiements internationaux sont acceptés via Payoneer.",
      "pay.detail": "En direct, le moyen de paiement est confirmé avant le début de la mission. Sur Fiverr et sur ComeUp, le paiement suit les règles de la plateforme.",
      "contact.kicker": "Contact",
      "contact.title": "Écrire",
      "contact.lead": "Une question ou un besoin précis ? Écrivez-moi. Je réponds par e-mail.",
      "contact.emailLabel": "E-mail",
      "contact.githubLabel": "GitHub",
      "contact.placeLabel": "Lieu",
      "contact.location": "Antananarivo, Madagascar",
      "footer.rights": "Tous droits réservés.",
      "footer.legal": "Activité de freelance indépendant (conseil en informatique et business), exercée depuis Antananarivo, Madagascar. Ce site décrit les services proposés. Il ne constitue pas un devis. Aucun traceur n'est utilisé."
    },
    en: {
      "meta.title": "Mahery Valisoa RANDRIARIMALALA — Freelance IT & Business Consultant",
      "meta.description": "Freelance IT and business consultant in Antananarivo. Automation and custom tools, websites, Linux, Android, and consulting. Remote work.",
      "meta.imageAlt": "Mahery Valisoa RANDRIARIMALALA, freelance IT and business consultant in Antananarivo.",
      "skip": "Skip to content",
      "nav.label": "Navigation",
      "nav.services": "Services",
      "nav.method": "Process",
      "nav.hire": "Hire",
      "nav.payments": "Payments",
      "nav.contact": "Contact",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "lang.group": "Language",
      "hero.eyebrow": "IT and business consulting",
      "hero.aka": "known as Val",
      "hero.pitch": "I help clients remotely with practical IT needs: automation and custom tools, websites, Linux administration, Android device setup, and technical consulting. Engagements run through Fiverr, ComeUp, or direct contact.",
      "hero.ctaMail": "Email me",
      "hero.ctaServices": "View services",
      "hero.location": "Antananarivo, Madagascar — remote work",
      "hero.indexLabel": "On this page",
      "services.kicker": "Services",
      "services.title": "What I take on",
      "services.intro": "Plain-language services. The exact scope is set in the quote, before any work starts.",
      "services.tools.title": "Automation & custom tool development",
      "services.tools.lead": "Tools built to your need, within the scope agreed in the quote.",
      "services.tools.p1": "Bespoke Bash and Python scripts for repetitive tasks",
      "services.tools.p2": "Workflow automation",
      "services.tools.p3": "Small web apps and internal tools",
      "services.tools.p4": "Bots and integrations between services",
      "services.web.title": "Websites",
      "services.web.body": "Brochure sites and straightforward pages that read well on mobile. Setup, content updates, and small changes to an existing site.",
      "services.linux.title": "Linux and system administration",
      "services.linux.body": "Routine Linux installation and upkeep: accounts, updates, simple backups, and care of a server or a workstation.",
      "services.android.title": "Android devices",
      "services.android.body": "Setup and optimization of Android devices for everyday use: accounts, apps, storage, and responsiveness.",
      "services.consulting.title": "IT support and consulting",
      "services.consulting.body": "Technical consulting in support of the business: clarifying a need, suggesting a realistic approach, and helping carry it out, within an agreed scope.",
      "method.kicker": "Process",
      "method.title": "How I work",
      "method.intro": "Four steps. Work starts only after you accept the quote.",
      "method.1.title": "Brief",
      "method.1.body": "You describe the need, the context, and the timing you have in mind. A short exchange is enough to clarify it.",
      "method.2.title": "Quote",
      "method.2.body": "I reply with the scope, the price, and the timeline. Nothing starts without your agreement.",
      "method.3.title": "Delivery",
      "method.3.body": "I carry out what was agreed and hand over the result in a form you can check.",
      "method.4.title": "Support",
      "method.4.body": "A short follow-up is included to adjust points that were part of the quote.",
      "hire.kicker": "Engagements",
      "hire.title": "Where to hire me",
      "hire.intro": "Three ways to work together.",
      "hire.fiverr.body": "A scoped engagement on Fiverr. Payment is handled by the platform.",
      "hire.comeup.body": "A scoped engagement on ComeUp. Payment is handled by the platform.",
      "hire.direct.title": "Direct",
      "hire.direct.body": "A direct engagement, outside a platform. Email me and I will reply with a quote.",
      "hire.profile": "View profile",
      "hire.directCta": "Send an email",
      "pay.kicker": "Payments",
      "pay.title": "International payments",
      "pay.lead": "International payments are accepted through Payoneer.",
      "pay.detail": "For direct work, the payment method is confirmed before the engagement starts. On Fiverr and ComeUp, payment follows the platform's rules.",
      "contact.kicker": "Contact",
      "contact.title": "Get in touch",
      "contact.lead": "A question or a specific need? Write to me. I reply by email.",
      "contact.emailLabel": "Email",
      "contact.githubLabel": "GitHub",
      "contact.placeLabel": "Location",
      "contact.location": "Antananarivo, Madagascar",
      "footer.rights": "All rights reserved.",
      "footer.legal": "Independent freelance activity (IT and business consulting), based in Antananarivo, Madagascar. This site describes the services offered. It is not a quote. No trackers are used."
    }
  };

  var current = "fr";

  function usableUrl(value) {
    if (typeof value !== "string") return "";
    var trimmed = value.trim();
    if (!trimmed || /todo/i.test(trimmed)) return "";
    try {
      var url = new URL(trimmed);
      if (url.protocol !== "http:" && url.protocol !== "https:") return "";
      return url.href;
    } catch (err) {
      return "";
    }
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  function syncMenuLabel() {
    var btn = document.querySelector(".nav-toggle");
    if (!btn) return;
    var open = btn.getAttribute("aria-expanded") === "true";
    var key = open ? "nav.menuClose" : "nav.menuOpen";
    var label = I18N[current][key];
    if (label) btn.setAttribute("aria-label", label);
  }

  function setLanguage(lang, updateUrl) {
    if (lang !== "fr" && lang !== "en") lang = "fr";
    current = lang;
    var dict = I18N[lang];
    document.documentElement.lang = lang;

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key]) el.setAttribute("aria-label", dict[key]);
    });

    if (dict["meta.title"]) document.title = dict["meta.title"];
    setMeta('meta[name="description"]', dict["meta.description"]);
    setMeta('meta[property="og:title"]', dict["meta.title"]);
    setMeta('meta[property="og:description"]', dict["meta.description"]);
    setMeta('meta[property="og:image:alt"]', dict["meta.imageAlt"]);
    setMeta('meta[name="twitter:title"]', dict["meta.title"]);
    setMeta('meta[name="twitter:description"]', dict["meta.description"]);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "fr_FR");
    setMeta('meta[property="og:locale:alternate"]', lang === "en" ? "fr_FR" : "en_US");

    Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (btn) {
      var on = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try {
      localStorage.setItem("val-lang", lang);
    } catch (err) {
      /* stockage indisponible */
    }

    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      } catch (err) {
        /* URL non modifiable */
      }
    }

    syncMenuLabel();
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "fr" || q === "en") return q;
    } catch (err) {
      /* ignore */
    }
    try {
      var saved = localStorage.getItem("val-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (err) {
      /* ignore */
    }
    return "fr";
  }

  function applyProfiles() {
    var cfg = window.SITE_CONFIG || {};
    var map = { fiverr: cfg.fiverrUrl, comeup: cfg.comeupUrl };
    Object.keys(map).forEach(function (key) {
      var link = document.querySelector('[data-profile="' + key + '"]');
      if (!link) return;
      var href = usableUrl(map[key]);
      if (!href) {
        link.hidden = true;
        link.removeAttribute("href");
        return;
      }
      link.href = href;
      link.rel = "noopener noreferrer";
      link.hidden = false;
    });
  }

  document.documentElement.classList.add("js");

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyProfiles();
  setLanguage(initialLang(), false);

  Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-set-lang"), true);
    });
  });

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var header = document.querySelector(".site-header");

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    syncMenuLabel();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
    document.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) setNav(false);
    });
  }
})();
