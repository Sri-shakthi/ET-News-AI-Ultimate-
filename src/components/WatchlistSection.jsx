import { Link } from 'react-router-dom';
import { PORTFOLIO } from '../lib/demoData';
import { cn } from '@/lib/utils';

export default function WatchlistSection() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your Watchlist</h3>
        <button className="text-xs border border-border rounded-full px-3 py-1 text-muted-foreground hover:text-foreground transition-colors">
          Full portfolio ↗
        </button>
      </div>
      <div className="bg-card rounded-xl border border-border divide-y divide-border overflow-hidden">
        {PORTFOLIO.holdings.map((h) => (
          <Link
            key={h.ticker}
            to={`/stock/${h.ticker}`}
            className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
          >
            <div>
              <p className="text-sm font-semibold">{h.name}</p>
              <p className="text-xs text-muted-foreground">{h.sector} · {h.shares} shares</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">₹{h.currentPrice.toLocaleString('en-IN')}</p>
              <p className={cn(
                'text-xs font-medium',
                h.dayChange >= 0 ? 'text-success' : 'text-destructive'
              )}>
                {h.dayChange >= 0 ? '▲' : '▼'} {Math.abs(h.dayChange)}%{' '}
                <span className="text-muted-foreground">· {h.todayImpact >= 0 ? '+' : ''}₹{h.todayImpact}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}