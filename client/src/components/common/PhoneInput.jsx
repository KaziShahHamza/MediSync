// client/src/components/common/PhoneInput.jsx

// Controlled Bangladeshi mobile phone input restricted to 11 digits (01XXXXXXXXX).
// Automatically normalizes pasted +880/880 prefixes and strips non-digit characters.

function sanitizePhoneInput(rawValue) {
  const stripped = rawValue.replace(/[\s-]/g, "").replace(/^\+?880(?=1)/, "0");
  return stripped.replace(/\D/g, "").slice(0, 11);
}

export default function PhoneInput({
  value,
  onChange,
  placeholder = "01XXXXXXXXX",
  className = "input w-full",
  ...rest
}) {
  const handleChange = (event) => {
    onChange(sanitizePhoneInput(event.target.value));
  };

  return (
    <input
      type="tel"
      inputMode="tel"
      maxLength={11}
      placeholder={placeholder}
      value={value ?? ""}
      onChange={handleChange}
      className={className}
      {...rest}
    />
  );
}
