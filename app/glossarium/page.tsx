import { begrippen } from "@/lib/glossarium";

export const metadata = {
  title: "Glossarium — Driften in de Binnenvaart",
};

export default function GlossariumPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          📚 Glossarium
        </h1>
        <p className="text-slate-600">
          Begrippenlijst met 10 maritieme termen uit de module over driften.
        </p>
      </div>

      <div className="space-y-3">
        {begrippen.map((b, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-slate-200 p-4"
          >
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-7 h-7 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h2 className="font-semibold text-slate-900 mb-1">{b.term}</h2>
                <p className="text-sm text-slate-600">{b.definitie}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
