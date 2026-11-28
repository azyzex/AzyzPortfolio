import { createContext, useContext } from "react";
import { ui, type UiStrings } from "./ui";

/**
 * The site's languages. To add one: add its code here, a dictionary in
 * ui.ts (typed against English, so a missing string is a build error), and
 * optionally a content file like content.fr.ts. Untranslated content falls
 * back to English.
 */
export const languages = ["en", "fr"] as const;
export type Lang = (typeof languages)[number];

export const languageNames: Record<Lang, string> = {
  en: "English",
  fr: "Français",
};

export type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: UiStrings;
};

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => undefined,
  t: ui.en,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (languages as readonly string[]).includes(value);
}
