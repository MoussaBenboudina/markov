interface Props {
  k: number;
  setK: (v: number) => void;
  onCalculate: () => void;
}

export const Controls: React.FC<Props> = ({
  k,
  setK,
  onCalculate,
}) => (
  <div className="flex flex-col items-center p-2 bg-white rounded-xl shadow-sm border border-slate-100">
    
    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full max-w-lg p-4">
      
      {/* تم حذف خانة t بالكامل مع الأيقونة والمسافات الزائدة */}
      
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Target (K)</span>
        <div className="relative">
          <input
            type="number"
            value={k}
            min="1"
            onChange={(e) => setK(Math.max(1, +e.target.value))}
            className="w-16 h-10 text-center font-medium border border-slate-200 rounded-md 
                       focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                       outline-none transition-all bg-white text-slate-700 shadow-sm"
          />
        </div>
      </div>
    </div>

    {/* زر الحساب بنفس التصميم الأصلي */}
    <button
      onClick={onCalculate}
      className="mt-2 mb-4 px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl 
                 shadow-lg shadow-slate-200 active:scale-95 transition-all flex items-center gap-2"
    >
      <span>Calculer</span>
      <span className="bg-white/20 px-2 py-0.5 rounded text-sm font-mono">π({k})</span>
    </button>
  </div>
);

export default Controls;