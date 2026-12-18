import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import axios from "axios";

function LoginPage() {
  const [email, setNewEmail] = useState("");
  const [password, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const result = await login(email, password);

      localStorage.setItem("token", result.token);

      navigate("/home");
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError("Incorrect email or password");
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  }

  return (
    <>
      <h1>LoginPage</h1>
      <div className="min-h-screen min-w-screen flex items-center justify-center bg-blue-100">
        <form
          action=""
          className="w-full max-w-md p-16 border bg-red-100"
          onSubmit={handleSubmit}
        >
          {error && (
            <p role="alert" className="text-red-600 bg-red-100 p-2 rounded">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              className="border m-2"
              onChange={(event) => setNewEmail(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              className="border m-2"
              onChange={(event) => setNewPassword(event.target.value)}
            />
          </div>

          <button className="bg-blue-500 px-4 py-2 hover:bg-blue-700 cursor-pointer">
            Login
          </button>
        </form>
      </div>
    </>
  );
}
export default LoginPage;
