"use client";

import { useState } from "react";
import { login } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState("student");

  const handleLogin = () => {
    login({
      id: "1",
      name: "Test User",
      role: role as any,
    });

    router.push("/");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Login</h1>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="assistant">Assistant</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}