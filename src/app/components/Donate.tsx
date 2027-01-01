import { Heart, CreditCard, Building } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useLocale } from "../i18n/context";

export function Donate() {
  const { locale, t } = useLocale();
  const [method, setMethod] = useState<"card" | "bank">();
  const [feedback, setFeedback] = useState<"invalidAmount" | "chooseMethod" | "unavailable">();
  const [amount, setAmount] = useState("50");
  const [customAmount, setCustomAmount] = useState("");

  const predefinedAmounts = ["25", "50", "100", "250", "500"];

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

  const [submitBefore, submitAfter] = t.submit.split("{amount}");

  return (
    <section id="donate" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "var(--charity-plum)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
            >
              <Heart size={40} color="white" fill="white" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl mb-4 text-white">
            {t.giveTitle}
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-white opacity-90">
            {t.giveIntro}
          </p>
        </div>

        <form noValidate onSubmit={submit} className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-5 sm:p-8 md:p-12">
          <div className="mb-8">
            <label htmlFor="custom-donation" className="block mb-4" style={{ color: "var(--charity-dark-plum)" }}>
              {t.amount}
            </label>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
              {predefinedAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={amount === preset}
                  onClick={() => {
                    setAmount(preset);
                    setCustomAmount("");
                    setFeedback(undefined);
                  }}
                  className="py-3 px-4 rounded-lg transition-all"
                  style={{
                    backgroundColor: amount === preset ? "var(--charity-plum)" : "var(--charity-blush-plum)",
                    color: amount === preset ? "white" : "var(--charity-dark-plum)",
                    border: amount === preset ? "none" : "2px solid var(--charity-soft-plum)",
                  }}
                >
                  <bdi>{currency.format(Number(preset))}</bdi>
                </button>
              ))}
            </div>
            <input
              id="custom-donation"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              aria-label={t.custom}
              aria-invalid={feedback === "invalidAmount"}
              aria-describedby={feedback ? "donation-status" : undefined}
              placeholder={t.custom}
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setAmount(e.target.value);
                setFeedback(undefined);
              }}
              className="w-full py-3 px-4 rounded-lg"
              style={{
                border: "2px solid var(--charity-soft-plum)",
                color: "var(--charity-text-primary)",
              }}
            />
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="text-lg" style={{ color: "var(--charity-dark-plum)" }}>
              {t.methods}
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <button type="button" aria-pressed={method === "card"} onClick={() => { setMethod("card"); setFeedback(undefined); }} className="flex items-center gap-3 p-4 rounded-lg transition-all hover:shadow-md aria-pressed:bg-[var(--charity-blush-plum)]" style={{ border: "2px solid var(--charity-soft-plum)" }}>
                <CreditCard size={24} style={{ color: "var(--charity-plum)" }} />
                <span style={{ color: "var(--charity-text-primary)" }}>{t.card}</span>
              </button>
              <button type="button" aria-pressed={method === "bank"} onClick={() => { setMethod("bank"); setFeedback(undefined); }} className="flex items-center gap-3 p-4 rounded-lg transition-all hover:shadow-md aria-pressed:bg-[var(--charity-blush-plum)]" style={{ border: "2px solid var(--charity-soft-plum)" }}>
                <Building size={24} style={{ color: "var(--charity-plum)" }} />
                <span style={{ color: "var(--charity-text-primary)" }}>{t.bank}</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-lg text-white text-lg transition-all"
            style={{
              backgroundColor: "var(--charity-plum)",
              boxShadow: "0 4px 12px rgba(155, 92, 119, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--charity-dark-plum)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--charity-plum)";
            }}
          >
            {submitBefore}<bdi>{currency.format(Number(amount) || 0)}</bdi>{submitAfter}
          </button>

          <p className="text-sm text-center mt-6" style={{ color: "var(--charity-text-secondary)" }}>
            {t.unavailable}
          </p>
          <p id="donation-status" role="status" className="text-sm text-center mt-2">
            {feedback && feedback !== "unavailable" ? t[feedback] : null}
            {feedback === "unavailable" ? <a className="underline" href="mailto:info@jeewanalanka.org">{t.contact}</a> : null}
          </p>
        </form>
      </div>
    </section>
  );
}
