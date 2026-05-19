import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-warm-900 text-warm-50 hover:bg-warm-800 active:bg-warm-950 shadow-subtle hover:shadow-card',
  copper: 'bg-copper-600 text-white hover:bg-copper-700 active:bg-copper-800 shadow-subtle hover:shadow-card',
  outline: 'border-2 border-warm-200 text-warm-800 hover:border-warm-400 hover:bg-warm-100 active:bg-warm-200',
  ghost: 'text-warm-700 hover:bg-warm-100 active:bg-warm-200',
  white: 'bg-white text-warm-900 hover:bg-warm-100 active:bg-warm-200 shadow-subtle hover:shadow-card',
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-sm',
  md: 'px-6 py-3 text-sm rounded-sm',
  lg: 'px-8 py-4 text-base rounded-sm',
  xl: 'px-10 py-5 text-lg rounded-md',
};

const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  href,
  to,
  className = '',
  children,
  ...props
}, ref) => {
  const classes = `inline-flex items-center justify-center font-medium tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-500 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return <a ref={ref} href={href} className={classes} {...props}>{children}</a>;
  }
  if (to) {
    return <Link ref={ref} to={to} className={classes} {...props}>{children}</Link>;
  }
  return <button ref={ref} className={classes} {...props}>{children}</button>;
});

Button.displayName = 'Button';
export default Button;
