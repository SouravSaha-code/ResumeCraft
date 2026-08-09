import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      const response = await API.post("/api/login", {
        email: email,
        password: password
      });

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setMessage(response.data.message);

      navigate("/dashboard");

    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Unable to connect to the server");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">

      <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Login
        </h1>

        {message && (
          <div className="bg-green-600 text-white p-3 rounded-lg mb-4 text-center">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Email */}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white"
          />

          {/* Password */}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white"
          />

          {/* Forgot Password */}

          <div className="text-right">

            <Link
              to="/forgot-password"
              className="text-purple-400 text-sm hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          {/* Login button */}

          <button
            type="submit"
            className="w-full bg-purple-600 py-3 rounded-lg text-white hover:bg-purple-700"
          >
            Login
          </button>

        </form>

        <p className="text-gray-400 text-center mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-purple-400 ml-2 hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}