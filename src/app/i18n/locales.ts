import en from "./en.json";
import ar from "./ar.json";
import ru from "./ru.json";
import es from "./es.json";
import si from "./si.json";
import ta from "./ta.json";

type Messages = Record<keyof typeof en, string>;
const translations = { en, ar, ru, es, si, ta } satisfies Record<string, Messages>;

export const languages = [
  { code: "en", name: "English", dir: "ltr", path: "/" },
  { code: "ar", name: "العربية", dir: "rtl", path: "/ar/" },
  { code: "ru", name: "Русский", dir: "ltr", path: "/ru/" },
  { code: "es", name: "Español", dir: "ltr", path: "/es/" },
  { code: "si", name: "සිංහල", dir: "ltr", path: "/si/" },
  { code: "ta", name: "தமிழ்", dir: "ltr", path: "/ta/" },
] as const;

export type Locale = keyof typeof translations;
export const localeInfo = (locale: Locale) => languages.find(({ code }) => code === locale)!;
export const messages = (locale: Locale): Messages => translations[locale];
export const supportedLocale = (value: unknown): value is Locale =>
  typeof value === "string" && languages.some(({ code }) => code === value);
export const preferenceKey = "jeevana-language";
export const siteUrl = "https://www.jeevanalanka.org";
