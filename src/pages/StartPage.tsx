import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const StartPage = () => {
  const [n, setN] = useState<number>(2);
  const navigate = useNavigate();

  const handleConfirm = () => {
    if (n < 2 || n > 9) {
      alert("Veuillez choisir un nombre d'états entre 2 et 9");
      return;
    }

    localStorage.setItem("last_n", JSON.stringify(n));
    localStorage.removeItem("last_matrix");
    localStorage.removeItem("last_pi");
    localStorage.removeItem("last_k");
    
    navigate("/setup");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 relative overflow-hidden px-4">
      {/* زخرفة علوية ثابتة */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-purple-600 shadow-sm shadow-purple-200"></div>
      
      {/* الحاوية الرئيسية مع أنيميشن التكبير والظهور */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-purple-100 text-center border border-purple-50 w-full max-w-md relative z-10"
      >
        
        {/* أيقونة البرق المتحركة */}
        <motion.div 
          initial={{ rotate: -10 }}
          animate={{ rotate: 10 }}
          transition={{ repeat: Infinity, duration: 2, repeatType: "reverse", ease: "easeInOut" }}
          className="inline-flex items-center justify-center w-24 h-24 bg-purple-50 rounded-[2rem] mb-8 text-purple-600 shadow-inner"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-4xl font-black mb-3 text-slate-800 tracking-tight">
            Markov <span className="text-purple-600">Chain</span>
          </h1>
          <p className="mb-10 text-slate-500 font-medium">
            Simulateur de processus stochastiques
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* صندوق اختيار الرقم */}
          <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-inner group">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
              Nombre d'états (N)
            </label>
            
            <div className="flex items-center justify-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setN(Math.max(2, n - 1))}
                className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm text-xl font-black"
              >
                −
              </motion.button>
              
              <div className="relative">
                <input 
                  type="number" 
                  min="2" 
                  max="9"
                  value={n === 0 ? "" : n} 
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => setN(parseInt(e.target.value) || 0)}
                  className="w-20 h-16 text-center text-4xl font-black text-purple-600 bg-transparent outline-none pointer-events-none"
                />
                <motion.div 
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-purple-600/20 rounded-full"
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setN(Math.min(9, n + 1))}
                className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-purple-600 hover:border-purple-200 transition-all shadow-sm text-xl font-black"
              >
                +
              </motion.button>
            </div>
          </div>

          {/* زر البدء مع تأثيرات Framer Motion */}
          <motion.button 
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleConfirm}
            className="group w-full bg-purple-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-purple-100 flex items-center justify-center gap-3 transition-colors hover:bg-purple-700"
          >
            <span>Lancer la Simulation</span>
            <motion.svg 
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </motion.svg>
          </motion.button>
        </div>

        <p className="mt-10 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Modèle : 2 à 9 États autorisés
        </p>
      </motion.div>

      {/* لمسة فنية: دوائر خلفية مموهة */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-50 -z-0"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-50 -z-0"></div>
    </div>
  );
};

export default StartPage;