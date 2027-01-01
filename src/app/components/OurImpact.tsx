import { Heart, Users, TrendingUp } from "lucide-react";
import { useLocale } from "../i18n/context";

const impacts = [
  { icon: Heart, title: "healthAccess", text: "healthImpact", metric: "healthMetric", value: 15000 },
  { icon: Users, title: "communityDevelopment", text: "communityImpact", metric: "communityMetric", value: 50 },
  { icon: TrendingUp, title: "economic", text: "economicImpact", metric: "economicMetric", value: 2000 },
] as const;

export function OurImpact() {
  const { locale, t } = useLocale();
  const number = new Intl.NumberFormat(locale);

  return (
    <section id="impact" className="editorial-section editorial-impact" aria-labelledby="impact-title">
      <div className="editorial-shell editorial-impact-grid">
        <div className="editorial-section-heading">
          <h2 id="impact-title">{t.impact}</h2>
          <p>{t.impactIntro}</p>
        </div>
        <ul className="editorial-impact-list">
          {impacts.map(({ icon: Icon, title, text, metric, value }) => (
            <li key={title}>
              <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
              <div>
                <h3>{t[title]}</h3>
                <p>{t[text]}</p>
                <strong>{t[metric].replace("{n}", number.format(value))}</strong>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
