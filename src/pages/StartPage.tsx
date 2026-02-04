import { useState } from "react";
import { useNavigate } from "react-router-dom";

const StartPage = () => {
  const [n, setN] = useState<number>(2);
  const navigate = useNavigate();

  const handleConfirm = () => {
    if (n < 2 || n > 9) {
      alert("N doit être entre 2 et 9");
      return;
    }

    // حفظ القيمة الجديدة وتصفير البيانات القديمة لتجنب تضارب الحجم
    localStorage.setItem("last_n", JSON.stringify(n));
    localStorage.removeItem("last_matrix");
    localStorage.removeItem("last_pi");
    
    // الانتقال لصفحة الإدخال
    navigate("/setup");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center border border-gray-200">
        <h1 className="text-3xl font-black mb-6 text-gray-800">Chaîne de Markov</h1>
        <p className="mb-4 text-gray-600 font-medium">Entrez le nombre d'états (N) :</p>
        
        <input 
          type="number" 
          min="2" 
          max="9"
          value={n} 
          onChange={(e) => setN(parseInt(e.target.value) || 0)}
          className="border-2 border-blue-500 p-3 rounded-lg w-24 text-center text-2xl mb-8 focus:ring-4 focus:ring-blue-200 outline-none transition-all"
        />

        <button 
          onClick={handleConfirm}
          className="block w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transform hover:scale-105 transition-all shadow-lg"
        >
          Confirmer et Continuer
        </button>
      </div>
    </div>
  );
};

// 🔹 هذا هو السطر الناقص الذي يسبب الخطأ لديك
export default StartPage;