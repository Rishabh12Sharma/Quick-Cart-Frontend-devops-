import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import NavbarComponent from "../components/NavbarComponent";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("Navbar Component", () => {
  const mockCart = [
    { name: "Item1", price: 100, quantity: 2 },
  ];

  test("renders brand name", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: null }}>
          <CartContext.Provider value={{ cart: [] }}>
            <NavbarComponent />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText(/QuickCart/i)).toBeInTheDocument();
  });

  test("shows cart count", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: null }}>
          <CartContext.Provider value={{ cart: mockCart }}>
            <NavbarComponent />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText("(2)")).toBeInTheDocument();
  });

  test("search functionality works", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: null }}>
          <CartContext.Provider value={{ cart: [] }}>
            <NavbarComponent />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/Search products/i);

    fireEvent.change(input, { target: { value: "laptop" } });
    fireEvent.submit(input.closest("form"));

    expect(mockNavigate).toHaveBeenCalledWith(
      "/products/search?query=laptop"
    );
  });

  test("logout button works", () => {
    const mockLogout = jest.fn();

    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: { name: "Rishabh" }, logout: mockLogout }}>
          <CartContext.Provider value={{ cart: [] }}>
            <NavbarComponent />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Logout/i));

    expect(mockLogout).toHaveBeenCalled();
  });
});