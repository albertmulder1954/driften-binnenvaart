"use client";

import { useEffect, useState } from "react";
import { getProgress } from "@/lib/progress";
import { hoofdstukken } from "@/lib/hoofdstukken";

export default function ProgressBar() {
  const [gelezen, setGelezen] = useState(0);
  const [quizGedaan, setQuizGedaan] = useState(false);
  const totaal = hoofdstukken.length;

  useEffect(() => {
    const p = getProgress();
    setGelezen(p.gelezen.length);
    setQuizGedaan(p.quizScore !== null);
  }, []);

  const pct = Math.round((gelezen / totaal) * 100);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-700">
          Voortgang hoofdstukken
        </span>
        <span className="text-sm text-teal-600 font-semibold">
          {gelezen}/{totaal} ({pct}%)
        </span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {quizGedaan && (
        <p className="text-xs text-teal-600 mt-2 font-medium">
          ✓ Eindquiz afgerond
        </p>
      )}
    </div>
  );
}
