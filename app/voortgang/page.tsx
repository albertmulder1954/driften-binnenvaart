"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProgress, resetProgress } from "@/lib/progress";
import { hoofdstukken } from "@/lib/hoofdstukken";
import { CheckCircle, Circle, Trophy, RotateCcw } from "lucide-react";

export default function VoortgangPage() {
  const [gelezen, setGelezen] = useState<number[]>([]);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  useEffect(() => {
    const p = getProgress();
    setGelezen(p.gelezen);
    setQuizScore(p.quizScore);
  }, []);

  function handleReset() {
    if (confirm("Weet je zeker dat je alle voortgang wilt wissen?")) {
      resetProgress();
      setGelezen([]);
      setQuizScore(null);
    }
  }

  const pct = Math.round((gelezen.length / hoofdstukken.length) * 100);
  const quizGeslaagd = quizScore !== null && quizScore >= 4;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          📊 Voortgang
        </h1>
        <p className="text-slate-600">
          Overzicht van jouw voortgang in de module Driften in de Binnenvaart.
        </p>
      </div>

      {/* Samenvatting */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <p className="text-3xl font-bold text-teal-600">{gelezen.length}</p>
          <p className="text-xs text-slate-500 mt-1">van {hoofdstukken.length} hoofdstukken</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <p className="text-3xl font-bold text-teal-600">{pct}%</p>
          <p className="text-xs text-slate-500 mt-1">voortgang</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center col-span-2 sm:col-span-1">
          {quizScore !== null ? (
            <>
              <p className={`text-3xl font-bold ${quizGeslaagd ? "text-teal-600" : "text-orange-500"}`}>
                {quizScore}/5
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {quizGeslaagd ? "Quiz geslaagd ✓" : "Quiz geprobeerd"}
              </p>
            </>
          ) : (
            <>
              <p className="text-3xl font-bold text-slate-300">—</p>
              <p className="text-xs text-slate-500 mt-1">Quiz nog niet gedaan</p>
            </>
          )}
        </div>
      </div>

      {/* Hoofdstukken overzicht */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-800 mb-4">Hoofdstukken</h2>
        <div className="space-y-2">
          {hoofdstukken.map((h) => {
            const gedaan = gelezen.includes(h.id);
            return (
              <Link
                key={h.id}
                href={`/hoofdstukken/${h.slug}`}
                className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50 transition-colors"
              >
                {gedaan ? (
                  <CheckCircle className="w-5 h-5 text-teal-500 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                )}
                <span className="text-sm">{h.emoji}</span>
                <span
                  className={`text-sm flex-1 ${gedaan ? "text-slate-800" : "text-slate-500"}`}
                >
                  {h.titel}
                </span>
                <span className="text-xs text-slate-400">{h.leertijd}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quiz status */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-3">
          <Trophy
            className={`w-6 h-6 shrink-0 ${quizGeslaagd ? "text-yellow-500" : "text-slate-300"}`}
          />
          <div className="flex-1">
            <p className="font-semibold text-slate-800">Eindquiz</p>
            <p className="text-sm text-slate-500">
              {quizScore === null
                ? "Nog niet gedaan"
                : `Score: ${quizScore}/5 — ${quizGeslaagd ? "Geslaagd!" : "Niet geslaagd (minimaal 4/5 nodig)"}`}
            </p>
          </div>
          <Link
            href="/quiz"
            className="text-sm text-teal-600 hover:text-teal-700 font-medium"
          >
            {quizScore === null ? "Starten →" : "Opnieuw →"}
          </Link>
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={handleReset}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-500 transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        Voortgang wissen
      </button>
    </div>
  );
}
