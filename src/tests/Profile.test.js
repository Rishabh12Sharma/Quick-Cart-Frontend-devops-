import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Profile from "../components/Profile";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("Profile Component", () => {
  const mockUser = {
    name: "Rishabh",
    email: "test@test.com",
  };

  const mockLogout = jest.fn();

  test("renders user profile", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser, logout: mockLogout }}>
          <Profile />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Rishabh/i)).toBeInTheDocument();
  });

  test("redirects if not logged in", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: null }}>
          <Profile />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("logout works", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser, logout: mockLogout }}>
          <Profile />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Logout/i));

    expect(mockLogout).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});