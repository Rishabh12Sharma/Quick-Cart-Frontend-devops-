import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Checkout from "../components/Checkout";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// Mock API
jest.mock("../api/api", () => ({
  placeOrder: jest.fn(() => Promise.resolve({ success: true })),
}));

// Mock navigate
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useLocation: () => ({
    state: {
      cart: [
        { _id: "1", name: "Phone", price: 10000, quantity: 2, image: "img.jpg" },
      ],
    },
  }),
}));

describe("Checkout Component", () => {
  const mockUser = { userId: "123" };

  test("renders checkout page", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser }}>
          <Checkout />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Checkout Page/i)).toBeInTheDocument();
    expect(screen.getByText(/Phone/i)).toBeInTheDocument();
  });

  test("places order successfully", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser }}>
          <Checkout />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Place Order/i));

    await waitFor(() => {
      expect(screen.getByText(/Order placed successfully/i)).toBeInTheDocument();
    });
  });

  test("shows error if user not logged in", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: null }}>
          <Checkout />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Place Order/i));

    expect(await screen.findByText(/User not logged in/i)).toBeInTheDocument();
  });
});