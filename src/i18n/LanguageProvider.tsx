import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { isLang, type Lang, LanguageContext } from "./language";
import { ui } from "./ui";

const STORAGE_KEY = "portfolio-lang";

// A `?lang=fr` link (the hreflang alternate in index.html) wins; then a
// returning visitor gets the language they picked; a first visit follows the
// browser (French for any fr-* locale), and everything else starts in English.
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) {
    return fromUrl;
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) {
      return stored;
    }
  } catch {
    // Storage can be blocked (private mode, strict settings): just don't remember.
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  return preferred.some((locale) => locale?.toLowerCase().startsWith("fr")) ? "fr" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // see initialLang
    }
  }, []);

  // Screen readers, hyphenation and the browser's translate prompt all read <html lang>.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui[lang].meta.title;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: ui[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
