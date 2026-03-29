import { Link } from 'react-router-dom';

export default function PortfolioAlert() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Portfolio Alert</h3>
        <Link to="/newsroom" className="text-xs text-primary font-medium hover:underline">See all</Link>
      </div>
      <Link to="/stock/ATHER" className="block">
        <div className="bg-card rounded-xl border border-destructive/20 p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full font-medium">Your holding · ATHER</span>
            </div>
            <span className="text-sm font-semibold text-destructive">▼ 2.54%</span>
          </div>
          <h4 className="font-semibold text-sm mb-1">Ather Energy falls after EV subsidy rollback fears surface</h4>
          <p className="text-xs text-muted-foreground mb-3">
            FAME III delay concerns weigh on EV makers. You hold 45 shares — current impact is ₹-580 on your position.
          </p>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">Research agent ran</span>
            <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">Impact analysed</span>
          </div>
          <p className="text-xs text-primary font-medium">Tap to read full analysis →</p>
        </div>
      </Link>
    </div>
  );
}