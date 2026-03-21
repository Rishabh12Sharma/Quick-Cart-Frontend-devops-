import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ProductList from "../components/ProductList";
import { MemoryRouter } from "react-router-dom";

// Mock API
jest.mock("../api/api", () => ({
  getProducts: jest.fn(() =>
    Promise.resolve([
      { _id: "1", name: "Laptop", price: 50000, description: "Good", image: "img.jpg" },
      { _id: "2", name: "Shoes", price: 2000, description: "Nice", image: "img.jpg" },
    ])
  ),
}));

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useLocation: () => ({
    search: "",
  }),
}));

describe("ProductList Component", () => {

  test("renders products", async () => {
    render(
      <MemoryRouter>
        <ProductList />
      </MemoryRouter>
    );

    expect(await screen.findByText(/Laptop/i)).toBeInTheDocument();

    // wait for loading to finish (removes act warning)
    await waitFor(() =>
      expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument()
    );
  });

test("filters by price", async () => {
  render(
    <MemoryRouter>
      <ProductList />
    </MemoryRouter>
  );

  // wait for initial load
  await screen.findByText(/Laptop/i);

  // apply filter
  fireEvent.change(screen.getByPlaceholderText(/Min/i), {
    target: { value: "3000" },
  });

  // ✅ wait until ONLY one product card exists
  await waitFor(() => {
    const productCards = document.querySelectorAll(".product-card");
    expect(productCards.length).toBe(1);
  });

  // ✅ verify correct product
  expect(screen.getByText(/Laptop/i)).toBeInTheDocument();
});

  test("category change navigates", async () => {
    render(
      <MemoryRouter>
        <ProductList />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByDisplayValue(/All/i), {
      target: { value: "electronic" },
    });

    expect(mockNavigate).toHaveBeenCalledWith("/?category=electronic");
  });
});