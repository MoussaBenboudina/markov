import { useLocation, Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: true,
  theme: "default",
  themeVariables: {
    primaryColor: "#4f46e5",
    lineColor: "#4f46e5",
    fontSize: "12px",
    stateBkg: "#ffffff",
    stateBorder: "#4f46e5",
  },
});

const ResultPage: React.FC = () => {
  const location = useLocation();
  const diagramRef = useRef<HTMLDivElement>(null);

  const result =
    location.state?.result ||
    JSON.parse(localStorage.getItem("last_result") || "[]");

  const k =
    location.state?.k ??
    JSON.parse(localStorage.getItem("last_k") || "0");

  const matrix =
    location.state?.transitionMatrix ||
    JSON.parse(localStorage.getItem("last_matrix") || "[]");

  useEffect(() => {
    if (!diagramRef.current || matrix.length === 0) return;

    let graph = "stateDiagram-v2\n";
    graph += "direction LR\n";

    matrix.forEach((row: number[], i: number) => {
      row.forEach((prob: number, j: number) => {
        if (prob > 0) {
          graph += `S${i + 1} --> S${j + 1} : ${prob}\n`;
        }
      });
    });

    diagramRef.current.innerHTML = `<div class="mermaid">${graph}</div>`;
    mermaid.contentLoaded();
  }, [matrix]);

  if (!result.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow text-center w-full max-w-sm">
          <p className="text-slate-500 mb-6">Aucun résultat à afficher</p>
          <Link
            to="/"
            className="block w-full px-6 py-3 bg-indigo-600 text-white rounded-xl"
          >
            Retour
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
              Résultats – Chaîne de Markov
            </h1>
            <p className="text-sm md:text-base text-slate-500">
              Distribution après k étapes
            </p>
          </div>

          <div className="bg-white px-5 py-3 rounded-xl shadow border w-fit">
            <span className="text-xs text-slate-400 uppercase">Étape</span>
            <div className="text-xl font-bold text-indigo-600">k = {k}</div>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Probabilities */}
          <section className="bg-white rounded-2xl shadow border p-5">
            <h2 className="text-base md:text-lg font-bold text-slate-700 mb-5">
              Vecteur de Probabilité
            </h2>

            <div className="space-y-4">
              {result.map((p: number, i: number) => (
                <div key={i}>
                  <div className="flex justify-between text-sm md:text-base mb-1">
                    <span className="font-medium">
                      État S{i + 1}
                    </span>
                    <span className="font-bold text-indigo-600">
                      {(p * 100).toFixed(2)}%
                    </span>
                  </div>

                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 transition-all duration-700"
                      style={{ width: `${p * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Graph */}
          <section className="bg-white rounded-2xl shadow border p-5">
            <h2 className="text-base md:text-lg font-bold text-slate-700 mb-4">
              Graphe de Transition
            </h2>

            <div className="flex justify-center items-center min-h-[280px] overflow-auto">
              <div
                ref={diagramRef}
                className="scale-90 sm:scale-100 md:scale-110 transition-transform"
              />
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="pt-4">
          <Link
            to="/setup"
            className="block w-full md:w-auto text-center px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold shadow hover:bg-indigo-700 transition"
          >
            Modifier les paramètres
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default ResultPage;
