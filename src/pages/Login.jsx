import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const { login } = useAuth();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!form.username || !form.password) {
      setMessage("Please fill all fields");
      return;
    }

    const result = await login(form);
    if (!result.success) {
      setMessage(result.message || "Login failed");
    }
  }

  return (
    <div className="flex items-center justify-center">
      <div className="bg-white shadow-lg p-8 rounded-xl w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="username"
            type="text"
            placeholder="Username"
            className="w-full p-3 border rounded-md"
            value={form.username}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-md"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-md"
          >
            Login
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-sm text-red-600">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

