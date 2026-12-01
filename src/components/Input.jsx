import "../styles/Input.css";

export default function Input({
  label,
  type = "text",
  placeholder,
  required,
  handleChanges,
  id,
  value,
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
      />
    </>
  );
}
