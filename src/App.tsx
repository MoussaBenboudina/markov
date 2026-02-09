import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { multiplyVectorMatrix } from "./utils/markov";
import { TransitionMatrix } from "./components/TransitionMatrix";
import { StateVector } from "./components/StateVector";
import { Controls } from "./components/Controls";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import ResultPage from "./pages/ResultPage";
import StartPage from "./pages/StartPage";

/* إعدادات الأنيميشن المتجاوبة */
const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const Home = () => {
  const navigate = useNavigate();
  const [n, setN] = useState<number>(0);
  const [confirmed, setConfirmed] = useState<boolean>(false);
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [pi, setPi] = useState<number[]>([]);
  const [k, setK] = useState<number>(1);

  /* 1. تحميل البيانات */
  useEffect(() => {
    const savedN = localStorage.getItem("last_n");
    if (!savedN) { navigate("/"); return; }
    setN(JSON.parse(savedN));
    setConfirmed(true);

    const savedMatrix = localStorage.getItem("last_matrix");
    const savedPi = localStorage.getItem("last_pi");
    const savedK = localStorage.getItem("last_k");

    if (savedMatrix) setMatrix(JSON.parse(savedMatrix));
    if (savedPi) setPi(JSON.parse(savedPi));
    if (savedK) setK(JSON.parse(savedK));
  }, [navigate]);

  /* 2. تهيئة المصفوفة */
  useEffect(() => {
    if (!confirmed || n === 0) return;
    setMatrix((prev) => prev.length === n ? prev : Array(n).fill(0).map(() => Array(n).fill(0)));
    setPi((prev) => prev.length === n ? prev : Array(n).fill(0));
  }, [confirmed, n]);

  /* 3. الحفظ التلقائي */
  useEffect(() => {
    if (confirmed && n > 0) {
      localStorage.setItem("last_matrix", JSON.stringify(matrix));
      localStorage.setItem("last_pi", JSON.stringify(pi));
      localStorage.setItem("last_k", JSON.stringify(k));
    }
  }, [matrix, pi, k, confirmed, n]);

  /* 4. الحساب */
  const calculate = () => {
    for (let i = 0; i < matrix.length; i++) {
      const rowSum = matrix[i].reduce((sum, val) => sum + val, 0);
      if (Math.abs(rowSum - 1) > 0.001) {
        alert(`Erreur : La somme de la ligne ${i + 1} est ${rowSum.toFixed(3)}. Elle doit être égale à 1.`);
        return;
      }
    }
    let current = [...pi];
    for (let i = 0; i < k; i++) { current = multiplyVectorMatrix(current, matrix); }
    localStorage.setItem("last_result", JSON.stringify(current));
    navigate("/result", { state: { result: current, k: k, transitionMatrix: matrix } });
  };

  return (
    <div className="min-h-screen bg-slate-50 px-2 sm:px-4 py-4 sm:py-8 font-sans overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-8">

        {/* Header -Responsive */}
        <motion.header 
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-white p-4 sm:p-5 rounded-3xl shadow-sm border border-slate-200"
        >
          <button
            onClick={() => navigate("/")}
            className="w-full sm:w-auto bg-slate-800 text-white px-5 py-2.5 rounded-2xl hover:bg-black transition-all font-bold active:scale-95 shadow-md text-sm"
          >
            ← Modifier N (N = {n})
          </button>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 text-center uppercase tracking-tighter">
            Markov <span className="text-purple-600">Chain</span>
          </h2>
        </motion.header>

        {confirmed && matrix.length === n && (
          <div className="space-y-6">
            
            {/* 1. مصفوفة الانتقال - تحسين العرض للهاتف */}
            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-4 sm:p-8 rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Matrice P</h3>
                <span className="text-[10px] bg-purple-50 text-purple-600 px-2 py-1 rounded-lg font-bold">Probabilités</span>
              </div>
              
              <div className="overflow-x-auto pb-4 custom-scrollbar">
                <div className="min-w-fit mx-auto transform scale-[0.85] sm:scale-100 origin-top transition-transform">
                  <TransitionMatrix matrix={matrix} setMatrix={setMatrix} />
                </div>
              </div>
            </motion.section>
            
            {/* 2. المتجه الابتدائي */}
            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-4 sm:p-8 rounded-[2rem] shadow-sm border border-slate-200"
            >
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Vecteur Initial π₀</h3>
              <div className="overflow-x-auto pb-2">
                <div className="min-w-fit transform scale-95 sm:scale-100 origin-left">
                  <StateVector pi={pi} setPi={setPi} />
                </div>
              </div>
            </motion.section>
            
            {/* 3. أدوات التحكم */}
            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pb-12"
            >
              <div className="bg-white p-4 sm:p-8 rounded-[2rem] shadow-lg shadow-purple-50 border border-purple-100">
                <Controls k={k} setK={setK} onCalculate={calculate} />
              </div>
            </motion.section>

          </div>
        )}
      </div>
    </div>
  );
};

/* الموجه الرئيسي للراوتر */
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/setup" element={<Home />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </Router>
  );
};

export default App;