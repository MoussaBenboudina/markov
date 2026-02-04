// export const multiplyVectorMatrix = (
//   v: number[],
//   m: number[][]
// ): number[] =>
//   m[0].map((_, j) =>
//     v.reduce((sum, vi, i) => sum + vi * (m[i][j] ?? 0), 0)
//   );

export const multiplyVectorMatrix = (
  v: number[],
  m: number[][]
): number[] => {
  const rows = m.length;
  const cols = m[0].length;

  if (v.length !== rows) {
    throw new Error("Vector length must match matrix rows");
  }

  const result = new Array(cols).fill(0);

  for (let j = 0; j < cols; j++) {
    for (let i = 0; i < rows; i++) {
      result[j] += v[i] * m[i][j];
    }
  }

  return result;
};
