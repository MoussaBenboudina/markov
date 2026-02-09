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

  // 🔹 التحقق مما إذا كانت المصفوفة كاملة صالحة (كل الأسطر = 1)
  const isMatrixComplete = matrix.every(row => 
    Math.abs(row.reduce((a, b) => a + b, 0) - 1) < 0.001
  );

  return (
    <div className={`flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border-2 transition-all duration-500 ${
      isMatrixComplete 
        ? "border-green-500 shadow-lg shadow-green-50" // إطار أخضر وتوهج عند اكتمال المصفوفة
        : "border-slate-200" // الإطار العادي
    }`}>
      
      {/* العنوان بلمسة بنفسجية */}
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className={`flex items-center justify-center w-6 h-6 text-white text-xs rounded-full shadow-sm transition-colors duration-500 ${
          isMatrixComplete ? "bg-green-600" : "bg-purple-600 shadow-purple-200"
        }`}>
          1
        </span>
        Matrice de transition (P)
        {isMatrixComplete && <span className="text-green-600 text-sm animate-bounce ml-2">✓ Prête</span>}
      </h3>

      <div className={`relative flex items-center px-6 py-4 border-l-4 border-r-4 rounded-[2rem] transition-colors duration-500 ${
        isMatrixComplete ? "border-green-300 bg-green-50/30" : "border-slate-300 bg-slate-50/50"
      }`}>
        <div className="flex flex-col gap-3">
          {matrix.map((row, i) => {
            const rowSum = row.reduce((a, b) => a + b, 0);
            const isRowValid = Math.abs(rowSum - 1) < 0.001;

            return (
              <div 
                key={i} 
                className={`flex gap-3 items-center p-2 rounded-xl transition-all duration-300 ${
                  !isRowValid ? "bg-red-50/50" : "hover:bg-purple-50/30"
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
                      value={val}
                      placeholder="0"
                      onFocus={(e) => e.target.select()}
                      onChange={(e) => updateValue(i, j, e.target.value)}
                      className={`w-16 h-10 text-center font-medium border rounded-lg outline-none transition-all
                        ${!isRowValid 
                          ? "border-red-200 focus:ring-2 focus:ring-red-400 bg-white" 
                          : "border-slate-200 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 bg-white"
                        }`}
                    />
                  ))}
                </div>

                <div 
                  className={`min-w-[90px] px-3 py-1 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                    isRowValid 
                      ? "bg-green-100 text-green-700 border border-green-200" 
                      : "bg-red-100 text-red-600 animate-pulse border border-red-200"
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

      {/* دليل الألوان السفلي */}
      <div className="mt-6 flex gap-6">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 uppercase tracking-wider">
          <div className={`w-2.5 h-2.5 rounded-full shadow-sm transition-colors ${isMatrixComplete ? "bg-green-500 scale-125" : "bg-green-400"}`}></div>
          <span className={isMatrixComplete ? "text-green-700 font-bold" : ""}>Valide (1.0)</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 uppercase tracking-wider">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-sm"></div>
          <span>Invalide</span>
        </div>
      </div>
    </div>
  );
};