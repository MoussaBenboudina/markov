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

  const isMatrixComplete = matrix.every(row => 
    Math.abs(row.reduce((a, b) => a + b, 0) - 1) < 0.001
  );

  return (
    /* الإطار الخارجي تم حذفه (border-0) */
    <div className={`flex flex-col items-center p-6 bg-white rounded-2xl transition-all duration-500 ${
      isMatrixComplete ? "shadow-md shadow-green-50" : ""
    }`}>
      
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className={`flex items-center justify-center w-6 h-6 text-white text-xs rounded-full shadow-sm transition-colors duration-500 ${
          isMatrixComplete ? "bg-green-600" : "bg-purple-600"
        }`}>
          1
        </span>
        Matrice de transition (P)
      </h3>

      {/* 🔹 الإطار الداخلي (أقواس المصفوفة) - تم الإبقاء عليه وتوضيحه */}
      <div className={`relative flex items-center px-6 py-4 border-l-4 border-r-4 rounded-[1.5rem] transition-all duration-500 ${
        isMatrixComplete 
          ? "border-green-500 bg-green-50/20" 
          : "border-slate-300 bg-slate-50/50"
      }`}>
        <div className="flex flex-col gap-3">
          {matrix.map((row, i) => {
            const rowSum = row.reduce((a, b) => a + b, 0);
            const isRowValid = Math.abs(rowSum - 1) < 0.001;

            return (
              <div key={i} className="flex gap-3 items-center p-1">
                <div className="flex gap-2">
                  {row.map((val, j) => (
                    <input
                      key={j}
                      type="number"
                      value={val}
                      step={0.1}
                      onChange={(e) => updateValue(i, j, e.target.value)}
                      className={`w-14 h-9 text-center font-medium border rounded-lg outline-none transition-all ${
                        !isRowValid 
                          ? "border-red-200 focus:ring-1 focus:ring-red-400" 
                          : "border-slate-200 focus:ring-1 focus:ring-purple-400"
                      }`}
                    />
                  ))}
                </div>

                <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isRowValid ? "text-green-600" : "text-red-500 animate-pulse"
                  }`}>
                  Σ={rowSum.toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* دليل الألوان السفلي */}
      <div className="mt-6 flex gap-4 text-[10px] text-slate-400 uppercase font-bold">
         <div className="flex items-center gap-1">
           <div className={`w-2 h-2 rounded-full ${isMatrixComplete ? "bg-green-500" : "bg-slate-300"}`} />
           <span>Somme = 1.0</span>
         </div>
      </div>
    </div>
  );
};