import { render, fireEvent } from "@testing-library/react";
import Product from "../pages/product";

const mockProduct = {
  id: "1",
  name: "Energy saving light bulb",
  subtitle: "25W // Packet of 4",
  price: "£12.99",
  description: "Available in 7 watts, 9 watts, 11 watts Spiral Light bulb in B22, bulb switches on instantly, no wait around warm start and flicker free features make for a great all purpose bulb",
  image: "/bulb.png", // point to a local image for tests to avoid an error about i.ibb.co
  specs: {
    Brand: "Philips",
    "Item weight (g)": "77",
    "Dimensions (cm)": "12.6 x 6.2 x 6.2",
    "Item Model number": "E27 ES",
    Colour: "Cool daylight",
  }
};

test("should be able to increase and decrease product quantity", async () => {
  const { getByText, getByTitle } = render(<Product product={mockProduct} />);

  const increaseQuantity = getByText("+");

  const currentQuantity = getByTitle("Current quantity");
  expect(currentQuantity).toHaveTextContent("1");

  fireEvent.click(increaseQuantity);
  expect(currentQuantity).toHaveTextContent("2");

  const decreaseQuantity = getByText("-");

  fireEvent.click(decreaseQuantity);
  expect(currentQuantity).toHaveTextContent("1");
});

test("should be able to add items to the basket", async () => {
  const { getByText, getByTitle } = render(<Product product={mockProduct} />);

  const increaseQuantity = getByText("+");

  const currentQuantity = getByTitle("Current quantity");

  fireEvent.click(increaseQuantity);
  fireEvent.click(increaseQuantity);
  fireEvent.click(increaseQuantity);

  expect(currentQuantity).toHaveTextContent("4");

  const addToBasketElement = getByText("Add to cart");
  fireEvent.click(addToBasketElement);

  const basketItems = getByTitle("Basket items");
  expect(basketItems).toHaveTextContent("4");
});

test("quantity should not be less than 1", () => {
  const { getByTitle } = render(<Product product={mockProduct} />);
  const decrease = getByTitle("Decrease quantity");
  const current = getByTitle("Current quantity");

  fireEvent.click(decrease);
  expect(current).toHaveTextContent("1");
});

test("basket should not change until 'Add to cart' is clicked", () => {
  const { getByText, getByTitle, queryByTitle } = render(<Product product={mockProduct} />);
  const increase = getByTitle("Increase quantity");

  fireEvent.click(increase);
  fireEvent.click(increase);

  // before clicking Add to cart, basket shouldn't exist
  expect(queryByTitle("Basket items")).toBeNull();

  fireEvent.click(getByText("Add to cart"));
  const basket = getByTitle("Basket items");
  expect(basket).toHaveTextContent("3");
});

test("renders product details", () => {
  const { getByText } = render(<Product product={mockProduct} />);

  expect(getByText("Energy saving light bulb")).toBeInTheDocument();
  expect(getByText("£12.99")).toBeInTheDocument();
  expect(getByText(/Available in 7 watts/)).toBeInTheDocument();
});
