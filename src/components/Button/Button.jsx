export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  className = '',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-[#527E4B] hover:bg-[#466b3f] text-white focus:ring-[#527E4B]',
    secondary:
      'bg-[#5A5A5A] hover:bg-[#4a4a4a] text-white focus:ring-[#5A5A5A]',
    outline:
      'bg-white hover:bg-gray-50 text-[#527E4B] border border-[#527E4B] focus:ring-[#527E4B]',
    danger:
      'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const shape = pill ? 'rounded-full' : 'rounded-md';

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${shape} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
