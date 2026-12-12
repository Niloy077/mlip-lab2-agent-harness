import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import AuthProvider from "../context/AuthContext";
import CartProvider from "../context/CartContext";
import Cart from "../pages/Cart";
import ProductCard from "../components/ProductCard";
import { getProductById } from "../data/products";

const product = getProductById(1);

function renderCart() {
  return render(
    <MemoryRouter>
      <CartProvider>
        <AuthProvider>
          <ProductCard product={product} />
          <Cart />
        </AuthProvider>
      </CartProvider>
    </MemoryRouter>,
  );
}

describe("shopping cart", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("adds a product and updates the item count and total price", () => {
    renderCart();

    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));

    expect(screen.getAllByText("Wireless Headphones")).toHaveLength(2);
    expect(
      screen.getByRole("heading", { name: "Total Items: 1" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Total Price: $89.99" }),
    ).toBeInTheDocument();
  });

  it("updates the item count and total price when quantity increases and decreases", () => {
    renderCart();
    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));

    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));

    expect(
      screen.getByRole("heading", { name: "Total Items: 2" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Total Price: $179.98" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Decrease quantity" }));

    expect(
      screen.getByRole("heading", { name: "Total Items: 1" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Total Price: $89.99" }),
    ).toBeInTheDocument();
  });

  it("removes an item and resets the cart totals", () => {
    renderCart();
    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove item" }));

    expect(
      screen.getByRole("heading", { name: "Your cart is empty" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /^Total Items:/ }),
    ).not.toBeInTheDocument();
  });
});
