interface ComparisonTableProps {
  headers: string[];
  rows: { label: string; values: string[] }[];
}

export default function ComparisonTable({
  headers,
  rows,
}: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-navy text-white">
            {headers.map((h, i) => (
              <th
                key={i}
                className="p-4 text-left font-display font-semibold whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="p-4 font-medium text-navy whitespace-nowrap">
                {row.label}
              </td>
              {row.values.map((v, j) => (
                <td key={j} className="p-4 text-gray-500">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
