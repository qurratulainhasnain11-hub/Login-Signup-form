import React, { useRef, useState } from "react";
import "../Styling/Login.css";
import Input from "./Input";
import Button from "./Button";

function Login() {
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("successfully signed in!");
  }

  return (
    <div className="login">
      <form onSubmit={handleSubmit}>
        <h1>Welcome!</h1>

        <Input
          ref={emailRef}
          label="E-mail:"
          type="email"
          name="email"
          id="email"
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setemail(e.target.value)}
        />

        <Input
          ref={passwordRef}
          label="Password:"
          type="password"
          name="password"
          id="password"
          value={password}
          placeholder={"Enter Your Password"}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="btn " type="submit" text="Login" />
      </form>
    </div>
  );
}

export default Login;
