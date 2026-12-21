type ComparisonTableProps = {
  colunas: string[];
  linhas: string[][];
};

export default function ComparisonTable({ colunas, linhas }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white border-blue-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-blue-100 text-blue-950">
          <tr>
            {colunas.map((coluna) => (
              <th key={coluna} scope="col" className="px-4 py-3 font-semibold">
                {coluna}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-blue-100">
          {linhas.map((linha) => (
            <tr key={linha[0]} className="text-slate-700">
              {linha.map((celula, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? "font-medium text-blue-950" : ""}`}>
                  {celula}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
