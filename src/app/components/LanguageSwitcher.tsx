import { Languages } from "lucide-react";
import { useLocale } from "../i18n/context";
import { languages, localeInfo, preferenceKey, supportedLocale } from "../i18n/locales";

export function LanguageSwitcher() {
  const { locale, t } = useLocale();

  return (
    <label className="language-switcher">
      <Languages size={17} aria-hidden="true" />
      <span className="sr-only">{t.language}</span>
      <select
        aria-label={t.language}
        lang={locale}
        dir={localeInfo(locale).dir}
        value={locale}
        onChange={(event) => {
          const next = event.currentTarget.value;
          if (!supportedLocale(next)) return;
          try {
            window.localStorage.setItem(preferenceKey, next);
          } catch {
            // The locale in the URL still works when storage is disabled.
          }
          window.location.assign(localeInfo(next).path + window.location.hash);
        }}
      >
        {languages.map(({ code, name, dir }) => (
          <option key={code} value={code} lang={code} dir={dir}>{name}</option>
        ))}
      </select>
    </label>
  );
}
