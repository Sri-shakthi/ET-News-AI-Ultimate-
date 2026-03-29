import { cn } from '@/lib/utils';

export default function NewsFeedCard({ article }) {
  return (
    <div className={cn(
      'bg-card rounded-xl border p-4 hover:shadow-md transition-all duration-200 cursor-pointer',
      article.isPortfolioLinked ? 'border-destructive/30' : 'border-border'
    )}>
      <div className="flex gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm leading-snug mb-1.5">{article.title}</h4>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">{article.summary}</p>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  'text-xs px-2 py-0.5 rounded-full font-medium',
                  tag === 'Affects your portfolio'
                    ? 'bg-primary/10 text-primary'
                    : 'bg-muted text-muted-foreground'
                )}
              >
                {tag}
              </span>
            ))}
            <span className="text-xs text-muted-foreground">{article.source} · {article.time}</span>
          </div>
          {article.portfolioNote && (
            <p className="text-xs text-primary/80 bg-primary/5 rounded-lg px-3 py-2 leading-relaxed">
              {article.portfolioNote}
            </p>
          )}
        </div>
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-lg">
          {article.icon}
        </div>
      </div>
    </div>
  );
}  
