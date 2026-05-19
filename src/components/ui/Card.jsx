export default function Card({ className = '', hover = false, padding = true, children }) {
  return (
    <div
      className={`
        bg-white rounded-lg border border-warm-200
        ${padding ? 'p-6 sm:p-8' : ''}
        ${hover ? 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-0.5' : 'shadow-subtle'}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
