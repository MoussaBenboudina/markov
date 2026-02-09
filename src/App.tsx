import { useEffect, useState } from "react";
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


const Home = () => {
  const navigate = useNavigate();

  const [n, setN] = useState<number>(0);
  const [confirmed, setConfirmed] = useState<boolean>(false);
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [pi, setPi] = useState<number[]>([]);
  const [t, setT] = useState<number>(0);
  const [k, setK] = useState<number>(1);

  /* ===== Load saved data ===== */
  useEffect(() => {
    const savedN = localStorage.getItem("last_n");
    if (!savedN) {
      navigate("/");
      return;
    }

    setN(JSON.parse(savedN));
    setConfirmed(true);

    const savedMatrix = localStorage.getItem("last_matrix");
    const savedPi = localStorage.getItem("last_pi");
    const savedT = localStorage.getItem("last_t");
    const savedK = localStorage.getItem("last_k");

    if (savedMatrix) setMatrix(JSON.parse(savedMatrix));
    if (savedPi) setPi(JSON.parse(savedPi));
    if (savedT) setT(JSON.parse(savedT));
    if (savedK) setK(JSON.parse(savedK));
  }, [navigate]);

  /* ===== Init matrix & vector ===== */
  useEffect(() => {
    if (!confirmed || n === 0) return;

    setMatrix((prev) =>
      prev.length === n ? prev : Array(n).fill(0).map(() => Array(n).fill(0))
    );

    setPi((prev) =>
      prev.length === n ? prev : Array(n).fill(0)
    );
  }, [confirmed, n]);

  /* ===== Auto-save ===== */
  useEffect(() => {
    if (confirmed && n > 0) {
      localStorage.setItem("last_matrix", JSON.stringify(matrix));
      localStorage.setItem("last_pi", JSON.stringify(pi));
      localStorage.setItem("last_t", JSON.stringify(t));
      localStorage.setItem("last_k", JSON.stringify(k));
    }
  }, [matrix, pi, t, k, confirmed, n]);

const calculate = () => {
  // 1. التحقق من أن مجموع كل سطر يساوي 1 تماماً
  for (let i = 0; i < matrix.length; i++) {
    const rowSum = matrix[i].reduce((sum, val) => sum + val, 0);
    
    // نستخدم Math.abs للتعامل مع أخطاء الحسابات العشرية البسيطة
    if (Math.abs(rowSum - 1) > 0.001) {
      alert(`Erreur : La somme de la ligne ${i + 1} est ${rowSum.toFixed(3)}. Elle doit être égale à 1.`);
      return; // توقف هنا ولا تذهب لصفحة النتائج
    }
  }

  // 2. التحقق من صحة k و t
  const power = k - t;
  if (power <= 0) {
    alert("K doit être supérieur à t");
    return;
  }

  // 3. الحسابات
  let current = [...pi];
  for (let i = 0; i < power; i++) {
    current = multiplyVectorMatrix(current, matrix);
  }

  // 4. الحفظ والانتقال
  localStorage.setItem("last_result", JSON.stringify(current));
  navigate("/result", {
    state: { 
      result: current, 
      k, 
      transitionMatrix: matrix 
    },
  });
};

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => navigate("/")}
            className="w-full sm:w-auto bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
          >
            ← Modifier N (N = {n})
          </button>

          <h2 className="text-xl sm:text-2xl font-black text-center sm:text-right">
            Chaîne de Markov
          </h2>
        </header>

        {/* Content */}
        {confirmed && matrix.length === n && (
          <div
            style={{ direction: "ltr" }}
            className="space-y-6"
          >
            <TransitionMatrix matrix={matrix} setMatrix={setMatrix} />
            <StateVector pi={pi} setPi={setPi} />
            <Controls
              k={k}
              setK={setK}
              onCalculate={calculate}
            />
          </div>
        )}
      </div>
    </div>
  );
};

/* =======================
    App Router
======================= */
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
