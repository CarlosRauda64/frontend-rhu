export default function TextField({ label, name, register, errors, ...props }) {
  return (
    <div>
      {label && <label htmlFor={name}>{label}</label>}
      <input id={name} {...register(name)} {...props} />
      {errors?.[name] && <span>{errors[name].message}</span>}
    </div>
  );
}
