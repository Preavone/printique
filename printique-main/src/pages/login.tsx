import { useState } from "react";
import { loginUser } from "../lib/auth";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const success = loginUser(email, password);

    if (success) {
      alert("Login successful");
      window.location.href = "/admin";
    } else {
      alert("Invalid email or password");
    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-zinc-900 p-8 rounded-xl w-80">

        <h1 className="text-2xl mb-6">Login</h1>

        <input
          className="w-full mb-4 p-2 text-black"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-4 p-2 text-black"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-purple-600 w-full p-2 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}