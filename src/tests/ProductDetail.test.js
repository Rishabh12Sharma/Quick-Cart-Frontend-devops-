import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ProductDetail from "../components/ProductDetail";
import { MemoryRouter } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

// Mock APIs
jest.mock("../api/api", () => ({
  getProductById: jest.fn(() =>
    Promise.resolve({
      _id: "1",
      name: "Laptop",
      description: "Good laptop",
      price: 50000,
      image: "img.jpg",
    })
  ),
  getReviewsByProductId: jest.fn(() =>
    Promise.resolve([
      { _id: "r1", name: "Rishabh", rating: 5, comment: "Great!", userId: "123" },
    ])
  ),
  addReview: jest.fn(() =>
    Promise.resolve({
      _id: "r2",
      name: "User",
      rating: 5,
      comment: "Nice!",
      userId: "123",
    })
  ),
  deleteReview: jest.fn(() => Promise.resolve()),
}));

// Mock router
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useParams: () => ({ productId: "1" }),
  useNavigate: () => jest.fn(),
}));

describe("ProductDetail Component", () => {
  const mockAddToCart = jest.fn();
  const mockUser = { userId: "123", name: "Rishabh" };

  test("renders product details", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser }}>
          <CartContext.Provider value={{ addToCart: mockAddToCart }}>
            <ProductDetail />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect((await screen.findAllByText(/Laptop/i))[0]).toBeInTheDocument();
  });

  test("adds product to cart", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser }}>
          <CartContext.Provider value={{ addToCart: mockAddToCart }}>
            <ProductDetail />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    const btn = await screen.findByText(/Add to Cart/i);
    fireEvent.click(btn);

    expect(mockAddToCart).toHaveBeenCalled();
  });

  test("submits review", async () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: mockUser }}>
          <CartContext.Provider value={{ addToCart: mockAddToCart }}>
            <ProductDetail />
          </CartContext.Provider>
        </AuthContext.Provider>
      </MemoryRouter>
    );

    fireEvent.change(await screen.findByLabelText(/Comment/i), {
      target: { value: "Nice product" },
    });

    fireEvent.click(screen.getByText(/Submit Review/i));

    await waitFor(() => {
      expect(screen.getByText(/Nice!/i)).toBeInTheDocument();
    });
  });
});