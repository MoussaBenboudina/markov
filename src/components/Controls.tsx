interface Props {
  t: number;
  k: number;
  setT: (v: number) => void;
  setK: (v: number) => void;
  onCalculate: () => void;
}

export const Controls: React.FC<Props> = ({
  t,
  k,
  setT,
  setK,
  onCalculate,
}) => (
  <div className="flex flex-col items-center p-2 bg-slate-50 rounded-xl shadow-sm border border-slate-100">
    {/* العنوان مع ترقيم الخطوة (الخطوة 3) */}


    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full max-w-lg">
      
      {/* خانة المدخل t */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Initial (t)</span>
        <div className="relative">
          <input
            type="number"
            value={t}
            onChange={(e) => setT(+e.target.value)}
            className="w-16 h-10 text-center font-medium border border-slate-200 rounded-md 
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                           outline-none transition-all bg-white text-slate-700 shadow-sm"/>
        </div>
      </div>

      <div className="hidden sm:block text-slate-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="ArrowRightIcon" />
          <path d="M13 5l7 7-7 7M5 5l7 7-7 7" />
        </svg>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Target (K)</span>
        <div className="relative">
          <input
            type="number"
            value={k}
            onChange={(e) => setK(+e.target.value)}
              className="w-16 h-10 text-center font-medium border border-slate-200 rounded-md 
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                           outline-none transition-all bg-white text-slate-700 shadow-sm"
          />
        </div>
      </div>
    </div>

    {/* زر الحساب الموحد */}
    <button
      onClick={onCalculate}
      className="mt-6 px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl 
                 shadow-lg shadow-slate-200 active:scale-95 transition-all flex items-center gap-2"
    >
      <span>Calculer</span>
      <span className="bg-white/20 px-2 py-0.5 rounded text-sm font-mono">π({k})</span>
    </button>

  
  </div>
);