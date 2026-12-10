import "../styles/toggleButton.css";

type ToggleButtonProps = {
  value: boolean;
  label?: string;
  onToggle: (value: boolean) => void;
};

const ToggleButton = ({ value, label, onToggle }: ToggleButtonProps) => (
  <div className="toggle-button-container">
    {label && <p className="toggle-button-label">{label}</p>}
    <button
      aria-label="toggle-btn"
      type="button"
      className={`toggle-button ${value ? "on" : "off"}`}
      onClick={() => onToggle(!value)}
      aria-pressed={value}
    >
      <div className="toggle-thumb" />
    </button>
  </div>
);

export default ToggleButton;
