import { GraduationCap, HeartPulse, Sprout, HandHeart } from "lucide-react";
import { useLocale } from "../i18n/context";

const programs = [
  { icon: GraduationCap, title: "education", text: "educationText", photo: "1666281269793-da06484657e8" },
  { icon: HeartPulse, title: "healthcare", text: "healthcareText", photo: "1617080090911-91409e3496ad" },
  { icon: Sprout, title: "livelihood", text: "livelihoodText", photo: "1616518921461-433d264be347" },
  { icon: HandHeart, title: "communitySupport", text: "communitySupportText", photo: "1758599668429-121d54188b9c" },
] as const;

export function WhatWeDo() {
  const { t } = useLocale();

  return (
    <section id="what-we-do" className="editorial-section editorial-programs" aria-labelledby="programs-title">
      <div className="editorial-shell">
        <div className="editorial-section-heading">
          <h2 id="programs-title">{t.work}</h2>
          <p>{t.workIntro}</p>
        </div>
        <div className="editorial-program-grid">
          {programs.map(({ icon: Icon, title, text, photo }) => (
            <article key={title} className="editorial-program">
              <div className="editorial-program-image">
                <img
                  src={`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=760&q=82`}
                  alt=""
                  loading="lazy"
                  width="760"
                  height="475"
                />
              </div>
              <div className="editorial-program-copy">
                <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                <h3>{t[title]}</h3>
                <p>{t[text]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
