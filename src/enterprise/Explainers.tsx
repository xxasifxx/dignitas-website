import { useState } from "react";
import { useLocale, type Text } from "./locale";
import { GATE_TESTS, evaluateGate, type Finding, type GateTest } from "./gate";

type Mode = "direct" | "managed";
const TP = {
  kicker: { en: "Contract topology", ur: "معاہدے کی ساخت" },
  title: { en: "Who signs with whom.", ur: "کون کس سے معاہدہ کرتا ہے۔" },
  direct: { en: "Direct discovery", ur: "براہِ راست تعارف" },
  managed: { en: "Managed engagement", ur: "منظم معاہدہ" },
  contract: { en: "Contract", ur: "معاہدہ" },
  intro: { en: "Introduction only", ur: "صرف تعارف" },
  buyer: { en: "Buyer", ur: "خریدار" },
  dignitas: { en: "Dignitas", ur: "Dignitas" },
  producer: { en: "Producer", ur: "پیداکنندہ" },
};
const RESP: Record<Mode, Record<"buyer" | "dignitas" | "producer", Text>> = {
  direct: {
    buyer: { en: "Contracts, pays and accepts work from the producer directly.", ur: "پیداکنندہ سے براہِ راست معاہدہ، ادائیگی اور قبولیت۔" },
    dignitas: { en: "Introduces. Not a party; carries no delivery obligation. Any fee is disclosed.", ur: "تعارف کراتا ہے۔ فریق نہیں؛ فراہمی کی ذمہ داری نہیں۔ فیس ظاہر کی جاتی ہے۔" },
    producer: { en: "Answers to the buyer for scope, quality and delivery.", ur: "دائرۂ کار، معیار اور فراہمی کا جواب دہ خریدار کے سامنے۔" },
  },
  managed: {
    buyer: { en: "Contracts one party for the agreed result and accepts it against agreed tests.", ur: "طے شدہ نتیجے کے لیے ایک فریق سے معاہدہ اور طے شدہ جانچ پر قبولیت۔" },
    dignitas: { en: "Prime contractor through the entity confirmed for the engagement. Answers for the result and manages the producer.", ur: "اس کام کے لیے مصدقہ ادارے کے ذریعے مرکزی ٹھیکیدار۔ نتیجے کا جواب دہ اور پیداکنندہ کا منتظم۔" },
    producer: { en: "Contracted by Dignitas under a separate agreement; answers to Dignitas.", ur: "الگ معاہدے کے تحت Dignitas کا ٹھیکیدار؛ Dignitas کے سامنے جواب دہ۔" },
  },
};
export function ContractTopology() {
  const { t } = useLocale();
  const [mode, setMode] = useState<Mode>("direct");
  const managed = mode === "managed";
  return (
    <figure className="topology" data-mode={mode} aria-labelledby="topology-title">
      <div className="explainer-head">
        <p className="kicker">{t(TP.kicker)}</p>
        <h3 id="topology-title">{t(TP.title)}</h3>
        <div className="seg" role="group" aria-label={t(TP.kicker)}>
          {(["direct", "managed"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{t(TP[m])}</button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 600 240" role="img" aria-label={managed ? "Buyer contracts Dignitas; Dignitas contracts producer" : "Buyer contracts producer; Dignitas introduces"}>
        <path className={`edge ${managed ? "is-off" : "is-contract"}`} d="M90 190 L510 190" />
        <path className={`edge ${managed ? "is-contract" : "is-intro"}`} d="M90 190 L300 50" />
        <path className={`edge ${managed ? "is-contract" : "is-intro"}`} d="M300 50 L510 190" />
        <text x="300" y="215" className="edge-label" textAnchor="middle" opacity={managed ? 0 : 1}>{t(TP.contract)}</text>
        <text x="170" y="105" className="edge-label" textAnchor="middle">{t(managed ? TP.contract : TP.intro)}</text>
        <text x="430" y="105" className="edge-label" textAnchor="middle">{t(managed ? TP.contract : TP.intro)}</text>
        {([["buyer", 90, 190], ["dignitas", 300, 50], ["producer", 510, 190]] as const).map(([k, x, y]) => (
          <g key={k} className={`node node-${k}`}>
            <circle cx={x} cy={y} r="30" />
            <text x={x} y={y + 52} textAnchor="middle">{t(TP[k])}</text>
          </g>
        ))}
      </svg>
      <dl className="responsibilities" aria-live="polite">
        {(["buyer", "dignitas", "producer"] as const).map((k) => (
          <div key={k}><dt>{t(TP[k])}</dt><dd>{t(RESP[mode][k])}</dd></div>
        ))}
      </dl>
    </figure>
  );
}

const DS = {
  kicker: { en: "Pre-feasibility dossier · Simulated example", ur: "ابتدائی جائزہ فائل · فرضی مثال" },
  title: { en: "One adverse finding stops the work.", ur: "ایک منفی نتیجہ کام روک دیتا ہے۔" },
  illus: { en: "Illustrative decision only. An actual review needs separate authorisation and real evidence.", ur: "صرف مثالی فیصلہ۔ حقیقی جائزے کے لیے الگ منظوری اور حقیقی ثبوت درکار ہیں۔" },
  case: { en: "Example: an overseas distributor asks for a knitted support product. Every finding below is yours to set; none is real data.", ur: "مثال: ایک غیر ملکی تقسیم کار بُنی ہوئی سپورٹ پروڈکٹ مانگتا ہے۔ نیچے ہر نتیجہ آپ خود طے کریں؛ کوئی بھی حقیقی ڈیٹا نہیں۔" },
  demand: { en: "Demand", ur: "طلب" },
  capability: { en: "Capability", ur: "صلاحیت" },
  compliance: { en: "Compliance", ur: "تعمیل" },
  economics: { en: "Economics", ur: "معاشیات" },
  unverified: { en: "Unverified", ur: "غیر مصدقہ" },
  accepted: { en: "Accepted", ur: "قبول" },
  adverse: { en: "Adverse", ur: "منفی" },
  STOP: { en: "STOP — an adverse finding is not offset by strength elsewhere.", ur: "رکیں — کسی اور جگہ کی مضبوطی منفی نتیجے کا ازالہ نہیں کرتی۔" },
  HOLD: { en: "HOLD — at least one test is unverified. Gather evidence before deciding.", ur: "ٹھہریں — کم از کم ایک جانچ غیر مصدقہ ہے۔ فیصلے سے پہلے ثبوت جمع کریں۔" },
  ELIGIBLE_FOR_REVIEW: { en: "Eligible for a separate, authorised review. Not an automatic pilot, order or investment.", ur: "الگ، مجاز جائزے کا اہل۔ خودکار پائلٹ، آرڈر یا سرمایہ کاری نہیں۔" },
};
const Q: Record<GateTest, Text> = {
  demand: { en: "Is there a named buyer need at a viable price?", ur: "کیا قابلِ عمل قیمت پر خریدار کی واضح ضرورت ہے؟" },
  capability: { en: "Can a qualified producer meet the specification?", ur: "کیا کوئی اہل پیداکنندہ تفصیلات پوری کر سکتا ہے؟" },
  compliance: { en: "Is the classification and regulatory route clear?", ur: "کیا درجہ بندی اور ضابطے کا راستہ واضح ہے؟" },
  economics: { en: "Does it beat the buyer's competent alternative after landed cost?", ur: "کیا درآمدی لاگت کے بعد یہ خریدار کے بہتر متبادل سے بہتر ہے؟" },
};
export function Dossier() {
  const { t } = useLocale();
  const [f, setF] = useState<Record<GateTest, Finding>>({ demand: "accepted", capability: "accepted", compliance: "unverified", economics: "accepted" });
  const outcome = evaluateGate(f);
  return (
    <figure className="dossier" data-outcome={outcome} aria-labelledby="dossier-title">
      <div className="explainer-head">
        <p className="kicker">{t(DS.kicker)}</p>
        <h3 id="dossier-title">{t(DS.title)}</h3>
        <p>{t(DS.case)}</p>
      </div>
      <div className="dossier-sheet">
        {GATE_TESTS.map((k, i) => (
          <fieldset key={k} className={`dossier-row is-${f[k]}`}>
            <legend><span>0{i + 1}</span> {t(DS[k])}</legend>
            <p>{t(Q[k])}</p>
            <div className="dossier-choices">
              {(["unverified", "accepted", "adverse"] as const).map((v) => (
                <label key={v}>
                  <input type="radio" name={`gate-${k}`} value={v} checked={f[k] === v} onChange={() => setF((s) => ({ ...s, [k]: v }))} />
                  {t(DS[v])}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <p className="dossier-outcome" role="status"><strong>{outcome === "ELIGIBLE_FOR_REVIEW" ? "REVIEW" : outcome}</strong> {t(DS[outcome])}</p>
        <p className="provenance">{t(DS.illus)}</p>
      </div>
    </figure>
  );
}
