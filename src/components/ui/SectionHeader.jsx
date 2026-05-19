export default function SectionHeader({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignClasses = {
    center: 'text-center',
    left: 'text-left',
  };

  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-copper-600 mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-warm-900 text-balance leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-warm-600 leading-relaxed max-w-xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
