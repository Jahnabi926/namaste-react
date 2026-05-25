import { fireEvent, render, screen } from "@testing-library/react";
import { act } from "react";
import RestaurantMenu from "../RestaurantMenu";
import MOCK_MENU_DATA from "../__tests__/mocks/mockResMenu.json";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import Header from "../Header";
import { BrowserRouter } from "react-router";
import "@testing-library/jest-dom";
import Cart from "../Cart";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(MOCK_MENU_DATA),
  }),
);
it("Should load Restaurant menu Component", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Provider store={appStore}>
          <Header />
          <RestaurantMenu />
          <Cart />
        </Provider>
        ,
      </BrowserRouter>,
    ),
  );

  const accordionHeader = screen.getByText("Starters (3)");
  fireEvent.click(accordionHeader);

  expect(screen.getAllByTestId("foodItems").length).toBe(3);

  expect(screen.getByText("Cart(0)")).toBeInTheDocument();

  const addBtns = screen.getAllByRole("button", { name: "Add +" });
  fireEvent.click(addBtns[0]);

  expect(screen.getByText("Cart(1)")).toBeInTheDocument();

  fireEvent.click(addBtns[1]);

  expect(screen.getByText("Cart(2)")).toBeInTheDocument();

  // inside cart page
  expect(screen.getAllByTestId("foodItems").length).toBe(5); // 2 on cart haeder and 3 on cart page
  fireEvent.click(screen.getByRole("button", { name: "Clear Cart" }));

  //Clear cart and now length will reduce by 2
  expect(
    screen.getByText("Cart is empty. Add Items to the cart"),
  ).toBeInTheDocument();

  expect(screen.getAllByTestId("foodItems").length).toBe(3);
});

//note - make separate tests for each event from this file
