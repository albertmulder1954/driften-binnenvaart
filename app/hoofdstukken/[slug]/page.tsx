"use client";

import { use, useEffect } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getHoofdstuk, hoofdstukken } from "@/lib/hoofdstukken";
import { markGelezen } from "@/lib/progress";
import { ChevronLeft, ChevronRight, Lightbulb, Clock } from "lucide-react";

function renderInhoud(tekst: string) {
  return tekst.split("\n\n").map((blok, i) => {
    const regels = blok.split("\n");
    const isBulletBlok = regels.some((r) => r.startsWith("• "));

    if (isBulletBlok) {
      return (
        <ul key={i} className="list-none space-y-1.5 my-3">
          {regels.map((r, j) =>
            r.startsWith("• ") ? (
              <li key={j} className="flex items-start gap-2 text-slate-700">
                <span className="text-teal-500 mt-1 shrink-0">•</span>
                <span dangerouslySetInnerHTML={{ __html: boldify(r.slice(2)) }} />
              </li>
            ) : (
              <p key={j} className="text-slate-700" dangerouslySetInnerHTML={{ __html: boldify(r) }} />
            )
          )}
        </ul>
      );
    }

    return (
      <p
        key={i}
        className="text-slate-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: boldify(blok) }}
      />
    );
  });
}

function boldify(tekst: string): string {
  return tekst.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

export default function HoofdstukPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const h = getHoofdstuk(slug);

  if (!h) notFound();

  useEffect(() => {
    markGelezen(h.id);
  }, [h.id]);

  const idx = hoofdstukken.findIndex((x) => x.slug === slug);
  const vorige = idx > 0 ? hoofdstukken[idx - 1] : null;
  const volgende = idx < hoofdstukken.length - 1 ? hoofdstukken[idx + 1] : null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-teal-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-800 font-medium">{h.titel}</span>
      </div>

      {/* Header */}
      <div>
        <div className="text-4xl mb-2">{h.emoji}</div>
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`text-xs font-medium rounded-full px-2.5 py-0.5 ${
              h.kleur === "teal"
                ? "bg-teal-100 text-teal-700"
                : "bg-cyan-100 text-cyan-700"
            }`}
          >
            Hoofdstuk {h.id}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Clock className="w-3 h-3" />
            {h.leertijd}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{h.titel}</h1>
        <p className="text-slate-500 mt-1">{h.ondertitel}</p>
      </div>

      {/* Secties */}
      <div className="space-y-6">
        {h.secties.map((s, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 mb-3 text-base">
              {s.titel}
            </h2>
            <div className="space-y-3">{renderInhoud(s.inhoud)}</div>
          </div>
        ))}
      </div>

      {/* Praktijktip */}
      <div className="flex gap-3 bg-teal-50 border border-teal-200 rounded-xl p-4">
        <Lightbulb className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-teal-800 mb-1">Praktijktip</p>
          <p className="text-sm text-teal-700">{h.praktijktip}</p>
        </div>
      </div>

      {/* Navigatie */}
      <div className="flex gap-4 pt-2">
        {vorige ? (
          <Link
            href={`/hoofdstukken/${vorige.slug}`}
            className="flex-1 flex items-center gap-2 bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Vorige</p>
              <p className="text-sm font-medium text-slate-800 truncate">
                {vorige.titel}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex-1 flex items-center gap-2 bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-400 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Terug naar</p>
              <p className="text-sm font-medium text-slate-800">Home</p>
            </div>
          </Link>
        )}

        {volgende ? (
          <Link
            href={`/hoofdstukken/${volgende.slug}`}
            className="flex-1 flex items-center justify-end gap-2 bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-colors"
          >
            <div className="min-w-0 text-right">
              <p className="text-xs text-slate-500">Volgende</p>
              <p className="text-sm font-medium text-slate-800 truncate">
                {volgende.titel}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </Link>
        ) : (
          <Link
            href="/quiz"
            className="flex-1 flex items-center justify-end gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl p-4 transition-colors"
          >
            <div className="text-right">
              <p className="text-xs text-teal-200">Klaar!</p>
              <p className="text-sm font-medium">Ga naar de eindquiz</p>
            </div>
            <ChevronRight className="w-5 h-5 shrink-0" />
          </Link>
        )}
      </div>
    </div>
  );
}
