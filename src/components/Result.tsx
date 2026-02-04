interface Props {
  result: number[];
  k: number;
}

export const Result: React.FC<Props> = ({ result, k }) => {
  if (result.length === 0) return null;

  return (
    <div style={{ marginTop: 20, color: "blue", direction: "ltr" }}>
      <h3>Résultat: π({k})</h3>
      <strong>
        [ {result.map(v => v.toFixed(4)).join(" , ")} ]
      </strong>
    </div>
  );
};
