import React from "react";
import { render, screen } from "@testing-library/react";
import Footer from "../components/Footer";

test("renders footer with current year", () => {
  render(<Footer />);
  
  const year = new Date().getFullYear();
  expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  expect(screen.getByText(/QuickCart/i)).toBeInTheDocument();
});