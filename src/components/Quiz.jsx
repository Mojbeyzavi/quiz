import React, { useMemo, useState } from "react";
import { QUESTIONS, COLOR_DESCRIPTIONS } from "../data/questions";

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ red: 0, blue: 0, yellow: 0, green: 0 });
  const [resultColor, setResultColor] = useState(null);

  const total = QUESTIONS.length;
  const progress = useMemo(() => Math.round((step / total) * 100), [step, total]);

  function handleChoose(option) {
    setScores((prev) => {
      const updated = { ...prev };
      for (const color in option.scores) {
        updated[color] += option.scores[color];
      }
      return updated;
    });

    if (step === total - 1) {
      setTimeout(() => {
        const winner = getTopColor(scores, option.scores);
        setResultColor(winner);
      }, 0);
    } else {
      setStep((s) => s + 1);
    }
  }

  function getTopColor(currentScores, lastOptionScores) {
    const combined = { ...currentScores };
    for (const c in lastOptionScores) {
      combined[c] += lastOptionScores[c];
    }
    let top = "yellow";
    let max = -Infinity;
    Object.keys(combined).forEach((c) => {
      if (combined[c] > max) {
        max = combined[c];
        top = c;
      }
    });
    return top;
  }

  if (resultColor) {
    const meta = COLOR_DESCRIPTIONS[resultColor];
    return (
      <section className="mx-auto rounded-2xl border p-6 shadow-sm bg-white">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold">My Color Personality</h1>
          <p className="text-sm text-gray-600">I just finished a short quiz.</p>
        </header>
        <div className={`rounded-xl border p-5 ${meta.className}`}>
          <h2 className="text-xl font-bold mb-2">My color is: {meta.name} 🎨</h2>
          <p className="leading-relaxed">{meta.blurb}</p>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => {
              setStep(0);
              setScores({ red: 0, blue: 0, yellow: 0, green: 0 });
              setResultColor(null);
            }}
            className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800"
          >
            Take again
          </button>
          <span className="text-xs text-gray-500">Built by me with React + Tailwind</span>
        </div>
      </section>
    );
  }

  const q = QUESTIONS[step];

  return (
    <section className="mx-auto rounded-2xl border p-6 shadow-sm bg-white">
      <header className="mb-4">
        <h1 className="text-2xl font-semibold">Color Personality Quiz</h1>
        <p className="text-sm text-gray-600">
          Answer a few fun questions and discover your color vibe.
        </p>
      </header>

      <div className="mb-6">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-2 bg-gray-900 transition-all"
            style={{ width: `${progress}%` }}
            aria-label={`Progress ${progress}%`}
          />
        </div>
        <div className="mt-2 text-xs text-gray-600">
          Question {step + 1} of {total}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-medium mb-3">{q.text}</h2>
        <div className="grid gap-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleChoose(opt)}
              className="w-full text-left rounded-xl border p-3 hover:border-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <footer className="flex items-center justify-end">
        <button
          onClick={() => setStep(0)}
          className="px-3 py-2 text-sm rounded-lg border hover:bg-gray-50"
        >
          Reset
        </button>
      </footer>
    </section>
  );
}
