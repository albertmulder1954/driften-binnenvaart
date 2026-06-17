import QuizComponent from "@/components/QuizComponent";

export const metadata = {
  title: "Eindquiz — Driften in de Binnenvaart",
};

export default function QuizPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          📝 Eindquiz
        </h1>
        <p className="text-slate-600">
          Test je kennis over driften. Je hebt 4 van de 5 vragen goed nodig om
          de module te voltooien.
        </p>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <QuizComponent />
      </div>
    </div>
  );
}
