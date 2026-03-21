import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Login from "../components/Login";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

jest.mock("axios");

window.alert = jest.fn();

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("Login Component", () => {
  const mockLogin = jest.fn();

  test("renders login form", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ login: mockLogin }}>
          <Login />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    // ✅ FIXED
    expect(
      screen.getByRole("heading", { name: /Login/i })
    ).toBeInTheDocument();
  });

  test("shows validation error", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ login: mockLogin }}>
          <Login />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    // ✅ FIXED
    fireEvent.click(
      screen.getByRole("button", { name: /Login/i })
    );

    expect(
      await screen.findByText(/Email is required/i)
    ).toBeInTheDocument();
  });

  test("successful login", async () => {
    axios.post.mockResolvedValue({
      data: { token: "fake-token" },
    });

    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ login: mockLogin }}>
          <Login />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByPlaceholderText(/password/i), {
      target: { value: "123456" },
    });

    // ✅ FIXED
    fireEvent.click(
      screen.getByRole("button", { name: /Login/i })
    );

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });
});