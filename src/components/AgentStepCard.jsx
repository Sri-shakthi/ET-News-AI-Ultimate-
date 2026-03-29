import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const BORDER_COLORS = {
  R: 'border-l-red-400',
  I: 'border-l-amber-400',
  P: 'border-l-green-400',
  D: 'border-l-blue-400',
};

const BADGE_COLORS = {
  R: 'bg-red-100 text-red-700',
  I: 'bg-amber-100 text-amber-700',
  P: 'bg-green-100 text-green-700',
  D: 'bg-blue-100 text-blue-700',
};

export default function AgentStepCard({ agent, index, isAnimating, isComplete }) {
  const shown = !isAnimating || isComplete;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 0 }}
      transition={{ delay: isAnimating ? index * 1.2 : 0, duration: 0.5 }}
      className={cn('rounded-xl border border-border border-l-4 bg-card p-4', BORDER_COLORS[agent.letter])}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={cn('w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold', BADGE_COLORS[agent.letter])}>
            {agent.letter}
          </span>
          <span className="font-semibold text-sm text-foreground">{agent.name}</span>
        </div>
        {shown && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: isAnimating ? index * 1.2 + 0.8 : 0 }}
            className="text-xs font-medium text-success"
          >
            Complete
          </motion.span>
        )}
        {agent.time && !isAnimating && (
          <span className="text-xs text-muted-foreground">{agent.time}</span>
        )}
      </div>
      <p className="text-xs text-muted-foreground mb-2 ml-9">{agent.description}</p>
      {shown && agent.findings && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: isAnimating ? index * 1.2 + 0.5 : 0 }}
          className="ml-9 space-y-1"
        >
          {agent.findings.map((f, i) => (
            <div key={i} className="text-xs bg-muted rounded-lg px-3 py-1.5 text-foreground/80">
              {f}
            </div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}