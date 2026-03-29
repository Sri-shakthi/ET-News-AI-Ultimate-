import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PERSONAS } from '../lib/demoData';
import { cn } from '@/lib/utils';
import EtBrand from '@/components/EtBrand';

export default function Onboarding() {
  const navigate = useNavigate();
  const [selectedPersona, setSelectedPersona] = useState(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <EtBrand logoSizeClassName="w-10 h-10" titleClassName="text-lg sm:text-xl text-foreground" />
        </div>
        {/* Red progress bar */}
        <div className="flex">
          <div className="h-0.5 w-1/2 bg-primary" />
          <div className="h-0.5 w-1/2 bg-muted" />
        </div>
      </header>

      <div className="max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto px-6 py-10 space-y-9">
        {/* Title */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold mb-2">Create your intelligence profile</h1>
          <p className="text-base text-muted-foreground">Your news, your portfolio, your lens — ET rebuilt just for you.</p>
        </div>

        {/* Your details */}
        <div className="space-y-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Your details</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">First name</label>
              <input className="w-full bg-background border border-border rounded-lg px-3 py-3 text-base focus:outline-none focus:border-foreground/40 transition-colors" defaultValue="Arjun" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Last name</label>
              <input className="w-full bg-background border border-border rounded-lg px-3 py-3 text-base focus:outline-none focus:border-foreground/40 transition-colors" defaultValue="Mehta" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Email</label>
            <input className="w-full bg-background border border-border rounded-lg px-3 py-3 text-base focus:outline-none focus:border-foreground/40 transition-colors" defaultValue="arjun@gmail.com" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Phone</label>
            <input className="w-full bg-background border border-border rounded-lg px-3 py-3 text-base focus:outline-none focus:border-foreground/40 transition-colors" defaultValue="+91 98765 43210" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Password</label>
            <input type="password" className="w-full bg-background border border-border rounded-lg px-3 py-3 text-base focus:outline-none focus:border-foreground/40 transition-colors" placeholder="Min. 8 characters" />
          </div>
        </div>

        {/* Who are you */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Who are you?</p>
            <p className="text-sm text-muted-foreground">We rebuild your newsroom based on this. Pick the one that fits best.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPersona(p.id)}
                className={cn(
                  'flex flex-col items-start p-4 rounded-xl border transition-all duration-200 text-left',
                  selectedPersona === p.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-background hover:border-foreground/20'
                )}
              >
                <span className="text-2xl mb-2">{p.icon}</span>
                <span className="text-sm font-semibold">{p.label}</span>
                <span className="text-xs text-muted-foreground">{p.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <button
            onClick={() => navigate('/connect-portfolio')}
            className="w-full bg-foreground text-background rounded-xl py-3.5 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Continue →
          </button>
          <p className="text-xs text-center text-muted-foreground">
            By signing up you agree to ET's{' '}
            <span className="underline cursor-pointer">Terms of Service</span> and{' '}
            <span className="underline cursor-pointer">Privacy Policy</span>.
            <br />Your portfolio data is read-only and never shared.
          </p>
          <p className="text-sm text-center text-muted-foreground">
            Already have an account?{' '}
            <Link to="/pipeline" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
