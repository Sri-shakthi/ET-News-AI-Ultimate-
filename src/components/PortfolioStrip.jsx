import { PORTFOLIO } from '../lib/demoData';

export default function PortfolioStrip() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-card rounded-xl border border-border p-4">
        <p className="text-xs text-muted-foreground mb-1">Portfolio value</p>
        <p className="text-lg font-semibold font-display">₹{PORTFOLIO.totalValue.toLocaleString('en-IN')}</p>
        <p className="text-xs text-destructive font-medium">▼ ₹{Math.abs(PORTFOLIO.todayChange).toLocaleString('en-IN')} today</p>
      </div>
      <div className="bg-card rounded-xl border border-border p-4">
        <p className="text-xs text-muted-foreground mb-1">Day's top mover</p>
        <p className="text-lg font-semibold font-display">ATHER</p>
        <p className="text-xs text-destructive font-medium">▼ 2.54%</p>
      </div>
      <div className="bg-card rounded-xl border border-border p-4">
        <p className="text-xs text-muted-foreground mb-1">Unread alerts</p>
        <p className="text-lg font-semibold font-display">3</p>
        <p className="text-xs text-muted-foreground">portfolio-linked</p>
      </div>
    </div>
  );
}