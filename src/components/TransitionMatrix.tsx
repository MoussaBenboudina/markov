interface Props {
  matrix: number[][];
  setMatrix: (m: number[][]) => void;
}

export const TransitionMatrix: React.FC<Props> = ({ matrix, setMatrix }) => {
  const updateValue = (i: number, j: number, value: string) => {
    const newMatrix = matrix.map((row) => [...row]);
    newMatrix[i][j] = parseFloat(value) || 0;
    setMatrix(newMatrix);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-slate-50 rounded-xl shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4">
        1. Matrice de transition (NxN)
      </h3>

      {/* حاوية المصفوفة التي تعطي شكل الأقواس الرياضية */}
      <div className="relative flex items-center px-4 py-2 border-l-2 border-r-2 border-slate-400 rounded-3xl">
        <div className="flex flex-col gap-2">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-2">
              {row.map((val, j) => (
                <input
                  key={j}
                  type="number"
                  step="0.01"
                  value={val}
                  onChange={(e) => updateValue(i, j, e.target.value)}
                  className="w-16 h-10 text-center border border-slate-200 rounded-md 
                             focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                             outline-none transition-all bg-white text-slate-700"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};