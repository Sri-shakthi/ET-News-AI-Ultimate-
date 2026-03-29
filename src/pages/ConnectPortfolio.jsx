import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileUp, Pencil, Link2, Shield } from 'lucide-react';
import EtBrand from '@/components/EtBrand';
import { cn } from '@/lib/utils';

const BROKERS = [
  {
    id: 'zerodha',
    code: 'ZK',
    name: 'Zerodha Kite',
    desc: "India's largest stock broker",
    meta: '4 holdings synced · updated now',
  },
  { id: 'groww', code: 'GW', name: 'Groww', desc: 'Stocks, mutual funds and more', meta: '10M+ investors' },
  { id: 'etmoney', code: 'EM', name: 'ET Money', desc: 'Mutual funds, SIPs and NPS', meta: 'Times of India Group' },
  { id: 'upstox', code: 'UP', name: 'Upstox', desc: 'Stocks, F&O and commodities', meta: 'RKSV Securities' },
  { id: 'angel', code: 'A1', name: 'Angel One', desc: 'SmartAPI integration', meta: 'Full-service broker' },
  { id: 'paytm', code: 'PM', name: 'Paytm Money', desc: 'Micro-investing platform', meta: 'Paytm Group' },
];

function BrokerCard({ broker, connected, onConnect }) {
  return (
    <button
      type="button"
      onClick={onConnect}
      className={cn(
        'text-left rounded-2xl p-5 border transition-colors flex flex-col gap-2 min-h-[210px]',
        connected
          ? 'bg-success/10 border-success/30 text-foreground'
          : 'bg-card border-border text-foreground hover:border-foreground/20'
      )}
    >
      <div className="flex items-center justify-between">
        <div
          className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center font-medium text-sm',
            connected ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
          )}
        >
          {broker.code}
        </div>
        <div className={cn('w-2 h-2 rounded-full', connected ? 'bg-success' : 'bg-muted-foreground/40')} />
      </div>
      <p className="text-base font-semibold">{broker.name}</p>
      <p className={cn('text-sm leading-relaxed', connected ? 'text-success' : 'text-muted-foreground')}>{broker.desc}</p>
      <p className={cn('text-xs mt-auto', connected ? 'text-success/80' : 'text-muted-foreground/80')}>{broker.meta}</p>
      <div
        className={cn(
          'mt-2 text-center text-sm font-medium rounded-xl py-2',
          connected ? 'text-success' : 'border border-border hover:bg-muted'
        )}
      >
        {connected ? 'Connected' : 'Connect'}
      </div>
    </button>
  );
}

export default function ConnectPortfolio() {
  const navigate = useNavigate();
  const [connectedId, setConnectedId] = useState('zerodha');

  const connectedBroker = useMemo(() => BROKERS.find((b) => b.id === connectedId) ?? BROKERS[0], [connectedId]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <EtBrand logoSizeClassName="w-10 h-10" titleClassName="text-lg sm:text-xl text-foreground" />
          <button
            type="button"
            onClick={() => navigate('/pipeline')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Skip
          </button>
        </div>
        <div className="flex">
          <div className="h-0.5 w-1/2 bg-primary" />
          <div className="h-0.5 w-1/2 bg-primary" />
        </div>
      </header>

      <main className="max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto px-6 py-10 space-y-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold">Connect your portfolio</h1>
          <p className="text-base text-muted-foreground mt-1">
            We read your holdings to personalise every story, alert, and analysis for you. Read-only access — we never execute trades.
          </p>
        </div>

        <div className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold bg-success text-success-foreground px-2 py-0.5 rounded-full">Connected</span>
            <p className="text-sm text-foreground/90">
              {connectedBroker.name} is connected · Showing news personalised to your 4 holdings
            </p>
          </div>
          <button type="button" className="text-sm font-medium text-foreground hover:underline">
            Manage
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Brokers &amp; platforms</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BROKERS.map((b) => (
              <BrokerCard
                key={b.id}
                broker={b}
                connected={b.id === connectedId}
                onConnect={() => setConnectedId(b.id)}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 py-2">
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm text-muted-foreground">or add manually</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: FileUp, title: 'Upload CAS PDF', sub: 'From CAMS or KFintech' },
            { icon: Pencil, title: 'Add holdings manually', sub: 'Enter stocks and quantities' },
            { icon: Link2, title: 'Account Aggregator', sub: 'RBI regulated · via Setu' },
          ].map((a) => (
            <button
              key={a.title}
              type="button"
              className="rounded-xl bg-card border border-border hover:border-foreground/20 transition-colors p-4 flex items-center gap-3 text-left"
            >
              <a.icon className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-semibold">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.sub}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-card border border-border p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-muted-foreground mt-0.5" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Read-only access via OAuth 2.0 · We never execute trades or store your credentials · Data encrypted at rest · Disconnect anytime from Settings
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => navigate('/pipeline')}
            className="px-5 py-3 rounded-xl bg-foreground text-background font-semibold hover:opacity-95 transition-opacity"
          >
            Continue to Agent Pipeline →
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Go to Newsroom instead
          </button>
        </div>
      </main>
    </div>
  );
}
