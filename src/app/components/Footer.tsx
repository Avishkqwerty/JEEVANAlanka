import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { useLocale } from "../i18n/context";
import { localeInfo } from "../i18n/locales";

export function Footer() {
  const { locale, t } = useLocale();

  return (
    <footer id="contact" className="editorial-footer">
      <div className="editorial-shell">
        <div className="editorial-footer-grid">
          <div>
            <a className="editorial-brand" href={localeInfo(locale).path}>
              <img src={logo} alt="" width="46" height="46" />
              <bdi>Jeewana Lanka Foundation</bdi>
            </a>
            <p>{t.footerText}</p>
          </div>
          <div>
            <h2>{t.quick}</h2>
            <ul>
              <li><a href="#about">{t.aboutUs}</a></li>
              <li><a href="#what-we-do">{t.programs}</a></li>
              <li><a href="#impact">{t.impact}</a></li>
              <li><a href="#donate">{t.donate}</a></li>
            </ul>
          </div>
          <div>
            <h2>{t.contact}</h2>
            <address>
              <ul>
                <li><MapPin aria-hidden="true" size={18} /><span>{t.address}</span></li>
                <li><Phone aria-hidden="true" size={18} /><a href="tel:+94771047330"><bdi>+94 77 104 7330</bdi></a></li>
                <li><Mail aria-hidden="true" size={18} /><a href="mailto:info@jeewanalanka.org"><bdi>info@jeewanalanka.org</bdi></a></li>
              </ul>
            </address>
          </div>
        </div>
        <p className="editorial-footer-end"><bdi>© 2026 Jeewana Lanka Foundation.</bdi> {t.rights}</p>
      </div>
    </footer>
  );
}
