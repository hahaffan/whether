function UnitToggle({ unit, onToggle }) {
  return (
    <div className="toggle-container">
      <span className={unit === "metric" ? "active-unit" : ""}>°C</span>

      <button
        className="toggle-btn"
        onClick={onToggle}
        aria-label="Toggle temperature unit"
        type="button"
      >
        <span
          className={`toggle-slider ${unit === "imperial" ? "toggled" : ""}`}
        />
      </button>

      <span className={unit === "imperial" ? "active-unit" : ""}>°F</span>
    </div>
  );
}

export default UnitToggle;