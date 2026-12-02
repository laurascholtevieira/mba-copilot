'use client';

import { FileText } from 'lucide-react';
import { useState } from 'react';
import type { QuizQuestion } from '../types';

/** A multiple-choice quiz in the chat: one question at a time, then the score. */
export default function QuizCard({ questions }: { questions: QuizQuestion[] }) {
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  if (current >= questions.length) {
    return (
      <div className="text-center py-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">Quiz complete</p>
        <p className="mt-1 text-3xl font-semibold text-columbia-600">
          {score} / {questions.length}
        </p>
      </div>
    );
  }

  const q = questions[current];
  const answered = picked !== null;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setCurrent((c) => c + 1);
    setPicked(null);
  };

  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-700">
        <span className="w-1 h-4 bg-columbia-500 rounded"></span>
        Question {current + 1} of {questions.length}
      </p>
      <p className="mt-2 font-medium text-slate-800">{q.question}</p>
      <div className="mt-3 space-y-2">
        {q.options.map((option, i) => {
          const style = !answered
            ? 'border-slate-200 hover:border-columbia-400 hover:bg-columbia-50'
            : i === q.answer
              ? 'border-green-400 bg-green-50 text-green-800'
              : i === picked
                ? 'border-red-300 bg-red-50 text-red-800'
                : 'border-slate-200 text-slate-400';
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={`w-full text-left text-sm px-3 py-2 border rounded-lg transition-colors ${style}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-3 text-sm text-slate-700">
          <p className={`font-semibold ${picked === q.answer ? 'text-green-700' : 'text-red-700'}`}>
            {picked === q.answer ? 'Right!' : 'Not quite.'}
          </p>
          <p className="mt-1">{q.explanation}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <FileText className="w-3.5 h-3.5 text-columbia-600 flex-shrink-0" />
            {q.source}
          </p>
          <button
            onClick={next}
            className="mt-3 px-3 py-1.5 text-sm bg-columbia-600 text-white rounded-lg hover:bg-columbia-700 transition-colors"
          >
            {current + 1 < questions.length ? 'Next question' : 'See my score'}
          </button>
        </div>
      )}
    </div>
  );
}
