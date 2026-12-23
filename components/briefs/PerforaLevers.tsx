"use client";

import { useState } from "react";

const ORDERS = 30000;
const BASE_RTO = 20; // % of orders that come back undelivered
const BASE_AOV = 900; // ₹ per order

const lakh = (rupees: number) => `₹${(rupees / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;
const n = (v: number) => v.toLocaleString("en-IN");

/**
 * The deck's two scenarios as sliders. Each result moves one lever and holds
 * the other where it is today, because the deck says they can't be added.
 * Ends of each slider are the deck's own numbers (RTO 20 to 15%, AOV ₹900 to ₹1,050).
 */
export function PerforaLevers() {
  const [rto, setRto] = useState(BASE_RTO);
  const [aov, setAov] = useState(BASE_AOV);
  const delivered = ORDERS * (1 - rto / 100);
  const kept = ORDERS * ((BASE_RTO - rto) / 100) * BASE_AOV; // 30,000 × 5% × ₹900 = ₹13.5 lakh
  const basket = ORDERS * (aov - BASE_AOV) * (1 - BASE_RTO / 100); // 30,000 × ₹150 × 80% = ₹36 lakh

  return (
    <div className="pfa">
      <div className="pfa-funnel" aria-label={`${n(ORDERS)} orders a month, ${n(delivered)} delivered, 4.5% buy again within a month`}>
        {[
          { label: "Ordered", value: n(ORDERS), w: 100 },
          { label: "Delivered", value: n(delivered), w: 100 - rto },
          { label: "Buy again within a month", value: "4.5%", w: 4.5 },
        ].map((s) => (
          <div key={s.label} className="pfa-step">
            <span>{s.label}</span>
            <strong>{s.value}</strong>
            <i style={{ width: `${s.w}%` }} />
          </div>
        ))}
      </div>

      <label className="pfa-lever">
        <span className="pfa-lever-top">
          <span>Orders sent back</span>
          <strong>{rto}%</strong>
        </span>
        <input type="range" min={15} max={20} step={1} value={rto} dir="rtl" onChange={(e) => setRto(Number(e.target.value))} style={{ "--p": `${((BASE_RTO - rto) / 5) * 100}%` } as React.CSSProperties} aria-valuetext={`${rto}% of orders sent back`} />
        <span className="pfa-out" aria-live="polite">
          {kept > 0 ? `+${lakh(kept)} a month kept` : "Today: 20%. Slide to bring it down."}
        </span>
      </label>

      <label className="pfa-lever">
        <span className="pfa-lever-top">
          <span>Average order</span>
          <strong>₹{n(aov)}</strong>
        </span>
        <input type="range" min={900} max={1050} step={10} value={aov} onChange={(e) => setAov(Number(e.target.value))} style={{ "--p": `${((aov - BASE_AOV) / 150) * 100}%` } as React.CSSProperties} aria-valuetext={`₹${n(aov)} per order`} />
        <span className="pfa-out" aria-live="polite">
          {basket > 0 ? `+${lakh(basket)} a month delivered` : "Today: ₹900. Slide to grow the basket."}
        </span>
      </label>

      <p className="pfa-note">Illustrative, like the deck. Each figure moves one lever and leaves the other as it is today.</p>
    </div>
  );
}
