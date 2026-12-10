(() => {
  const preferenceKey = "activity-plus.guide-language";
  const links = document.querySelectorAll(".language-picker a[hreflang]");
  const languages = new Map(Array.from(links, (link) => [link.hreflang.toLowerCase(), link]));

  function preferredLanguage() {
    let savedLanguage;
    try {
      savedLanguage = window.localStorage.getItem(preferenceKey);
    } catch {
      // The guide also works when storage is disabled.
    }

    if (languages.has(savedLanguage)) return savedLanguage;

    const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const tag of browserLanguages) {
      if (!tag) continue;

      const language = tag.toLowerCase().split("-")[0];
      if (language === "zh") {
        // Only Simplified Chinese is available.
        if (new Intl.Locale(tag).maximize().script === "Hans" && languages.has("zh-hans")) return "zh-hans";
      } else if (languages.has(language)) {
        return language;
      }
    }

    return "en";
  }

  function guideUrl(language) {
    const url = new URL(languages.get(language).href);
    url.search = window.location.search;
    url.hash = window.location.hash;
    url.searchParams.delete("lang");

    // The English picker link also works when storage is disabled.
    if (language === "en") url.searchParams.set("lang", "en");
    return url.href;
  }

  for (const [language, link] of languages) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;

      link.href = guideUrl(language);
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      try {
        window.localStorage.setItem(preferenceKey, language);
      } catch {
        // The link still opens the chosen language.
      }
    });
  }

  const explicitEnglish = new URLSearchParams(window.location.search).get("lang") === "en";
  if (document.documentElement.lang === "en" && !explicitEnglish) {
    const language = preferredLanguage();
    if (language !== "en") window.location.replace(guideUrl(language));
  }
})();
