import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import userEvent from "@testing-library/user-event";
import { register } from "../services/authService.tsx";

vi.mock("../services/authService", () => ({
  register: vi.fn(),
}));

describe("Register Form Test", () => {
  it("Renders the register form correctly", () => {
    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  it("Registration successfull", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockResolvedValue(
      "Registration Successfull, added user Marko",
    );

    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    await user.type(nameInput, "Marko");
    await user.type(emailInput, "fake@gmail.com");
    await user.type(passwordInput, "password123");
    await user.click(submitBtn);

    expect(register).toHaveBeenCalledWith(
      "Marko",
      "fake@gmail.com",
      "password123",
    );

    expect(
      await screen.findByRole("heading", { name: "LoginPage" }),
    ).toBeInTheDocument();
  });

  it("Registration fails; Email not correct", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 400,
        data: {
          error: [
            {
              path: ["email"],
              message: "Please enter a valid email address",
            },
          ],
        },
      },
    });

    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    await user.type(nameInput, "Marko");
    await user.type(emailInput, "fakegmail@fksjmfk");
    await user.type(passwordInput, "password123");
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Please enter a valid email address/i),
    ).toBeInTheDocument();
  });

  it("Registration fails; Passeword must contain at least 1 number", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 400,
        data: {
          error: [
            {
              path: ["password"],
              message: "Password must contain at least 1 number",
            },
          ],
        },
      },
    });

    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    await user.type(nameInput, "Marko");
    await user.type(emailInput, "fakegmail@fksjmfk.com");
    await user.type(passwordInput, "passfsdfdfsdfsdsss");
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Password must contain at least 1 number/i),
    ).toBeInTheDocument();
  });

  it("Registration fails; Password needs to be at least 8 char long", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 400,
        data: {
          error: [
            {
              path: ["password"],
              message: "Password must be longer than 8 character",
            },
          ],
        },
      },
    });

    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    await user.type(nameInput, "Marko");
    await user.type(emailInput, "fakegmail@fksjmfk.com");
    await user.type(passwordInput, "pass123");
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Password must be longer than 8 character/i),
    ).toBeInTheDocument();
  });
  it("Registration failed: User already exists", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 400,
        data: "Email already in use",
      },
    });
    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    await user.type(nameInput, "FakeUser1");
    await user.type(emailInput, "fakegmail@user.com");
    await user.type(passwordInput, "fakeUser12");
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Email already in use/i),
    ).toBeInTheDocument();
  });

  it("Registration Failed by network error", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockRejectedValue({
      isAxiosError: true,
      message: "Network Error",
    });

    render(
      <MemoryRouter initialEntries={["/register"]}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>,
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    await user.type(nameInput, "FakeUser1");
    await user.type(emailInput, "fakegmail@user.com");
    await user.type(passwordInput, "fakeUser12");
    await user.click(submitBtn);

    expect(
      await screen.findByText(/Something went wrong. Please try again./i),
    ).toBeInTheDocument();
  });
});
