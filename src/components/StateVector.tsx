interface Props {
  pi: number[];
  setPi: (v: number[]) => void;
}

export const StateVector: React.FC<Props> = ({ pi, setPi }) => {
  const updateValue = (index: number, value: string) => {
    const newPi = [...pi];
    newPi[index] = parseFloat(value) || 0;
    setPi(newPi);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-slate-50 rounded-xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <span className="text-purple-600">2.</span> Vecteur d'état π(t)
      </h3>

      <div className="relative flex items-center group">
        {/* القوس الأيسر */}
        <div className="w-3 h-full border-l-2 border-t-2 border-b-2 border-slate-400 rounded-l-lg self-stretch"></div>

        <div className="flex gap-3 px-3 py-2">
          {pi.map((val, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <input
                type="number"
                step="0.01"
                value={val}
                onChange={(e) => updateValue(i, e.target.value)}
                className="w-16 h-10 text-center font-medium border border-slate-200 rounded-md 
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                           outline-none transition-all bg-white text-slate-700 shadow-sm"
              />
              <span className="text-xs text-slate-400 font-mono">π({i})</span>
            </div>
          ))}
        </div>

        {/* القوس الأيمن */}
        <div className="w-3 h-full border-r-2 border-t-2 border-b-2 border-slate-400 rounded-r-lg self-stretch"></div>
      </div>
      
      {/* ملاحظة مساعدة تظهر أسفل المتجه */}
      <p className="mt-4 text-xs text-slate-500 italic">
        أدخل قيم الاحتمالات الأولية لكل حالة
      </p>
    </div>
  );
};