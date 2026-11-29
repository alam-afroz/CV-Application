import "../styles/Button.css";

export default function Button({
  text,
  className = "",
  type = "button",
  handleClick,
}) {
  return (
    <button type={type} className={className} onClick={handleClick}>
      {text}
    </button>
  );
}
