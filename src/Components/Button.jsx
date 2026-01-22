import React from "react";

function Button({ type = "button", text }) {
  return <button type={type}>{text}</button>;
}

export default Button;
