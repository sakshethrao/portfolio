"use client";

import { useState } from "react";

// four of the survey's questions; points lean towards the Explorer group
const QUESTIONS: { q: string; options: { label: string; points: number }[] }[] = [
  { q: "Had tequila or another agave spirit lately?", options: [{ label: "Yes", points: 2 }, { label: "Not really", points: 0 }] },
  { q: "What's usually in your glass?", options: [{ label: "Tequila", points: 1 }, { label: "Whisky or gin", points: 0 }, { label: "Something else", points: 0 }] },
  { q: "What would you pay for a bottle you love?", options: [{ label: "Under ₹2,500", points: 0 }, { label: "₹2,500 or more", points: 2 }] },
  { q: "Indian or imported, at the same price?", options: [{ label: "Indian", points: 1 }, { label: "Imported", points: 0 }, { label: "Don't mind", points: 0 }] },
];

const GROUPS = {
  explorer: {
    name: "Premium Agave Explorer",
    share: "45%",
    stats: [
      ["62%", "drink tequila today"],
      ["73%", "will pay ₹2,500 or more"],
      ["38%", "say there isn't enough choice"],
    ],
    plan: "You're who Cha Cha goes after first. Your problem is finding a good bottle, so the plan is about getting one into your hands.",
  },
  sipper: {
    name: "Casual Social Sipper",
    share: "55%",
    stats: [
      ["19%", "drink tequila"],
      ["62%", "want to pay under ₹2,500"],
      ["31%", "just don't know much about it"],
    ],
    plan: "Cha Cha goes after Explorers first. For you, the plan is tastings and recipe cards, so trying it is easy.",
  },
} as const;

const LADDER: [string, string][] = [
  ["Camino", "₹1,800"],
  ["Cuervo", "₹2,200 to 2,300"],
  ["Cha Cha", "₹2,500"],
  ["El Goonda", "₹2,700"],
  ["Pistola", "₹3,000 to 3,500"],
];

export function ChaChaQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === QUESTIONS.length;
  const score = answers.reduce((a, b) => a + b, 0);
  const g = GROUPS[score >= 3 ? "explorer" : "sipper"];

  return (
    <div className="cc">
      {!done ? (
        <div className="cc-q" key={step}>
          <p className="cc-count">
            {step + 1} of {QUESTIONS.length}
          </p>
          <p className="cc-ask">{QUESTIONS[step].q}</p>
          <div className="cc-options">
            {QUESTIONS[step].options.map((o) => (
              <button key={o.label} type="button" className="cc-option" onClick={() => setAnswers([...answers, o.points])}>
                {o.label}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" className="cc-back" onClick={() => setAnswers(answers.slice(0, -1))}>
              ← Back
            </button>
          )}
        </div>
      ) : (
        <div className="cc-result" aria-live="polite">
          <p className="cc-count">You&rsquo;d be a</p>
          <p className="cc-ask">{g.name}</p>
          <p className="cc-share">Like {g.share} of the people we asked.</p>
          <dl className="cc-stats">
            {g.stats.map(([v, l]) => (
              <div key={l}>
                <dt>{v}</dt>
                <dd>{l}</dd>
              </div>
            ))}
          </dl>
          <p className="cc-plan">{g.plan}</p>
          <ol className="cc-ladder" aria-label="Where Cha Cha's price sits">
            {LADDER.map(([name, price]) => (
              <li key={name} data-us={name === "Cha Cha" || undefined}>
                <strong>{name}</strong>
                <span>{price}</span>
              </li>
            ))}
          </ol>
          <button type="button" className="cc-back" onClick={() => setAnswers([])}>
            Start again
          </button>
        </div>
      )}
    </div>
  );
}
