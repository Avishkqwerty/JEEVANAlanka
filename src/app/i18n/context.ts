import { createContext, useContext } from "react";
import { messages, type Locale } from "./locales";

export const LocaleContext = createContext<Locale>("en");

export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: messages(locale) };
}
