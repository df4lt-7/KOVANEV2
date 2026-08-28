interface Trade {
    date: string; account: string; symbol: string;
    r: number; setup: string; grade: string;
}

export default function TradeLogTable({ trades }: { trades: Trade[] }) {
    return (
        <table className="w-full text-sm">
            <thead>
            <tr className="text-left text-xs uppercase text-text-dim border-b border-hairline">
                <th className="px-6 py-4 font-normal">Date</th>
                <th className="px-6 py-4 font-normal">Account</th>
                <th className="px-6 py-4 font-normal">Symbol</th>
                <th className="px-6 py-4 font-normal">R</th>
                <th className="px-6 py-4 font-normal">Setup</th>
                <th className="px-6 py-4 font-normal">Grade</th>
            </tr>
            </thead>
            <tbody>
            {trades.map((t, i) => (
                <tr key={i} className="border-b border-hairline last:border-0">
                    <td className="px-6 py-4 text-text-primary">{t.date}</td>
                    <td className="px-6 py-4 text-text-primary">{t.account}</td>
                    <td className="px-6 py-4 text-text-primary">{t.symbol}</td>
                    <td className={`px-6 py-4 ${t.r >= 0 ? "text-accent-positive" : "text-accent-risk"}`}>
                        {t.r >= 0 ? "+" : ""}{t.r}R
                    </td>
                    <td className="px-6 py-4 text-text-primary">{t.setup}</td>
                    <td className="px-6 py-4">
                        <span className="rounded bg-white/10 px-2 py-0.5 text-xs">{t.grade}</span>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}