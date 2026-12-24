import { m as motion } from "framer-motion";
import { languageNames, languages, useLanguage } from "../i18n/language";
import { spring } from "../utils/motion";

/**
 * EN | FR pill in the header. The dark highlight slides to the active
 * language; each option announces its full name to screen readers.
 */
export function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t.language.switchLabel}>
      {languages.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            className={`lang-switch__option${active ? " is-active" : ""}`}
            aria-pressed={active}
            aria-label={languageNames[code]}
            title={active ? languageNames[code] : t.language.switchTo(languageNames[code])}
            lang={code}
            onClick={() => setLang(code)}
          >
            {active ? (
              <motion.span className="lang-switch__highlight" layoutId="lang-switch-highlight" transition={spring} />
            ) : null}
            <span className="lang-switch__code">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
