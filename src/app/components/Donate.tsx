import { ArrowUpRight, CreditCard, Building } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useLocale } from "../i18n/context";

const amounts = ["25", "50", "100", "250", "500"];
const methods = [
  { id: "card", icon: CreditCard },
  { id: "bank", icon: Building },
] as const;

export function Donate() {
  const { locale, t } = useLocale();
  const [method, setMethod] = useState<"card" | "bank">();
  const [feedback, setFeedback] = useState<"invalidAmount" | "chooseMethod" | "unavailable">();
  const [preset, selectPreset] = useState("50");
  const [custom, setCustom] = useState("");
  const amount = preset || custom;
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol", minimumFractionDigits: 0, maximumFractionDigits: 2 });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d+(?:\.\d{1,2})?$/.test(amount) || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setFeedback("invalidAmount");
    } else if (!method) {
      setFeedback("chooseMethod");
    } else {
      setFeedback("unavailable");
    }
  }

  return (
    <section id="donate" className="editorial-section editorial-donate" aria-labelledby="giving-title">
      <div className="editorial-shell editorial-donate-grid">
        <div className="editorial-donate-copy">
          <h2 id="giving-title">{t.giveTitle}</h2>
          <p>{t.giveIntro}</p>
          <p className="editorial-giving-note">{t.unavailable}</p>
          <a href="mailto:info@jeewanalanka.org" className="editorial-text-link">
            {t.contact}<ArrowUpRight className="directional-icon" size={18} aria-hidden="true" />
          </a>
        </div>
        <form noValidate onSubmit={submit} className="editorial-giving-form">
          <fieldset>
            <legend>{t.amount}</legend>
            <div className="editorial-presets">
              {amounts.map(value => (
                <button key={value} type="button" aria-pressed={preset === value}
                  onClick={() => { selectPreset(value); setCustom(""); setFeedback(undefined); }}>
                  <bdi>{currency.format(Number(value))}</bdi>
                </button>
              ))}
            </div>
            <label className="sr-only" htmlFor="custom-donation">{t.custom}</label>
            <input
              id="custom-donation"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              aria-invalid={feedback === "invalidAmount"}
              aria-describedby={feedback === "invalidAmount" ? "donation-status" : undefined}
              placeholder={t.custom}
              value={custom}
              onChange={event => { setCustom(event.target.value); selectPreset(""); setFeedback(undefined); }}
            />
          </fieldset>
          <fieldset>
            <legend>{t.methods}</legend>
            <div className="editorial-methods">
              {methods.map(({ id, icon: Icon }) => (
                <button key={id} type="button" aria-pressed={method === id}
                  onClick={() => { setMethod(id); setFeedback(undefined); }}>
                  <Icon size={19} aria-hidden="true" /><span>{t[id]}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <button className="editorial-button editorial-button-accent" type="submit">{t.givingInstructions}</button>
          <p id="donation-status" role="status">
            {feedback && feedback !== "unavailable" ? t[feedback] : null}
            {feedback === "unavailable" ? <a href="mailto:info@jeewanalanka.org">{t.contact}</a> : null}
          </p>
        </form>
      </div>
    </section>
  );
}
