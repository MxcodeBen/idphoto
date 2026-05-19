export default function Badge({ variant = 'default', className = '', children }) {
  const variants = {
    default: 'bg-warm-100 text-warm-700',
    copper: 'bg-copper-50 text-copper-700',
    sage: 'bg-sage-50 text-sage-700',
    outline: 'border border-warm-300 text-warm-600',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 text-xs font-medium tracking-wide uppercase rounded-full ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
