const PRESETS = [
  { bg: "checker", label: "Transparent", className: "swatch-checker" },
  { bg: "#ffffff", label: "White" },
  { bg: "#15171c", label: "Charcoal" },
  { bg: "#ff6b35", label: "Orange" },
  { bg: "#3b6bff", label: "Blue" },
  { bg: "#2bbf7a", label: "Green" },
];

export default function BackgroundSwatches({ activeBg, onChange }) {
  return (
    <div className="bg-swatches" role="group" aria-label="Background preview">
      <span className="swatch-label">Preview on</span>

      {PRESETS.map(({ bg, label, className }) => (
        <button
          key={bg}
          type="button"
          className={`swatch ${className || ""} ${activeBg === bg ? "active" : ""}`}
          style={bg !== "checker" ? { "--c": bg } : undefined}
          aria-label={label}
          onClick={() => onChange(bg)}
        />
      ))}

      <label
        className={`swatch swatch-custom ${
          !PRESETS.some((p) => p.bg === activeBg) ? "active" : ""
        }`}
        aria-label="Custom color"
      >
        <input
          type="color"
          value={!PRESETS.some((p) => p.bg === activeBg) ? activeBg : "#ffd166"}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}
