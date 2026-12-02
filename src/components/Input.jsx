import "../styles/Input.css";

export default function Input({
  label,
  type = "text",
  placeholder,
  required,
  handleChanges,
  id,
  value,
  disabled = false,
}) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        name={id}
        placeholder={placeholder}
        required={required}
        onChange={handleChanges}
        defaultValue={value}
        disabled={disabled}
      />
    </>
  );
}
