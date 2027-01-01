import { Navigation } from "@/app/components/Navigation";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { OurImpact } from "@/app/components/OurImpact";
import { WhatWeDo } from "@/app/components/WhatWeDo";
import { Statistics } from "@/app/components/Statistics";
import { Donate } from "@/app/components/Donate";
import { Footer } from "@/app/components/Footer";
import { LocaleContext } from "./i18n/context";
import { localeInfo, messages, type Locale } from "./i18n/locales";

export default function App({ locale, notFound = false }: { locale: Locale; notFound?: boolean }) {
  const t = messages(locale);
  return (
    <LocaleContext.Provider value={locale}>
      <div className="editorial-site min-h-screen">
        {notFound ? (
          <main className="max-w-7xl mx-auto px-4 py-20">
            <h1 className="text-4xl">{t.notFound}</h1>
            <a className="mt-6 inline-block underline" href={localeInfo(locale).path}>{t.home}</a>
          </main>
        ) : (
          <>
            <Navigation />
            <main>
              <Hero />
              <Statistics />
              <About />
              <WhatWeDo />
              <OurImpact />
              <Donate />
            </main>
            <Footer />
          </>
        )}
      </div>
    </LocaleContext.Provider>
  );
}
