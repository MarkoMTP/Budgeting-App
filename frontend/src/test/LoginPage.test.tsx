import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { login } from "../services/authService";
import { expect, describe, it, vi } from "vitest";
import LoginPage from "../pages/LoginPage";
import App from "../pages/App";
import userEvent from "@testing-library/user-event";

vi.mock("../services/authService", () => ({
  login: vi.fn(),
}));

describe("Login page test", () => {
  it("Renders the login form correctly", () => {
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  it("Successfull login", async () => {
    const user = userEvent.setup();
    vi.mocked(login).mockResolvedValue({
      token: "fake-token",
    });
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/home" element={<App />} />
        </Routes>
      </MemoryRouter>,
    );
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    await user.type(emailInput, "fake@gmail.com");
    await user.type(passwordInput, "password123");
    await user.click(loginButton);

    expect(
      await screen.findByRole("heading", { name: "Welcome" }),
    ).toBeInTheDocument();
  });

  it("Failed login", async () => {
    const user = userEvent.setup();
    vi.mocked(login).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 401,
      },
    });
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/home" element={<App />} />
        </Routes>
      </MemoryRouter>,
    );
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    await user.type(emailInput, "fake@gmail.com");
    await user.type(passwordInput, "password123");
    await user.click(loginButton);
    expect(localStorage.getItem("token")).toBeNull();
    expect(
      await screen.findByText(/Incorrect email or password/i),
    ).toBeInTheDocument();
  });

  it("External error while login", async () => {
    const user = userEvent.setup();
    vi.mocked(login).mockRejectedValue({
      isAxiosError: true,
      message: "Network Error",
    });
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/home" element={<App />} />
        </Routes>
      </MemoryRouter>,
    );
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    await user.type(emailInput, "fake@gmail.com");
    await user.type(passwordInput, "password123");
    await user.click(loginButton);
    expect(localStorage.getItem("token")).toBeNull();
    expect(
      await screen.findByText(/Something went wrong. Please try again./i),
    ).toBeInTheDocument();
  });
});
