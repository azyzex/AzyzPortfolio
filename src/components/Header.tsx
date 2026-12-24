import { Menu, X } from "lucide-react";
import { m as motion } from "framer-motion";
import { useState } from "react";
import { cv } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { useContent } from "../i18n/useContent";
import { assetPath } from "../utils/assets";
import { spring } from "../utils/motion";
import { LanguageSwitch } from "./LanguageSwitch";

export function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const { navItems, profile } = useContent();

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
    >
      <motion.a className="brand" href="#top" aria-label={t.nav.backToTop} whileHover={{ y: -1 }}>
        <span className="brand-mark" aria-hidden="true">
          A
        </span>
        <span>{profile.shortName}</span>
      </motion.a>

      <nav className={`nav ${open ? "nav--open" : ""}`} aria-label={t.nav.primary}>
        {navItems.map((item) => (
          <motion.a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            whileHover={{ y: -1 }}
            transition={spring}
          >
            {item.label}
          </motion.a>
        ))}
      </nav>

      <div className="header-actions">
        <LanguageSwitch />
        <motion.a
          className="resume-link"
          href={assetPath(cv.href)}
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -1 }}
          transition={spring}
        >
          {t.common.resume}
        </motion.a>
        <motion.button
          className="menu-button"
          type="button"
          aria-label={open ? t.nav.close : t.nav.open}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          whileTap={{ scale: 0.96 }}
          transition={spring}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </motion.button>
      </div>
    </motion.header>
  );
}
