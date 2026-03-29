import { useState, useMemo } from 'react';
import { X, Plus, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import SparklineChart from './SparklineChart';
import { WATCHLIST_CATALOG, DEFAULT_WATCHLIST, enrichWithSparkline } from '../lib/watchlistData';

const TYPE_COLORS = {
  Stock: 'bg-blue-100 text-blue-700',
  Crypto: 'bg-purple-100 text-purple-700',
  Commodity: 'bg-amber-100 text-amber-700',
};

export default function WatchlistSidebar() {
  const [watchlist, setWatchlist] = useState(DEFAULT_WATCHLIST);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const items = useMemo(
    () => watchlist.map(id => enrichWithSparkline(WATCHLIST_CATALOG.find(c => c.id === id))).filter(Boolean),
    [watchlist]
  );

  const suggestions = useMemo(() => {
    if (!search.trim()) return [];
    return WATCHLIST_CATALOG.filter(
      c => !watchlist.includes(c.id) &&
        (c.label.toLowerCase().includes(search.toLowerCase()) ||
          c.id.toLowerCase().includes(search.toLowerCase()))
    ).slice(0, 5);
  }, [search, watchlist]);

  const add = (id) => { setWatchlist(prev => [...prev, id]); setSearch(''); setShowSearch(false); };
  const remove = (id) => setWatchlist(prev => prev.filter(x => x !== id));

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Watchlist</h3>
        <button
          onClick={() => setShowSearch(v => !v)}
          className="w-6 h-6 flex items-center justify-center rounded-full bg-muted hover:bg-border transition-colors"
        >
          <Plus className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </div>

      {/* Search / add */}
      {showSearch && (
        <div className="relative">
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2">
            <Search className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            <input
              autoFocus
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search stocks, crypto..."
              className="text-sm bg-transparent flex-1 outline-none placeholder:text-muted-foreground"
            />
          </div>
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg overflow-hidden shadow-lg z-50">
              {suggestions.map(s => (
                <button
                  key={s.id}
                  onClick={() => add(s.id)}
                  className="w-full flex items-center justify-between px-3 py-2 hover:bg-muted transition-colors text-left"
                >
                  <div>
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.id}</p>
                  </div>
                  <span className={cn('text-xs px-1.5 py-0.5 rounded-full', TYPE_COLORS[s.type])}>{s.type}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* List */}
      <div className="space-y-1">
        {items.map(item => (
          <div key={item.id} className="group flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2.5 hover:shadow-sm transition-shadow">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <p className="text-sm font-semibold truncate">{item.label}</p>
                <span className={cn('text-xs px-1.5 py-0.5 rounded-full flex-shrink-0', TYPE_COLORS[item.type])}>{item.type}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                ₹{item.price.toLocaleString('en-IN')}{' '}
                <span className={item.change >= 0 ? 'text-success' : 'text-destructive'}>
                  {item.change >= 0 ? '▲' : '▼'} {Math.abs(item.change)}%
                </span>
              </p>
            </div>
            <SparklineChart data={item.spark} isPositive={item.change >= 0} />
            <button
              onClick={() => remove(item.id)}
              className="opacity-0 group-hover:opacity-100 w-5 h-5 flex items-center justify-center rounded-full hover:bg-destructive/10 transition-all"
            >
              <X className="w-3 h-3 text-muted-foreground hover:text-destructive" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}