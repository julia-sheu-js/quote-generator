"use client";

import { useState } from "react";

const subjects = [
  "Truth",
  "Consciousness",
  "Freedom",
  "Suffering",
  "Time",
  "Reality",
  "Desire",
  "Identity",
  "Knowledge",
  "Existence",
];

const verbs = [
  "is not something we find, but something we create",
  "reveals itself only to those who question it",
  "exists beyond the limits of language",
  "is shaped by the choices we refuse to see",
  "cannot be understood without contradiction",
  "emerges when certainty dissolves",
];

const endings = [
  "in the silence between thoughts.",
  "when we confront our own illusions.",
  "through the tension of opposites.",
  "at the edge of uncertainty.",
  "in moments of quiet reflection.",
  "when meaning is no longer imposed.",
];

function generateQuote() {
  const subject = subjects[Math.floor(Math.random() * subjects.length)];
  const verb = verbs[Math.floor(Math.random() * verbs.length)];
  const ending = endings[Math.floor(Math.random() * endings.length)];

  return `${subject} ${verb} ${ending}`;
}

export default function Page() {
  const [quote, setQuote] = useState(generateQuote());

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900 text-white px-6">
      <div className="max-w-2xl text-center space-y-8">
        <h1 className="text-5xl font-bold">Philosophical Quote Generator</h1>

        <p className="text-xl italic leading-relaxed">
          “{quote}”
        </p>

        <button
          onClick={() => setQuote(generateQuote())}
          className="px-6 py-3 bg-yellow-200 text-black rounded-2xl hover:bg-yellow-400 transition"
        >
          Generate New Quote
        </button>
      </div>
    </main>
  );
}