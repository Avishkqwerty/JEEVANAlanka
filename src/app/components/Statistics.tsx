import { useLocale } from "../i18n/context";

export function Statistics() {
  const { locale, t } = useLocale();
  const number = new Intl.NumberFormat(locale);
  const stats = [
    [number.format(25000) + "+", t.lives],
    [number.format(75) + "+", t.projects],
    [number.format(12), t.years],
    [new Intl.NumberFormat(locale, { style: "percent" }).format(0.98), t.successRate],
  ];

  return (
    <section className="editorial-statistics" aria-labelledby="statistics-title">
      <div className="editorial-shell">
        <h2 id="statistics-title" className="sr-only">{t.achievements}</h2>
        <ul>
          {stats.map(([value, label]) => (
            <li key={label}>
              <strong><bdi>{value}</bdi></strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
