import { useLocation, Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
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

  // جلب البيانات من state أو localStorage
  const result =
    location.state?.result ||
    JSON.parse(localStorage.getItem("last_result") || "[]");

  const k =
    location.state?.k ??
    JSON.parse(localStorage.getItem("last_k") || "0");

  const matrix =
    location.state?.transitionMatrix ||
    JSON.parse(localStorage.getItem("last_matrix") || "[]");

  // الحالة الخاصة بالقيم المتحركة
  const [animatedResult, setAnimatedResult] = useState<number[]>([]);

  // 1. تأثير حركة الأرقام والأعمدة
  useEffect(() => {
    if (result.length === 0) return;

    // تهيئة المصفوفة بأصفار في البداية
    setAnimatedResult(new Array(result.length).fill(0));

    const duration = 1500; // مدة الحركة (1.5 ثانية)
    const frameRate = 1000 / 60; // 60 إطار في الثانية
    const totalFrames = duration / frameRate;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      
      // معادلة Ease-Out لتبدأ الحركة سريعة ثم تتباطأ
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);

      if (frame <= totalFrames) {
        const nextValues = result.map((p: number) => p * easeOutCubic);
        setAnimatedResult(nextValues);
      } else {
        setAnimatedResult(result);
        clearInterval(timer);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [result]);

  // 2. تأثير رسم مخطط Mermaid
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

          {/* Probabilities Section with Animation */}
          <section className="bg-white rounded-2xl shadow border p-5">
            <h2 className="text-base md:text-lg font-bold text-slate-700 mb-5">
              Vecteur de Probabilité
            </h2>

            <div className="space-y-4">
              {animatedResult.map((p: number, i: number) => (
                <div key={i}>
                  <div className="flex justify-between text-sm md:text-base mb-1">
                    <span className="font-medium">
                      État S{i + 1}
                    </span>
                    <span className="font-bold  bg-purple-600font-mono">
                      {(p * 100).toFixed(2)}%
                    </span>
                  </div>

                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full  bg-purple-600 shadow-[0_0_10px_rgba(79,70,229,0.4)] transition-none"
                      style={{ width: `${p * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Graph Section */}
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
       <footer className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto min-w-[200px] text-center px-8 py-4 bg-purple-600 text-white rounded-xl font-bold shadow-lg shadow-purple-200 hover:bg-purple-700 hover:-translate-y-1 transition-all duration-300"
          >
            Nouvelle simulation
          </Link>
          
          <Link
            to="/setup"
            className="w-full sm:w-auto min-w-[200px] text-center px-8 py-4 bg-white text-purple-600 border-2 border-purple-600 rounded-xl font-bold shadow-sm hover:bg-purple-50 hover:-translate-y-1 transition-all duration-300"
          >
            Modifier les paramètres
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default ResultPage;