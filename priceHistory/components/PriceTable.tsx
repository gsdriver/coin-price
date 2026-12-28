import { formatPrice, friendlyMonth } from "@/utils";

interface PriceTableProps {
  // Month labels (MM-YYYY) and the matching prices, oldest first
  months: string[];
  prices: number[];
}

const formatChange = (change: number): string => {
  if (change === 0) return '—';
  return `${change > 0 ? '+' : '-'}${formatPrice(Math.abs(change))}`;
};

const formatPercent = (change: number, previous: number): string => {
  if (change === 0 || !previous) return '—';
  return `${change > 0 ? '+' : '-'}${Math.abs((change / previous) * 100).toFixed(1)}%`;
};

const changeColor = (change: number): string => {
  if (change === 0) return 'text-slate-400';
  return change > 0 ? 'text-emerald-700' : 'text-red-700';
};

export const PriceTable = ({ months, prices }: PriceTableProps) => {
  // The first month has nothing to compare against, so it shows no change
  const rows = months.map((month, i) => {
    const previous = i > 0 ? prices[i - 1] : prices[i];
    return { month, price: prices[i], previous, change: prices[i] - previous };
  }).reverse();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm tabular-nums">
        <thead>
          <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 uppercase tracking-wide">
            <th scope="col" className="px-3 py-2 text-left">Month</th>
            <th scope="col" className="px-3 py-2 text-right">Price</th>
            <th scope="col" className="px-3 py-2 text-right">Change</th>
            <th scope="col" className="px-3 py-2 text-right">% Change</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ month, price, previous, change }) => (
            <tr key={month} className="border-b border-slate-100 last:border-0">
              <td className="px-3 py-2 text-slate-800">{friendlyMonth(month)}</td>
              <td className="px-3 py-2 text-right text-slate-800">{formatPrice(price)}</td>
              <td className={`px-3 py-2 text-right ${changeColor(change)}`}>{formatChange(change)}</td>
              <td className={`px-3 py-2 text-right ${changeColor(change)}`}>{formatPercent(change, previous)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
