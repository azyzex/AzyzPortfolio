import { profile } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { assetPath } from "../utils/assets";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name}.
      </p>
      <div className="footer-links">
        <a href={assetPath("privacy.html")}>{t.footer.privacy}</a>
        <a href="#top">{t.nav.backToTop}</a>
      </div>
    </footer>
  );
}
