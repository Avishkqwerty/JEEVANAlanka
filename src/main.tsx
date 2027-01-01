import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App";
import { localeInfo, messages, preferenceKey, supportedLocale } from "./app/i18n/locales";
import "./styles/index.css";

const root = document.getElementById("root")!;
const pathLocale = window.location.pathname.split("/")[1];
const locale = supportedLocale(pathLocale) ? pathLocale : "en";
const notFound = root.dataset.page === "404";
let remembered: string | null = null;
try {
  remembered = window.localStorage.getItem(preferenceKey);
  if (supportedLocale(pathLocale) && !notFound) window.localStorage.setItem(preferenceKey, locale);
} catch {
  // Locale URLs remain usable when browser storage is disabled.
}

if (!notFound && pathLocale === "" && supportedLocale(remembered) && remembered !== "en") {
  window.location.replace(localeInfo(remembered).path + window.location.search + window.location.hash);
} else {
  document.documentElement.lang = locale;
  document.documentElement.dir = localeInfo(locale).dir;
  if (notFound) document.title = `${messages(locale).notFound} | Jeevana Lanka Foundation`;
  if (root.hasChildNodes() && (!notFound || locale === "en")) hydrateRoot(root, <App locale={locale} notFound={notFound} />);
  else createRoot(root).render(<App locale={locale} notFound={notFound} />);
}
