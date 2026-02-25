"use client";

import { useState } from "react";
import { apiFetch } from "../../src/lib/api";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

  try {

    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    });

    console.log(data);

    if (data.accessToken) {

      localStorage.setItem(
        "token",
        data.accessToken
      );

      alert("Login Success");

    } else {
      alert("Login Failed");
    }

  } catch (err) {

    console.log(err);
    alert("Login Failed");

  }

};

  return (
    <div style={{ padding: 40 }}>

      <h1>Login</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={login}>
        Login
      </button>

    </div>
  );
}