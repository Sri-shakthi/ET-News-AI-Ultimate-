import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const PERSONA_OPTIONS = [
  { id: 'retail', label: 'Retail investor' },
  { id: 'student', label: 'Student' },
  { id: 'founder', label: 'Startup founder' },
  { id: 'salaried', label: 'Salaried' },
];

export default function PersonaSwitcher({ activePersona, onSwitch }) {
  const activeLabel = PERSONA_OPTIONS.find((p) => p.id === activePersona)?.label ?? 'Retail investor';

  return (
    <TooltipProvider delayDuration={150}>
      <div className="space-y-2 group">
        <div className="flex items-center gap-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Viewing as</p>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center justify-center w-6 h-6 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Persona tip"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top">Switch to see a completely different feed.</TooltipContent>
          </Tooltip>
        </div>

        <div className="flex flex-wrap gap-2">
          {PERSONA_OPTIONS.map((p) => (
            <button
              key={p.id}
              onClick={() => onSwitch(p.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border',
                activePersona === p.id
                  ? 'bg-foreground text-background border-foreground shadow-sm'
                  : 'bg-transparent text-foreground border-border hover:border-foreground/30'
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="min-h-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={activePersona}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="text-xs text-muted-foreground"
            >
              Showing the <span className="text-foreground font-medium">{activeLabel}</span> feed below.
              <span className="opacity-0 group-hover:opacity-100 transition-opacity"> Switch to see a completely different feed.</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </TooltipProvider>
  );
}
