// client/src/components/common/NumberInput.jsx

// Controlled numeric input that blocks letters, scientific notation (e/E), signs (+/-), and overflow.
// Uses type="text" with mobile numeric/decimal inputMode for consistent cross-browser keystroke filtering.

export default function NumberInput({
  value,
  onChange,
  max,
  decimals = 0,
  className = "input w-full",
  ...rest
}) {
  // Allow only digits and, when decimals > 0, at most one decimal point with up to `decimals` digits.
  const pattern =
    decimals > 0 ? new RegExp(`^\\d*(\\.\\d{0,${decimals}})?$`) : /^\d*$/;

  const handleChange = (event) => {
    const next = event.target.value.trim();

    if (next === "") {
      onChange("");
      return;
    }

    if (!pattern.test(next)) {
      return;
    }

    // Allow a lone "." while typing decimals, but cap numeric values at `max` when provided.
    if (next !== "." && max !== undefined && Number(next) > max) {
      return;
    }

    onChange(next);
  };

  return (
    <input
      type="text"
      inputMode={decimals > 0 ? "decimal" : "numeric"}
      autoComplete="off"
      value={value ?? ""}
      onChange={handleChange}
      className={className}
      {...rest}
    />
  );
}
