import React from "react";

interface Props {
  pi: number[];
  setPi: (v: number[]) => void;
}

export const StateVector: React.FC<Props> = ({ pi, setPi }) => {
  
  const updateValue = (index: number, value: string) => {
    const newPi = [...pi];
    
    let newValue = Math.max(0, parseFloat(value) || 0);

    const totalWithoutIndex = newPi.reduce(
      (sum, v, i) => (i === index ? sum : sum + v),
      0
    );

    const maxAllowed = Math.max(0, 1 - totalWithoutIndex);

    if (newValue > maxAllowed) {
      newValue = parseFloat(maxAllowed.toFixed(3));
    }

    newPi[index] = parseFloat(newValue.toFixed(3));
    setPi(newPi);
  };

  const piSum = pi.reduce((a, b) => a + b, 0);
  const isValid = Math.abs(piSum - 1) < 0.001;

  return (
    <div className={`flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border-2 transition-all duration-500 ${
      isValid 
        ? "border-green-500 shadow-lg shadow-green-50" 
        : "border-slate-200"
    }`}>
      
      {/* العنوان مع تغيير لون الدائرة عند التحقق */}
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className={`flex items-center justify-center w-6 h-6 text-white text-xs rounded-full shadow-sm transition-colors duration-500 font-bold ${
          isValid ? "bg-green-600" : "bg-purple-600 shadow-purple-200"
        }`}>
          2
        </span>
        Vecteur d'état initial (π₀)
        {isValid && <span className="text-green-600 text-sm animate-bounce ml-2">✓ Prêt</span>}
      </h3>

      <div className={`relative flex items-center transition-all duration-500 rounded-3xl p-4 ${
        !isValid ? "bg-red-50/50" : "bg-green-50/30"
      }`}>
        {/* القوس الأيسر الرياضي - يتغير لونه مع الحالة */}
        <div className={`w-3 self-stretch border-l-4 border-t-4 border-b-4 rounded-l-2xl transition-colors duration-500 ${
          isValid ? "border-green-300" : "border-slate-300"
        }`}></div>

        <div className="flex gap-4 px-4 py-2">
          {pi.map((val, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <input
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={val}
                placeholder="0"
                onFocus={(e) => e.target.select()}
                onChange={(e) => updateValue(i, e.target.value)}
                className={`w-16 h-12 text-center font-bold border rounded-xl outline-none transition-all
                  ${!isValid 
                    ? "border-red-200 focus:ring-2 focus:ring-red-400 bg-white" 
                    : "border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 bg-white text-purple-700"
                  }`}
              />
              <span className={`text-[10px] font-black uppercase tracking-tighter transition-colors ${
                isValid ? "text-green-600" : "text-slate-400"
              }`}>
                État {i + 1}
              </span>
            </div>
          ))}
        </div>

        {/* القوس الأيمن الرياضي */}
        <div className={`w-3 self-stretch border-r-4 border-t-4 border-b-4 rounded-r-2xl transition-colors duration-500 ${
          isValid ? "border-green-300" : "border-slate-300"
        }`}></div>

        {/* مؤشر المجموع الذكي */}
        <div className="ml-6 flex flex-col items-center">
            <div 
              className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all border ${
                isValid 
                  ? "bg-green-100 text-green-700 border-green-200 shadow-sm shadow-green-50" 
                  : "bg-red-100 text-red-600 animate-pulse border-red-200 shadow-sm shadow-red-50"
              }`}
            >
              Σ = {piSum.toFixed(2)}
              {isValid ? "✓" : "⚠️"}
            </div>
        </div>
      </div>
      
      <p className={`mt-6 text-[11px] font-medium uppercase tracking-widest italic transition-colors ${
        isValid ? "text-green-600" : "text-slate-400"
      }`}>
        {isValid ? "Configuration Validée" : "Probabilités initiales (Total = 1.00)"}
      </p>
    </div>
  );
};