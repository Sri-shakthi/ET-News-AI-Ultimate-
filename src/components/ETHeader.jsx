import { Link } from 'react-router-dom';

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useAuth } from '@/lib/AuthContext';
import EtBrand from '@/components/EtBrand';
import { formatEtDateTime } from '@/lib/et-datetime';
import { useEffect, useState } from 'react';

export default function ETHeader({ showBack, backTo, backLabel, brandTitle = 'The Economic Times Ultimate' }) {
  const { logout } = useAuth();
  const [now, setNow] = useState(() => new Date());

  const handleLogout = () => {
    try {
      logout(false);
    } finally {
      window.location.href = '/onboarding';
    }
  };

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {showBack ? (
          <Link to={backTo || '/'} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← {backLabel || 'Back to My ET'}
          </Link>
        ) : (
          <div className="flex items-center gap-6 min-w-0">
            <EtBrand title={brandTitle} titleClassName="text-base sm:text-lg" />
            <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap">
              <span>English Edition</span>
              <span className="opacity-60">|</span>
              <span>{formatEtDateTime(now)}</span>
              <span className="opacity-60">|</span>
              <span className="text-foreground font-semibold">Your Personal Edition</span>
            </div>
          </div>
        )}
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:block">Arjun M.</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/15 transition-colors"
                aria-label="Account menu"
              >
                <span className="text-xs font-semibold text-primary">AM</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              <DropdownMenuItem disabled className="opacity-100">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground leading-tight">Arjun M.</span>
                  <span className="text-xs text-muted-foreground leading-tight">Demo account</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={handleLogout}>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}  
