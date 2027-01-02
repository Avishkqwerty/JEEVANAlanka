import logo from "@/assets/logo.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocale } from "../i18n/context";
import { localeInfo } from "../i18n/locales";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navigation() {
  const { locale, t } = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { section: "about", label: t.about },
    { section: "impact", label: t.impact },
    { section: "what-we-do", label: t.work },
    { section: "contact", label: t.contact },
  ];

  function renderLinks() {
    return links.map(({ section, label }) => (
      <a key={section} href={`#${section}`} onClick={() => setIsMenuOpen(false)}>{label}</a>
    ));
  }

  return (
    <header className="editorial-header">
      <nav aria-label={t.menu} className="editorial-shell">
        <div className="editorial-header-row">
          <a className="editorial-brand" href={localeInfo(locale).path}>
            <img src={logo} alt="" width="46" height="46" />
            <bdi>Jeewana Lanka Foundation</bdi>
          </a>
          <div className="editorial-desktop-nav">{renderLinks()}</div>
          <div className="editorial-header-actions">
            <LanguageSwitcher />
            <a className="editorial-button editorial-header-give" href="#donate">{t.donateNow}</a>
            <button
              type="button"
              className="editorial-menu-button"
              aria-label={t.menu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div id="mobile-navigation" hidden={!isMenuOpen} className="editorial-mobile-nav">
          {renderLinks()}
          <a href="#donate" onClick={() => setIsMenuOpen(false)}>{t.donateNow}</a>
        </div>
      </nav>
    </header>
  );
}
