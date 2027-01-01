import { ArrowUpRight } from "lucide-react";
import { useLocale } from "../i18n/context";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="editorial-section editorial-mission" aria-labelledby="about-title">
      <div className="editorial-shell editorial-mission-grid">
        <div className="editorial-mission-photo">
          <img
            src="https://images.unsplash.com/photo-1618173887111-3ecfc91c41b3?auto=format&fit=crop&w=1100&q=84"
            alt={t.aboutAlt}
            loading="lazy"
            width="1100"
            height="825"
          />
        </div>
        <div className="editorial-mission-copy">
          <h2 id="about-title">{t.aboutTitle}</h2>
          <p>{t.aboutFirst}</p>
          <p>{t.aboutSecond}</p>
          <ul>
            {[t.aboutCommunity, t.aboutTransparency, t.aboutPartnerships].map(text => <li key={text}>{text}</li>)}
          </ul>
          <a href="#what-we-do" className="editorial-text-link">
            {t.programs}
            <ArrowUpRight className="directional-icon" size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
