import { useLocale } from "../i18n/context";
import { Users, Building2, Award, Target } from "lucide-react";

export function Statistics() {
  const { locale, t } = useLocale();
  const formatNumber = new Intl.NumberFormat(locale);
  const stats = [
    {
      icon: Users,
      number: formatNumber.format(25000) + "+",
      label: t.lives,
    },
    {
      icon: Building2,
      number: formatNumber.format(75) + "+",
      label: t.projects,
    },
    {
      icon: Award,
      number: formatNumber.format(12),
      label: t.years,
    },
    {
      icon: Target,
      number: new Intl.NumberFormat(locale, { style: "percent" }).format(0.98),
      label: t.successRate,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "var(--charity-warm-white)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: "var(--charity-dark-plum)" }}>
            {t.achievements}
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: "var(--charity-text-secondary)" }}>
            {t.achievementsIntro}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "var(--charity-blush-plum)" }}
              >
                <stat.icon size={28} style={{ color: "var(--charity-plum)" }} />
              </div>
              <div className="text-3xl mb-2" style={{ color: "var(--charity-dark-plum)" }}>
                <bdi>{stat.number}</bdi>
              </div>
              <div style={{ color: "var(--charity-text-secondary)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
