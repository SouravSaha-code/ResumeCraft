import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function ForgotPassword() {

  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resetLink, setResetLink] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");
    setResetLink("");

    if (!email) {
      setError("Please enter your email");
      return;
    }

    try {

      const response = await API.post(
        "/api/forgot-password",
        {
          email: email
        }
      );

      setMessage(response.data.message);
      setResetLink(response.data.reset_link);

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

        <h1 className="text-3xl font-bold text-white text-center mb-4">
          Forgot Password?
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Enter your email to reset your password.
        </p>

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

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 py-3 rounded-lg text-white hover:bg-purple-700"
          >
            Create Reset Link
          </button>

        </form>

        {resetLink && (
          <div className="mt-6">

            <p className="text-gray-400 text-sm mb-2">
              Development reset link:
            </p>

            <a
              href={resetLink}
              className="text-purple-400 break-all hover:underline"
            >
              Reset Password
            </a>

          </div>
        )}

        <p className="text-gray-400 text-center mt-6">

          Remember your password?

          <Link
            to="/login"
            className="text-purple-400 ml-2 hover:underline"
          >
            Back to Login
          </Link>

        </p>

      </div>

    </div>
  );
}