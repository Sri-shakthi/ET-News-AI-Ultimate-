import { motion } from 'framer-motion';

export default function ImpactCardDisplay({ card, showFollowUp }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border border-border overflow-hidden"
    >
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary" />
        <span className="text-sm font-semibold">
          Impact card · {card.ticker || 'ATHER'} · generated for {card.generatedFor}
        </span>
      </div>
      <div className="p-4">
        <div className="text-sm leading-relaxed text-foreground/90 whitespace-pre-line">
          {card.content}
        </div>
        {showFollowUp && (
          <button className="mt-4 text-xs border border-border rounded-full px-4 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors">
            Ask a follow-up question ✏️
          </button>
        )}
      </div>
    </motion.div>
  );
}