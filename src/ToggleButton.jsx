import React, { useState } from "react";
import Login from "./Components/Login";
import Signup from "./Components/Signup";

function ToggleButton() {
  const [formtype, setformtype] = useState(null);

  return (
    <div>
      <button className="btn" onClick={() => setformtype("login")}>
        Click to Login
      </button>
      <button className="btn" onClick={() => setformtype("signup")}>
        Click to Sign-Up
      </button>

      {formtype === "login" ? (
        <Login />
      ) : formtype === "signup" ? (
        <Signup />
      ) : null}
    </div>
  );
}

export default ToggleButton;
