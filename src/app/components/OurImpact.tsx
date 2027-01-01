import { useLocale } from "../i18n/context";
import { Heart, Users, TrendingUp } from "lucide-react";

export function OurImpact() {
  const { locale, t } = useLocale();
  const formatNumber = new Intl.NumberFormat(locale);
  const impacts = [
    {
      icon: Heart,
      title: t.healthAccess,
      description: t.healthImpact,
      metric: t.healthMetric.replace("{n}", formatNumber.format(15000)),
    },
    {
      icon: Users,
      title: t.communityDevelopment,
      description: t.communityImpact,
      metric: t.communityMetric.replace("{n}", formatNumber.format(50)),
    },
    {
      icon: TrendingUp,
      title: t.economic,
      description: t.economicImpact,
      metric: t.economicMetric.replace("{n}", formatNumber.format(2000)),
    },
  ];

  return (
    <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "var(--charity-blush-plum)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: "var(--charity-dark-plum)" }}>
            {t.impact}
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: "var(--charity-dark-plum)" }}>
            {t.impactIntro}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--charity-blush-plum)" }}
              >
                <impact.icon size={32} style={{ color: "var(--charity-plum)" }} />
              </div>
              <h3 className="text-xl mb-3" style={{ color: "var(--charity-dark-plum)" }}>
                {impact.title}
              </h3>
              <p className="mb-4" style={{ color: "var(--charity-text-secondary)" }}>
                {impact.description}
              </p>
              <p className="text-sm" style={{ color: "var(--charity-plum)" }}>
                {impact.metric}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
