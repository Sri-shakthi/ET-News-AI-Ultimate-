import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ETHeader from '../components/ETHeader';
import StockChart from '../components/StockChart';
import ImpactCardDisplay from '../components/ImpactCardDisplay';
import { ATHER_STOCK, PORTFOLIO } from '../lib/demoData';
import { cn } from '@/lib/utils';

function HoldingMetric({ label, value, color }) {
  return (
    <div className="bg-card rounded-xl border border-border p-3 text-center">
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className={cn('text-sm font-semibold', color)}>{value}</p>
    </div>
  );
}

function AgentTrailItem({ agent }) {
  const BADGE = {
    R: 'bg-red-100 text-red-700',
    I: 'bg-amber-100 text-amber-700',
    P: 'bg-green-100 text-green-700',
    D: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className={cn('w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0', BADGE[agent.letter])}>
          {agent.letter}
        </span>
        <div className="w-px flex-1 bg-border mt-1" />
      </div>
      <div className="pb-4">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold">{agent.name}</span>
          <span className="text-xs text-muted-foreground">{agent.time}</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{agent.description}</p>
      </div>
    </div>
  );
}

function RelatedNewsItem({ news }) {
  return (
    <div className="bg-card rounded-xl border border-border p-4 hover:shadow-sm transition-shadow cursor-pointer">
      <h4 className="text-sm font-semibold mb-1.5">{news.title}</h4>
      <div className="flex items-center gap-2">
        <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{news.tag}</span>
        <span className="text-xs text-muted-foreground">{news.source} · {news.time}</span>
      </div>
    </div>
  );
}

export default function StockDetail() {
  const { ticker } = useParams();
  
  // For demo, all tickers show Ather data
  const stock = ATHER_STOCK;
  const holding = PORTFOLIO.holdings.find(h => h.ticker === ticker) || stock.holding;

  return (
    <div className="min-h-screen bg-background">
      <ETHeader showBack backTo="/" backLabel="Back to My ET" />
      <main className="max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* Stock header */}
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-display font-semibold">{stock.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">{stock.exchange}: {stock.ticker} ·</span>
                <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{stock.sector}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-display font-semibold">₹{stock.price}</p>
              <p className="text-sm text-destructive font-medium">
                ▼ ₹{Math.abs(stock.dayChange)} · {Math.abs(stock.dayChangePct)}%
                <span className="block text-xs">today</span>
              </p>
            </div>
          </div>
          <StockChart basePrice={stock.price} isNegative={stock.dayChange < 0} />
        </div>

        {/* Holdings strip */}
        <div className="grid grid-cols-4 gap-2">
          <HoldingMetric label="You hold" value={`${holding.shares || stock.holding.shares} shares`} />
          <HoldingMetric label="Avg. buy price" value={`₹${holding.avgPrice || stock.holding.avgPrice}`} />
          <HoldingMetric
            label="Total P&L"
            value={`${(holding.pnl || stock.holding.totalPnl) >= 0 ? '+' : ''}₹${Math.abs(holding.pnl || stock.holding.totalPnl).toLocaleString('en-IN')}`}
            color={(holding.pnl || stock.holding.totalPnl) >= 0 ? 'text-success' : 'text-destructive'}
          />
          <HoldingMetric
            label="Today's impact"
            value={`${(holding.todayImpact || stock.holding.todayImpact) >= 0 ? '+' : ''}₹${Math.abs(holding.todayImpact || stock.holding.todayImpact)}`}
            color={(holding.todayImpact || stock.holding.todayImpact) >= 0 ? 'text-success' : 'text-destructive'}
          />
        </div>

        {/* Impact card */}
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">How this affects you</h3>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl border border-border overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-semibold">Impact analysis — generated for {stock.impactCard.generatedFor}</span>
              </div>
              <span className="text-xs text-muted-foreground">{stock.impactCard.time} · agents ran</span>
            </div>
            <div className="p-4">
              <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-line">{stock.impactCard.content}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {stock.impactCard.quickActions.map((a) => (
                  <button key={a} className="text-xs border border-border rounded-full px-4 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors">
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Agent pipeline trail */}
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Agent pipeline — what ran for this story
          </h3>
          <div className="bg-muted/50 rounded-xl p-4">
            {stock.agentPipeline.map((agent, i) => (
              <AgentTrailItem key={i} agent={agent} />
            ))}
          </div>
        </div>

        {/* Related news */}
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Related news — {stock.name}
          </h3>
          <div className="space-y-2">
            {stock.relatedNews.map((news, i) => (
              <RelatedNewsItem key={i} news={news} />
            ))}
          </div>
        </div>

        {/* Market sentiment */}
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Market Sentiment</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-card rounded-xl border border-border p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Analyst consensus</p>
              <p className="text-sm font-semibold">{stock.marketSentiment.analystConsensus}</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">News sentiment</p>
              <p className="text-sm font-semibold text-destructive">{stock.marketSentiment.newsSentiment}</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">52-week range</p>
              <p className="text-sm font-semibold">{stock.marketSentiment.weekRange52}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
