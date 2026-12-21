import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";
import axios from "axios";
import { useState } from "react";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setNewEmail] = useState("");
  const [password, setNewPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await register(name, email, password);

      navigate("/login");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const data = err.response?.data;

        if (typeof data === "string") {
          setError(data);
        } else if (
          Array.isArray(data?.error) &&
          typeof data.error[0]?.message === "string"
        ) {
          setError(data.error[0].message);
        } else {
          setError("Something went wrong. Please try again.");
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  }

  return (
    <>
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
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              className="border m-2"
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              type="text"
              name="password"
              id="password"
              className="border m-2"
              onChange={(event) => setNewPassword(event.target.value)}
            />
          </div>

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
          <button className="bg-blue-500 px-4 py-2 hover:bg-blue-700 cursor-pointer">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default RegisterPage;
