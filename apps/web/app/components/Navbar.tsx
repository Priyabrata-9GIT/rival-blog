"use client";

import { useEffect, useState } from "react";

export default function Navbar() {

  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (

    <div
      style={{
        padding: 15,
        borderBottom: "1px solid #ddd",
        marginBottom: 20,
        display: "flex",
        justifyContent: "space-between",
      }}
    >

      <div>

        <a href="/" style={{ marginRight: 15 }}>
          Feed
        </a>

        {token && (
          <a href="/dashboard">
            Dashboard
          </a>
        )}

      </div>

      <div>

        {!token && (
          <a href="/login">
            Login
          </a>
        )}

        {token && (
          <button onClick={logout}>
            Logout
          </button>
        )}

      </div>

    </div>

  );
}