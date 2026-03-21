import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CartPage from "../components/CartPage";
import { CartContext } from "../context/CartContext";
import { MemoryRouter } from "react-router-dom";

// Mock navigate
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("CartPage Component", () => {
  const mockCart = [
    {
      _id: "1",
      name: "Laptop",
      price: 50000,
      quantity: 1,
      image: "test.jpg",
    },
  ];

  const mockRemove = jest.fn();
  const mockUpdate = jest.fn();

  test("renders empty cart message", () => {
    render(
      <MemoryRouter>
        <CartContext.Provider
          value={{ cart: [], removeFromCart: mockRemove, updateQuantity: mockUpdate }}
        >
          <CartPage />
        </CartContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test("renders cart items", () => {
    render(
      <MemoryRouter>
        <CartContext.Provider
          value={{ cart: mockCart, removeFromCart: mockRemove, updateQuantity: mockUpdate }}
        >
          <CartPage />
        </CartContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Laptop/i)).toBeInTheDocument();
    expect(screen.getAllByText(/50000/i).length).toBeGreaterThan(0);
  });

  test("calls removeFromCart on button click", () => {
    render(
      <MemoryRouter>
        <CartContext.Provider
          value={{ cart: mockCart, removeFromCart: mockRemove, updateQuantity: mockUpdate }}
        >
          <CartPage />
        </CartContext.Provider>
      </MemoryRouter>
    );

    const removeBtn = screen.getByText(/Remove/i);
    fireEvent.click(removeBtn);

    expect(mockRemove).toHaveBeenCalledWith("1");
  });

  test("updates quantity", () => {
    render(
      <MemoryRouter>
        <CartContext.Provider
          value={{ cart: mockCart, removeFromCart: mockRemove, updateQuantity: mockUpdate }}
        >
          <CartPage />
        </CartContext.Provider>
      </MemoryRouter>
    );

    const input = screen.getByRole("spinbutton");
    fireEvent.change(input, { target: { value: "2" } });

    expect(mockUpdate).toHaveBeenCalledWith("1", 2);
  });

  test("navigates to checkout", () => {
    render(
      <MemoryRouter>
        <CartContext.Provider
          value={{ cart: mockCart, removeFromCart: mockRemove, updateQuantity: mockUpdate }}
        >
          <CartPage />
        </CartContext.Provider>
      </MemoryRouter>
    );

    const btn = screen.getByText(/Proceed to Checkout/i);
    fireEvent.click(btn);

    expect(mockNavigate).toHaveBeenCalledWith("/checkout", {
      state: { cart: mockCart },
    });
  });
});