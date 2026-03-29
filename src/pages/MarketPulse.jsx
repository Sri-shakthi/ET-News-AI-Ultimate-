import { useState } from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import ETHeader from '../components/ETHeader';
import { cn } from '@/lib/utils';

const FEAR_GREED = 62; // 0-100

const SECTORS = [
  { name: 'Banking & Finance', sentiment: 72, change: '+2.1%', articles: 48, trend: 'bullish' },
  { name: 'Information Technology', sentiment: 54, change: '-0.9%', articles: 36, trend: 'neutral' },
  { name: 'Electric Vehicles', sentiment: 31, change: '-3.4%', articles: 29, trend: 'bearish' },
  { name: 'FMCG & Consumer', sentiment: 68, change: '+1.2%', articles: 22, trend: 'bullish' },
  { name: 'Pharmaceuticals', sentiment: 61, change: '+0.8%', articles: 19, trend: 'bullish' },
  { name: 'Real Estate', sentiment: 44, change: '-0.4%', articles: 15, trend: 'neutral' },
  { name: 'Energy & Oil', sentiment: 39, change: '-1.8%', articles: 31, trend: 'bearish' },
  { name: 'Infrastructure', sentiment: 76, change: '+2.8%', articles: 18, trend: 'bullish' },
];

const SENTIMENT_TIMELINE = [
  { day: 'Mon', nifty: 48, banking: 65, it: 52, ev: 61 },
  { day: 'Tue', nifty: 51, banking: 68, it: 55, ev: 48 },
  { day: 'Wed', nifty: 55, banking: 70, it: 50, ev: 42 },
  { day: 'Thu', nifty: 53, banking: 67, it: 53, ev: 38 },
  { day: 'Fri', nifty: 58, banking: 72, it: 54, ev: 31 },
];

function getFearLabel(v) {
  if (v < 25) return { label: 'Extreme Fear', color: 'text-red-600' };
  if (v < 45) return { label: 'Fear', color: 'text-orange-500' };
  if (v < 55) return { label: 'Neutral', color: 'text-yellow-500' };
  if (v < 75) return { label: 'Greed', color: 'text-green-500' };
  return { label: 'Extreme Greed', color: 'text-emerald-600' };
}

function getSentimentColor(v) {
  if (v >= 65) return 'text-success';
  if (v >= 45) return 'text-warning';
  return 'text-destructive';
}

function getSentimentBg(v) {
  if (v >= 65) return 'bg-green-50 border-green-200';
  if (v >= 45) return 'bg-yellow-50 border-yellow-200';
  return 'bg-red-50 border-red-200';
}

const fearInfo = getFearLabel(FEAR_GREED);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs space-y-1">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function MarketPulse() {
  const [activeTab, setActiveTab] = useState('all');
  const tabs = ['all', 'bullish', 'neutral', 'bearish'];

  const filtered = activeTab === 'all' ? SECTORS : SECTORS.filter(s => s.trend === activeTab);
  const gaugeData = [{ value: FEAR_GREED }];

  return (
    <div className="min-h-screen bg-background">
      <ETHeader showBack backTo="/" backLabel="Back to My ET" />
      <main className="max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-7xl mx-auto px-4 py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-display font-semibold">Market Pulse</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time sentiment across sectors, aggregated from news and market data.</p>
        </div>

        {/* Fear & Greed + Radial gauge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Gauge */}
          <div className="bg-card border border-border rounded-xl p-4 flex flex-col items-center">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Fear &amp; Greed Index</p>
            <div className="relative w-40 h-24">
              <ResponsiveContainer width="100%" height={160}>
                <RadialBarChart
                  cx="50%" cy="85%"
                  innerRadius="60%"
                  outerRadius="100%"
                  startAngle={180}
                  endAngle={0}
                  data={[{ value: 100, fill: 'hsl(var(--muted))' }, { value: FEAR_GREED, fill: FEAR_GREED >= 55 ? 'hsl(152, 58%, 39%)' : FEAR_GREED >= 45 ? 'hsl(43, 96%, 56%)' : 'hsl(0, 72%, 51%)' }]}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={4} background={false} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute bottom-0 left-0 right-0 text-center">
                <p className="text-3xl font-display font-bold">{FEAR_GREED}</p>
                <p className={cn('text-sm font-semibold', fearInfo.color)}>{fearInfo.label}</p>
              </div>
            </div>
            <div className="w-full mt-4 flex justify-between text-xs text-muted-foreground">
              <span>Fear</span><span>Neutral</span><span>Greed</span>
            </div>
            <div className="w-full h-2 rounded-full mt-1 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 relative">
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-foreground border-2 border-background shadow"
                style={{ left: `calc(${FEAR_GREED}% - 6px)` }}
              />
            </div>
          </div>

          {/* Market snapshot */}
          <div className="bg-card border border-border rounded-xl p-4 space-y-3">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Market Snapshot</p>
            {[
              { label: 'NIFTY 50', val: '24,182', chg: '+0.38%', up: true },
              { label: 'SENSEX', val: '79,724', chg: '+0.41%', up: true },
              { label: 'NIFTY Bank', val: '52,341', chg: '+0.84%', up: true },
              { label: 'INDIA VIX', val: '14.2', chg: '-3.1%', up: false },
            ].map(m => (
              <div key={m.label} className="flex items-center justify-between">
                <p className="text-sm font-medium">{m.label}</p>
                <div className="text-right">
                  <p className="text-sm font-semibold">{m.val}</p>
                  <p className={cn('text-xs font-medium', m.up ? 'text-success' : 'text-destructive')}>{m.chg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sentiment timeline */}
        <div className="bg-card border border-border rounded-xl p-4 space-y-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">News Sentiment Score — 5-Day Trend</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={SENTIMENT_TIMELINE}>
              <defs>
                <linearGradient id="gNifty" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(22,85%,52%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(22,85%,52%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gBanking" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(152,58%,39%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(152,58%,39%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
              <YAxis domain={[20, 80]} tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} width={30} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="banking" name="Banking" stroke="hsl(152,58%,39%)" fill="url(#gBanking)" strokeWidth={2} />
              <Area type="monotone" dataKey="it" name="IT" stroke="hsl(197,37%,50%)" fill="none" strokeWidth={2} strokeDasharray="4 2" />
              <Area type="monotone" dataKey="ev" name="EV" stroke="hsl(0,72%,51%)" fill="none" strokeWidth={2} strokeDasharray="4 2" />
              <Area type="monotone" dataKey="nifty" name="Overall" stroke="hsl(22,85%,52%)" fill="url(#gNifty)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-4 text-xs">
            {[['Overall', 'hsl(22,85%,52%)'], ['Banking', 'hsl(152,58%,39%)'], ['IT', 'hsl(197,37%,50%)'], ['EV', 'hsl(0,72%,51%)']].map(([l, c]) => (
              <div key={l} className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded-full inline-block" style={{ background: c }} />
                <span className="text-muted-foreground">{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sector feed */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Top Trending Sectors</p>
            <div className="flex gap-1">
              {tabs.map(t => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={cn(
                    'px-3 py-1 text-xs rounded-full transition-all capitalize',
                    activeTab === t ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
                  )}
                >{t}</button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {filtered.map(s => (
              <div key={s.name} className={cn('rounded-xl border p-4', getSentimentBg(s.sentiment))}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.articles} articles analysed today</p>
                  </div>
                  <div className="text-right">
                    <p className={cn('text-lg font-display font-bold', getSentimentColor(s.sentiment))}>{s.sentiment}</p>
                    <p className={cn('text-xs font-medium', parseFloat(s.change) >= 0 ? 'text-success' : 'text-destructive')}>{s.change}</p>
                  </div>
                </div>
                {/* Sentiment bar */}
                <div className="h-1.5 bg-white/60 rounded-full overflow-hidden">
                  <div
                    className={cn('h-full rounded-full transition-all', s.sentiment >= 65 ? 'bg-success' : s.sentiment >= 45 ? 'bg-warning' : 'bg-destructive')}
                    style={{ width: `${s.sentiment}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
