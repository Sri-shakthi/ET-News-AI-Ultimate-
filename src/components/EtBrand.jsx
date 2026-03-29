export default function EtBrand({
  className = '',
  logoSizeClassName = 'w-8 h-8',
  titleClassName = '',
  title = 'The Economic Times Ultimate',
}) {
  return (
    <div className={`flex items-center gap-3 min-w-0 ${className}`}>
      <div
        className={`${logoSizeClassName} rounded-md bg-[#E31E24] flex items-center justify-center flex-shrink-0`}
        aria-label="The Economic Times"
        title="The Economic Times"
      >
        <span className="text-white font-display font-bold leading-none" style={{ fontSize: '0.95em' }}>
          ET
        </span>
      </div>
      <div className="min-w-0">
        <div className={`font-display font-semibold tracking-tight truncate ${titleClassName}`}>
          {title}
        </div>
      </div>
    </div>
  );
}
