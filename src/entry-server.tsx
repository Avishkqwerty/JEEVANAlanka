import { renderToString } from "react-dom/server";
import App from "./app/App";
import { languages, messages, siteUrl, type Locale } from "./app/i18n/locales";

export { languages, messages, siteUrl };

export function render(locale: Locale, notFound = false) {
  return renderToString(<App locale={locale} notFound={notFound} />);
}
