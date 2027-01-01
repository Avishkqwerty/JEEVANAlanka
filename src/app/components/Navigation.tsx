import logo from "@/assets/logo.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocale } from "../i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navigation() {
  const { t } = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { section: "about", label: t.about },
    { section: "impact", label: t.impact },
    { section: "what-we-do", label: t.work },
    { section: "donate", label: t.donateNow },
  ];

  function renderLinks() {
    return links.map(({ section, label }) => (
      <a
        key={section}
        href={`#${section}`}
        onClick={() => setIsMenuOpen(false)}
        className={section === "donate"
          ? "block rounded-lg bg-[var(--charity-plum)] px-3 py-2 text-center text-white transition-colors hover:bg-[var(--charity-dark-plum)]"
          : "block py-2 text-start transition-opacity hover:opacity-80"}
        style={section === "donate"
          ? { boxShadow: "0 4px 12px rgba(155, 92, 119, 0.3)" }
          : { color: "var(--charity-text-primary)" }}
      >
        {label}
      </a>
    ));
  }

  return (
    <nav aria-label={t.menu} className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-2 min-h-20 py-2">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full overflow-hidden flex items-center justify-center sm:h-12 sm:w-12">
              <img src={logo} alt="" className="h-full w-full object-contain" />
            </div>
            <span className="text-sm font-medium sm:text-xl" style={{ color: "var(--charity-dark-plum)" }}>
              <bdi>Jeewana Lanka Foundation</bdi>
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-4 xl:gap-8">{renderLinks()}</div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              className="lg:hidden p-1"
              aria-label={t.menu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ color: "var(--charity-plum)" }}
            >
              {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div id="mobile-navigation" hidden={!isMenuOpen} className="lg:hidden py-4 space-y-2"
             style={{ borderBlockStart: "1px solid var(--charity-divider)" }}>
          {renderLinks()}
        </div>
      </div>
    </nav>
  );
}
