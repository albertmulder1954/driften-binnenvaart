"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { hoofdstukken } from "@/lib/hoofdstukken";
import { getProgress } from "@/lib/progress";
import ProgressBar from "@/components/ProgressBar";
import { CheckCircle, BookOpen, ClipboardList, BarChart2 } from "lucide-react";

const kleurMap = {
  teal: "border-teal-200 hover:border-teal-400 bg-white",
  cyan: "border-cyan-200 hover:border-cyan-400 bg-white",
};

const badgeMap = {
  teal: "bg-teal-100 text-teal-700",
  cyan: "bg-cyan-100 text-cyan-700",
};

export default function Home() {
  const [gelezen, setGelezen] = useState<number[]>([]);

  useEffect(() => {
    setGelezen(getProgress().gelezen);
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      {/* Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-teal-900 text-white p-8">
        <div className="text-4xl mb-3">⛵</div>
        <h1 className="text-2xl font-bold mb-2">Driften in de Binnenvaart</h1>
        <p className="text-slate-300 mb-4">
          Leer waarom binnenvaartschepen gevoelig zijn voor wind, hoe je driften
          herkent en wat je als schipper doet.
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="bg-white/10 rounded-full px-3 py-1">
            📚 8 hoofdstukken
          </span>
          <span className="bg-white/10 rounded-full px-3 py-1">
            ⏱️ ±30 minuten
          </span>
          <span className="bg-white/10 rounded-full px-3 py-1">
            🎓 MBO Binnenvaart
          </span>
        </div>
      </div>

      {/* Video */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-3">
          🎬 Introductievideo: Windstoten op het water
        </h2>
        <div className="relative w-full rounded-xl overflow-hidden shadow-md" style={{ paddingTop: "56.25%" }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/a6V33U6woFo"
            title="Windstoten op het water — driften van binnenvaartschepen"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      {/* Progress */}
      <ProgressBar />

      {/* Hoofdstukken grid */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          📖 Hoofdstukken
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {hoofdstukken.map((h) => {
            const gedaan = gelezen.includes(h.id);
            return (
              <Link
                key={h.id}
                href={`/hoofdstukken/${h.slug}`}
                className={`relative rounded-xl border-2 p-4 transition-all hover:shadow-md ${kleurMap[h.kleur]}`}
              >
                {gedaan && (
                  <CheckCircle className="absolute top-3 right-3 w-5 h-5 text-teal-500" />
                )}
                <div className="text-2xl mb-2">{h.emoji}</div>
                <div
                  className={`text-xs font-medium rounded-full px-2 py-0.5 inline-block mb-2 ${badgeMap[h.kleur]}`}
                >
                  Hoofdstuk {h.id} · {h.leertijd}
                </div>
                <h3 className="font-semibold text-slate-800 text-sm leading-tight mb-1">
                  {h.titel}
                </h3>
                <p className="text-xs text-slate-500">{h.ondertitel}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Actiebalk */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/quiz"
          className="flex items-center gap-3 bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-colors"
        >
          <ClipboardList className="w-6 h-6 text-teal-600 shrink-0" />
          <div>
            <p className="font-medium text-slate-800 text-sm">Eindquiz</p>
            <p className="text-xs text-slate-500">5 vragen, test je kennis</p>
          </div>
        </Link>
        <Link
          href="/glossarium"
          className="flex items-center gap-3 bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-colors"
        >
          <BookOpen className="w-6 h-6 text-cyan-600 shrink-0" />
          <div>
            <p className="font-medium text-slate-800 text-sm">Glossarium</p>
            <p className="text-xs text-slate-500">10 maritieme begrippen</p>
          </div>
        </Link>
        <Link
          href="/voortgang"
          className="flex items-center gap-3 bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-colors"
        >
          <BarChart2 className="w-6 h-6 text-teal-600 shrink-0" />
          <div>
            <p className="font-medium text-slate-800 text-sm">Voortgang</p>
            <p className="text-xs text-slate-500">Jouw voortgangsdashboard</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
