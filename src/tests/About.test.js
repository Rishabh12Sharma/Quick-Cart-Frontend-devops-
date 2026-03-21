import React from "react";
import { render, screen } from "@testing-library/react";
import About from "../components/About";

describe("About Component", () => {
  test("renders About QuickCart heading", () => {
    render(<About />);
    expect(screen.getByText(/About QuickCart/i)).toBeInTheDocument();
  });

  test("renders mission section", () => {
    render(<About />);
    expect(screen.getAllByText(/Our Mission/i)[0]).toBeInTheDocument();
  });

  test("renders values list", () => {
    render(<About />);
    expect(screen.getByText(/Customer First/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Quality/i)[0]).toBeInTheDocument(); // ✅ FIXED
  });

  test("renders contact link", () => {
    render(<About />);
    const link = screen.getByText(/reach out to us/i);
    expect(link).toBeInTheDocument();
    expect(link.closest("a")).toHaveAttribute("href", "/contact");
  });
});