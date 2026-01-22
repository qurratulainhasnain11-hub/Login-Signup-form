import React, { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import "../Styling/Login.css";

function Signup() {
  const [userinfo, setUserinfo] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  function handleonChange(e) {
    setUserinfo({ ...userinfo, [e.target.name]: e.target.value });
  }
  function handleSignup(e) {
    e.preventDefault();

    console.log("successfully signed up!");
  }
  return (
    <div className="signup">
      <form onSubmit={handleSignup}>
        <h1>SignUp-Form</h1>

        <Input
          label="Name:"
          type="text"
          name="name"
          id="namel"
          value={userinfo.name}
          placeholder="Enter your name"
          autoComplete="off"
          onChange={handleonChange}
        />

        <Input
          label="E-mail:"
          type="email"
          name="email"
          id="email"
          value={userinfo.email}
          placeholder="Enter your email"
          onChange={handleonChange}
        />
        <Input
          label="Phone:"
          type="tel"
          name="phone"
          id="phone"
          value={userinfo.phone}
          placeholder="Enter your Phone no."
          onChange={handleonChange}
        />

        <Input
          label="Password:"
          type="password"
          name="password"
          id="password"
          value={userinfo.password}
          placeholder={"Enter your password"}
          autoComplete="new-password"
          onChange={handleonChange}
        />

        <Input
          label="Confirm Password:"
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          value={userinfo.confirmPassword}
          placeholder={"Re-enter your password"}
          onChange={handleonChange}
        />

        <Button className="btn" type="submit" text="Sign-Up" />
      </form>
    </div>
  );
}

export default Signup;
