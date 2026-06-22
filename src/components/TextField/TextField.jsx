export default function TextField({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  helperText,
  required = false,
  register,
  className = '',
  ...props
}) {
  const inputBase =
    'w-full px-3 py-2 bg-white text-gray-900 placeholder-gray-400 border rounded-md shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-opacity-50';

  const inputState = error
    ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
    : 'border-gray-300 focus:border-[#527E4B] focus:ring-[#527E4B]';

  return (
    <div className={className}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}

      {register ? (
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          className={`${inputBase} ${inputState}`}
          {...register(name)}
          {...props}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${inputBase} ${inputState}`}
          {...props}
        />
      )}

      {(error || helperText) && (
        <p className={`mt-1 text-xs ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}
