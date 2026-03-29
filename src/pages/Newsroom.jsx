import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ETHeader from '../components/ETHeader';
import PersonaSwitcher from '../components/PersonaSwitcher';
import PortfolioStrip from '../components/PortfolioStrip';
import PortfolioAlert from '../components/PortfolioAlert';
import NewsFeedCard from '../components/NewsFeedCard';
import WatchlistSidebar from '../components/WatchlistSidebar';
import { PERSONA_GREETINGS, NEWS_FEED } from '../lib/demoData';
import { formatEtShortDate } from '@/lib/et-datetime';

export default function Newsroom() {
  const [persona, setPersona] = useState('retail');
  const greeting = PERSONA_GREETINGS[persona] || PERSONA_GREETINGS.retail;
  const articles = NEWS_FEED[persona] || NEWS_FEED.retail;

  return (
    <div className="min-h-screen bg-background">
      <ETHeader />
      <main className="max-w-5xl xl:max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-8">
          {/* Main feed */}
          <div className="flex-1 min-w-0 space-y-8">
            <PersonaSwitcher activePersona={persona} onSwitch={setPersona} />

            <AnimatePresence mode="wait">
              <motion.div
                key={persona}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-display font-semibold">{greeting.greeting}</h1>
                    <p className="text-sm text-muted-foreground mt-1">{greeting.subtitle}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap mt-1">{formatEtShortDate()}</span>
                </div>

                {(persona === 'retail' || persona === 'salaried') && <PortfolioStrip />}
                {persona === 'retail' && <PortfolioAlert />}

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your feed — ranked for you</h3>
                    <button className="text-xs border border-border rounded-full px-3 py-1 text-muted-foreground hover:text-foreground transition-colors">Filter</button>
                  </div>
                  <div className="space-y-3">
                    {articles.map((article) => (
                      <NewsFeedCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <aside className="w-72 flex-shrink-0 hidden lg:block space-y-6">
            {/* Quick nav */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Explore</p>
              {[
                { to: '/market-pulse', label: 'Market Pulse', desc: 'Fear & Greed · sector sentiment' },
                { to: '/portfolio-analytics', label: 'Portfolio Analytics', desc: 'Allocation · ROI vs NIFTY' },
                { to: '/pipeline', label: 'Agent Pipeline', desc: 'Watch the AI agents fire live' },
                { to: '/et-video-studio', label: 'ET Studio', desc: 'Video Studio · generate & edit' },
                { to: '/connect-portfolio', label: 'Connect Portfolio', desc: 'Broker connect · link your holdings' },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block bg-card border border-border rounded-xl px-4 py-3 hover:shadow-sm hover:border-foreground/20 transition-all"
                >
                  <p className="text-sm font-semibold">{link.label} →</p>
                  <p className="text-xs text-muted-foreground">{link.desc}</p>
                </Link>
              ))}
            </div>

            <WatchlistSidebar />
          </aside>
        </div>
      </main>
    </div>
  );
}
