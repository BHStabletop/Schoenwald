export const languages = {
  de: "Deutsch",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "de";

export const ui = {
  de: {
    "site.title": "SCHÖNWALD | BHS tabletop",
    "site.description":
      "Porzellan für Restaurants und Hotels mit eigener Handschrift. Entdecken Sie KUMO, DELIGHT VIBES und ALLURE von SCHÖNWALD.",

    // Navigation
    "nav.home": "Startseite",
    "nav.collections": "Kollektionen",
    "nav.about": "Über die Marke",
    "nav.designers": "Designer",
    "nav.contact": "Kontakt",
    "nav.menu": "Menü öffnen",
    "nav.close": "Menü schließen",
    "nav.main": "Hauptnavigation",


    // Slider
    "slider.prev": "Zurück",
    "slider.next": "Weiter",
    "feed.prev": "Vorherige Instagram-Beiträge",
    "feed.next": "Weitere Instagram-Beiträge",

    // Kontakt
    "contact.email": "schoenwald@schoenwald.com",

    // Footer
    "footer.copy": "© 2026 BHS tabletop AG",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.cookieSettings": "Cookie-Einstellungen",
    "footer.instagram": "SCHÖNWALD auf Instagram",

    // Cookie banner
    "cookie.title": "Wir verwenden Cookies",
    "cookie.text":
      "Wir nutzen notwendige Cookies, damit diese Website funktioniert. Mit deiner Zustimmung nutzen wir außerdem Google Analytics (über Google Tag Manager), um die Nutzung der Website zu verstehen und zu verbessern, und zeigen eingebettete YouTube-Videos an. Mehr dazu in unserer",
    "cookie.privacyLink": "Datenschutzerklärung",
    "cookie.acceptAll": "Alle akzeptieren",
    "cookie.rejectAll": "Nur notwendige",

    // Legal
    "impressum.eyebrow": "Rechtliches",
    "impressum.title": "Impressum",
    "datenschutz.eyebrow": "Rechtliches",
    "datenschutz.title": "Datenschutzerklärung",

    // Instagram
    "instagram.title": "Instagram",
    "instagram.subtitle": "Aktuelle Beiträge direkt aus unserem Instagram-Account.",
    "instagram.loading": "Beiträge werden geladen …",
    "instagram.empty": "Aktuell sind keine Beiträge verfügbar.",
    "instagram.error": "Instagram-Beiträge konnten gerade nicht geladen werden.",
    "instagram.cta": "Mehr auf Instagram",
  },
  en: {
    "site.title": "SCHÖNWALD | BHS tabletop",
    "site.description":
      "Porcelain for restaurants and hotels with a signature of their own. Explore KUMO, DELIGHT VIBES and ALLURE by SCHÖNWALD.",

    "nav.home": "Home",
    "nav.collections": "Collections",
    "nav.about": "About the brand",
    "nav.designers": "Designers",
    "nav.contact": "Contact",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",
    "nav.main": "Main navigation",


    "slider.prev": "Previous",
    "slider.next": "Next",
    "feed.prev": "Previous Instagram posts",
    "feed.next": "More Instagram posts",

    "contact.email": "schoenwald@schoenwald.com",

    "footer.copy": "© 2026 BHS tabletop AG",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.cookieSettings": "Cookie settings",
    "footer.instagram": "SCHÖNWALD on Instagram",

    "cookie.title": "We use cookies",
    "cookie.text":
      "We use necessary cookies to make this site work. With your consent, we also use Google Analytics (via Google Tag Manager) to understand and improve how the site is used, and display embedded YouTube videos. Learn more in our",
    "cookie.privacyLink": "privacy policy",
    "cookie.acceptAll": "Accept all",
    "cookie.rejectAll": "Necessary only",

    "impressum.eyebrow": "Legal",
    "impressum.title": "Legal Notice",
    "datenschutz.eyebrow": "Legal",
    "datenschutz.title": "Privacy Policy",

    "instagram.title": "Instagram",
    "instagram.subtitle": "Latest posts straight from our Instagram account.",
    "instagram.loading": "Loading posts …",
    "instagram.empty": "No posts are available right now.",
    "instagram.error": "Instagram posts couldn't be loaded right now.",
    "instagram.cta": "More on Instagram",
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const cleanPath = path.replace(/^\/(de|en)(?=\/|$)/, "") || "/";
  return lang === defaultLang ? cleanPath : `/en${cleanPath}`;
}
