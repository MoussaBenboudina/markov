import React from "react";

interface Props {
  matrix: number[][];
  setMatrix: (m: number[][]) => void;
}

export const TransitionMatrix: React.FC<Props> = ({ matrix, setMatrix }) => {
  
  const updateValue = (i: number, j: number, value: string) => {
    const newMatrix = matrix.map((row) => [...row]);
    
    let newValue = Math.max(0, parseFloat(value) || 0);

    const rowSumWithoutJ = newMatrix[i].reduce(
      (sum, v, index) => (index === j ? sum : sum + v),
      0
    );

    const maxAllowed = Math.max(0, 1 - rowSumWithoutJ);

    if (newValue > maxAllowed) {
      newValue = parseFloat(maxAllowed.toFixed(3));
    }

    newMatrix[i][j] = parseFloat(newValue.toFixed(3));
    setMatrix(newMatrix);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="flex items-center justify-center w-6 h-6 bg-purple-600 text-white text-xs rounded-full">1</span>
        Matrice de transition (P)
      </h3>

      <div className="relative flex items-center px-6 py-4 border-l-4 border-r-4 border-slate-300 rounded-[2rem] bg-slate-50/50">
        <div className="flex flex-col gap-3">
          {matrix.map((row, i) => {
            const rowSum = row.reduce((a, b) => a + b, 0);
            const isRowValid = Math.abs(rowSum - 1) < 0.001;

            return (
              <div 
                key={i} 
                className={`flex gap-3 items-center p-2 rounded-xl transition-all duration-300 ${
                  !isRowValid ? "bg-red-50" : "hover:bg-slate-100"
                }`}
              >
                <div className="flex gap-2">
                  {row.map((val, j) => (
                    <input
                      key={j}
                      type="number"
                      min="0"
                      max="1"
                      step="0.1"
                      // نستخدم "0" كقيمة افتراضية إذا كان الحقل فارغاً
                      value={val}
                      placeholder="0"
                      // 🔹 ميزة تحديد النص عند الضغط (Focus) لوضع السهم فوق القيمة مباشرة
                      onFocus={(e) => e.target.select()}
                      onChange={(e) => updateValue(i, j, e.target.value)}
                      className={`w-16 h-10 text-center font-medium border rounded-lg outline-none transition-all
                        ${!isRowValid 
                          ? "border-red-200 focus:ring-2 focus:ring-red-500 bg-white" 
                          : "border-slate-200 focus:ring-2 focus:ring-indigo-500 bg-white"
                        }`}
                    />
                  ))}
                </div>

                <div 
                  className={`min-w-[90px] px-3 py-1 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                    isRowValid 
                      ? "bg-green-100 text-green-700" 
                      : "bg-red-100 text-red-600 animate-pulse"
                  }`}
                >
                  Σ = {rowSum.toFixed(2)}
                  {isRowValid ? "✓" : "⚠️"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span>Somme égale à 1 (Valide)</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span>Somme ≠ 1 (Invalide)</span>
        </div>
      </div>
    </div>
  );
};