import React from "react";

function Input({
  label,
  type,
  name,
  id,
  value,
  placeholder,
  autoComplete,
  onChange,
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={onChange}
      />
    </div>
  );
}

export default Input;
