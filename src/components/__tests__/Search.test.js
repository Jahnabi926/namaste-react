import { fireEvent, render, screen } from "@testing-library/react";
import { act } from "react";
import Body from "../Body";
import MOCK_DATA from "../__tests__/mocks/mockResListData.json";
import { BrowserRouter } from "react-router";
import "@testing-library/jest-dom";

// Simulating a fetch function by defining our own function. fetch is given by browsers but jest / jsdom is browser-like , not a browser. it doesnot understand "fetch". It gives a mock fetch function.
// We are trying to make this fetch function exactly like our browser gives us. global is a global object. fetch returns a promise and The json will have a function which will again return a promise
//we don't need internet or browser to run our test cases, using jsdom. and we don't make actual api calls in tests.
global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MOCK_DATA);
    },
  });
});

it("Should Search Res List for burger input", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Body />{" "}
      </BrowserRouter>,
    ),
  );

  const cardsBeforeSearch = screen.getAllByTestId("resCard");
  expect(cardsBeforeSearch.length).toBe(8); // mock data has 8 cards

  const searchBtn = screen.getByRole("button", { name: "Search" });
  expect(searchBtn).toBeInTheDocument();

  const searchInput = screen.getByTestId("searchInput");
  fireEvent.change(searchInput, { target: { value: "burger" } });
  fireEvent.click(searchBtn);

  //screen should load 1 res card
  const cardsAfterSearch = screen.getAllByTestId("resCard");
  expect(cardsAfterSearch.length).toBe(1);
});

//Since we are doing state updates inside Body component so we wrap our render inside act function
it("Should filter Top Rated Restaurants", async () => {
  await act(async () =>
    render(
      <BrowserRouter>
        <Body />{" "}
      </BrowserRouter>,
    ),
  );
  const cardsBeforeFilter = screen.getAllByTestId("resCard");
  expect(cardsBeforeFilter.length).toBe(8); // mock data has 8 cards

  const topRatedBtn = screen.getByRole("button", {
    name: "Top-rated Restaurants",
  });
  fireEvent.click(topRatedBtn);

  const cardsAfterFilter = screen.getAllByTestId("resCard");
  expect(cardsAfterFilter.length).toBe(2);
});
