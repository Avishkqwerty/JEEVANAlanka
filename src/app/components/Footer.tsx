import logo from "@/assets/logo.png";
import { useLocale } from "../i18n/context";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "var(--charity-dark-plum)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo and About */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 shrink-0 rounded-full overflow-hidden flex items-center justify-center">
                <img src={logo} alt="" className="h-full w-full object-contain" />
              </div>
              <span className="text-xl text-white">
                <bdi>Jeewana Lanka Foundation</bdi>
              </span>
            </div>
            <p className="text-white opacity-90">
              {t.footerText}
            </p>
            <div className="flex gap-4 pt-4">
              <a
                aria-label="Facebook"
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              >
                <Facebook aria-hidden="true" size={20} color="white" />
              </a>
              <a
                aria-label="Twitter"
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              >
                <Twitter aria-hidden="true" size={20} color="white" />
              </a>
              <a
                aria-label="Instagram"
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              >
                <Instagram aria-hidden="true" size={20} color="white" />
              </a>
              <a
                aria-label="LinkedIn"
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              >
                <Linkedin aria-hidden="true" size={20} color="white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4 text-white">{t.quick}</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-white opacity-90 hover:opacity-100 transition-opacity"
                >
                  {t.aboutUs}
                </a>
              </li>
              <li>
                <a
                  href="#impact"
                  className="text-white opacity-90 hover:opacity-100 transition-opacity"
                >
                  {t.impact}
                </a>
              </li>
              <li>
                <a
                  href="#what-we-do"
                  className="text-white opacity-90 hover:opacity-100 transition-opacity"
                >
                  {t.programs}
                </a>
              </li>
              <li>
                <a
                  href="#donate"
                  className="text-white opacity-90 hover:opacity-100 transition-opacity"
                >
                  {t.donate}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg mb-4 text-white">{t.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={20} color="white" className="flex-shrink-0 mt-1" />
                <span className="text-white opacity-90">
                  {t.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} color="white" className="flex-shrink-0" />
                <span className="text-white opacity-90">
                  <a href="tel:+94771047330"><bdi>+94 77 104 7330</bdi></a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} color="white" className="flex-shrink-0" />
                <span className="text-white opacity-90">
                  <a href="mailto:info@jeewanalanka.org"><bdi>info@jeewanalanka.org</bdi></a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-8 text-center"
          style={{ borderBlockStart: "1px solid rgba(255, 255, 255, 0.2)" }}
        >
          <p className="text-white opacity-75">
            <bdi>© 2026 Jeewana Lanka Foundation.</bdi> {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}