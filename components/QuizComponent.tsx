"use client";

import { useState } from "react";
import { quizVragen } from "@/lib/quiz";
import { setQuizScore } from "@/lib/progress";
import { CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight } from "lucide-react";

export default function QuizComponent() {
  const [antwoorden, setAntwoorden] = useState<(number | null)[]>(
    Array(quizVragen.length).fill(null)
  );
  const [huidig, setHuidig] = useState(0);
  const [ingediend, setIngediend] = useState(false);
  const [score, setScore] = useState(0);

  const gekozen = antwoorden[huidig];
  const vraag = quizVragen[huidig];
  const totaal = quizVragen.length;

  function kiesOptie(idx: number) {
    if (gekozen !== null) return;
    const nieuw = [...antwoorden];
    nieuw[huidig] = idx;
    setAntwoorden(nieuw);
  }

  function volgende() {
    if (huidig < totaal - 1) {
      setHuidig(huidig + 1);
    } else {
      const goed = antwoorden.filter((a, i) => a === quizVragen[i].correct).length;
      setScore(goed);
      setQuizScore(goed);
      setIngediend(true);
    }
  }

  function herstart() {
    setAntwoorden(Array(totaal).fill(null));
    setHuidig(0);
    setIngediend(false);
    setScore(0);
  }

  const geslaagd = score >= 4;

  if (ingediend) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <Trophy
            className={`w-16 h-16 mx-auto mb-4 ${geslaagd ? "text-yellow-500" : "text-slate-400"}`}
          />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {geslaagd ? "Gefeliciteerd!" : "Bijna goed!"}
          </h2>
          <p className="text-4xl font-bold text-teal-600 mb-1">
            {score}/{totaal}
          </p>
          <p className="text-slate-600 mb-1">
            {Math.round((score / totaal) * 100)}% correct
          </p>
          <p className={`font-medium ${geslaagd ? "text-teal-700" : "text-orange-600"}`}>
            {geslaagd
              ? "Je hebt de module succesvol afgerond!"
              : "Herhaal de hoofdstukken en probeer het opnieuw."}
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-slate-700">Overzicht antwoorden</h3>
          {quizVragen.map((q, i) => {
            const jouw = antwoorden[i];
            const goed = jouw === q.correct;
            return (
              <div
                key={i}
                className={`rounded-xl border p-4 ${goed ? "border-teal-200 bg-teal-50" : "border-red-200 bg-red-50"}`}
              >
                <div className="flex items-start gap-3">
                  {goed ? (
                    <CheckCircle className="w-5 h-5 text-teal-600 mt-0.5 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <p className="font-medium text-slate-800 text-sm mb-1">{q.vraag}</p>
                    {!goed && (
                      <p className="text-sm text-red-700 mb-1">
                        Jouw antwoord: {jouw !== null ? q.opties[jouw] : "—"}
                      </p>
                    )}
                    <p className="text-sm text-teal-700">
                      Correct: {q.opties[q.correct]}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{q.uitleg}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={herstart}
          className="flex items-center gap-2 mx-auto px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors font-medium"
        >
          <RotateCcw className="w-4 h-4" />
          Opnieuw proberen
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-slate-500">
          Vraag {huidig + 1} van {totaal}
        </span>
        <div className="flex gap-1">
          {quizVragen.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                i < huidig
                  ? "bg-teal-500"
                  : i === huidig
                  ? "bg-teal-300"
                  : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      <h2 className="text-lg font-semibold text-slate-800">{vraag.vraag}</h2>

      <div className="space-y-3">
        {vraag.opties.map((optie, idx) => {
          const geselecteerd = gekozen === idx;
          const correct = gekozen !== null && idx === vraag.correct;
          const fout = geselecteerd && idx !== vraag.correct;

          return (
            <button
              key={idx}
              onClick={() => kiesOptie(idx)}
              disabled={gekozen !== null}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-colors text-sm ${
                correct
                  ? "border-teal-500 bg-teal-50 text-teal-800"
                  : fout
                  ? "border-red-400 bg-red-50 text-red-800"
                  : geselecteerd
                  ? "border-teal-400 bg-teal-50"
                  : gekozen !== null
                  ? "border-slate-200 bg-white text-slate-400 cursor-default"
                  : "border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50 cursor-pointer"
              }`}
            >
              <span className="font-medium mr-2 text-slate-400">
                {String.fromCharCode(65 + idx)}.
              </span>
              {optie}
            </button>
          );
        })}
      </div>

      {gekozen !== null && (
        <div className={`rounded-xl p-4 text-sm ${gekozen === vraag.correct ? "bg-teal-50 border border-teal-200 text-teal-800" : "bg-orange-50 border border-orange-200 text-orange-800"}`}>
          <p className="font-medium mb-1">
            {gekozen === vraag.correct ? "✓ Correct!" : "✗ Niet helemaal..."}
          </p>
          <p>{vraag.uitleg}</p>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={volgende}
          disabled={gekozen === null}
          className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {huidig < totaal - 1 ? "Volgende vraag" : "Bekijk resultaat"}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
