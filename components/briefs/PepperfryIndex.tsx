"use client";

import { useState } from "react";

// the 13 brands as the deck scored them (index out of 100)
const BRANDS: [string, number][] = [
  ["Durian", 73.9],
  ["Urban Ladder", 72.4],
  ["The Sleep Company", 71.8],
  ["Pepperfry", 71.2],
  ["West Elm", 69.9],
  ["Stanley", 69.4],
  ["Wakefit", 66.8],
  ["BoConcept", 66.5],
  ["IKEA", 65.0],
  ["Godrej Interio", 64.6],
  ["Nilkamal", 63.7],
  ["WoodenStreet", 62.5],
  ["Pottery Barn", 49.0],
];
const TODAY = 2.47;
const BEST = 4.59;
// store experience is 15% of the index, and a 1 to 5 score maps onto 100,
// so each store point is worth 0.15 x 20 = 3 index points (the deck's own sums)
const PER_POINT = 3;
const MARKS = [
  { at: TODAY, label: "Today" },
  { at: 3.5, label: "Day 180 target" },
  { at: BEST, label: "Best store" },
];

export function PepperfryIndex() {
  const [store, setStore] = useState(TODAY);
  const ours = 71.2 + (store - TODAY) * PER_POINT;
  const rows = BRANDS.map(([name, v]) => ({ name, v: name === "Pepperfry" ? ours : v })).sort((a, b) => b.v - a.v);
  const rank = rows.findIndex((r) => r.name === "Pepperfry") + 1;
  const order = new Map(rows.map((r, i) => [r.name, i]));
  const pct = (store - TODAY) / (BEST - TODAY);

  return (
    <div className="pf">
      <div className="pf-head">
        <p className="pf-title">Furniture Experience Index</p>
        <p className="pf-score" aria-live="polite">
          Pepperfry <strong>{ours.toFixed(1)}</strong> <span>#{rank} of 13</span>
        </p>
      </div>
      <ol className="pf-list" style={{ height: BRANDS.length * 28 }}>
        {BRANDS.map(([name]) => {
          const i = order.get(name)!;
          const v = name === "Pepperfry" ? ours : BRANDS.find((b) => b[0] === name)![1];
          return (
            <li key={name} className="pf-row" data-us={name === "Pepperfry" || undefined} style={{ transform: `translateY(${i * 28}px)` }}>
              <span className="pf-rank">{i + 1}</span>
              <span className="pf-name">{name}</span>
              <span className="pf-bar">
                <span style={{ width: `${((v - 45) / 35) * 100}%` }} />
              </span>
              <span className="pf-v">{v.toFixed(1)}</span>
            </li>
          );
        })}
      </ol>
      <label className="pf-slider">
        <span className="pf-slider-top">
          <span>Pepperfry store experience</span>
          <strong>{store.toFixed(2)} / 5</strong>
        </span>
        <input
          type="range"
          min={TODAY}
          max={BEST}
          step={0.01}
          value={store}
          onChange={(e) => setStore(Number(e.target.value))}
          style={{ "--p": `${pct * 100}%` } as React.CSSProperties}
          aria-valuetext={`${store.toFixed(2)} out of 5, index ${ours.toFixed(1)}, rank ${rank} of 13`}
        />
        <span className="pf-marks" aria-hidden>
          {MARKS.map((m) => (
            <span key={m.label} style={{ left: `${((m.at - TODAY) / (BEST - TODAY)) * 100}%` }}>
              {m.label}
            </span>
          ))}
        </span>
      </label>
    </div>
  );
}
