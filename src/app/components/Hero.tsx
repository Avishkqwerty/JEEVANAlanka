import { ArrowUpRight } from "lucide-react";
import { useLocale } from "../i18n/context";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="editorial-hero" aria-labelledby="hero-title">
      <div className="editorial-hero-inner">
        <div className="editorial-hero-copy">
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
        <div className="editorial-hero-image">
          <img
            src="https://images.unsplash.com/photo-1758599668429-121d54188b9c?auto=format&fit=crop&w=1440&q=85"
            srcSet="https://images.unsplash.com/photo-1758599668429-121d54188b9c?auto=format&fit=crop&w=640&q=82 640w, https://images.unsplash.com/photo-1758599668429-121d54188b9c?auto=format&fit=crop&w=1000&q=84 1000w, https://images.unsplash.com/photo-1758599668429-121d54188b9c?auto=format&fit=crop&w=1440&q=85 1440w"
            sizes="(max-width: 720px) 100vw, (max-width: 1500px) 55vw, 835px"
            alt={t.heroAlt}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
