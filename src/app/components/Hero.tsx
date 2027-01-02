import { ArrowUpRight } from "lucide-react";
import hero from "@/assets/community-learning.webp";
import { useLocale } from "../i18n/context";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="campaign-hero" aria-labelledby="hero-title">
      <figure className="campaign-picture">
        <img src={hero} alt={t.campaignImageAlt} fetchPriority="high" width="1536" height="1024" />
        <figcaption>{t.campaignImageCredit}</figcaption>
      </figure>
      <div className="campaign-hero-content editorial-shell">
        <div className="campaign-hero-copy">
          <h1 id="hero-title">{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="editorial-actions">
            <a className="editorial-button editorial-button-accent" href="#donate">
              {t.donateNow}
              <ArrowUpRight className="directional-icon" size={18} aria-hidden="true" />
            </a>
            <a className="editorial-button editorial-button-outline" href="#what-we-do">{t.work}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
