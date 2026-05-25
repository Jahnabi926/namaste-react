import { render, screen } from "@testing-library/react";
import RestaurantCard, { withPromotedLabel } from "../RestaurantCard";
import MOCK_DATA from "../__tests__/mocks/resCardMock.json";
import "@testing-library/jest-dom";

it("Should render RestaurantCard component with props Data", () => {
  render(<RestaurantCard resData={MOCK_DATA} />);

  const name = screen.getByText("Pizza Paradise");
  expect(name).toBeInTheDocument();
});

it("Should render RestaurantCard component with Promoted label", () => {
  // Wrap RestaurantCard inside the withPromotedLabel HOC function
  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);
  // Render the newly enhanced component
  render(<RestaurantCardPromoted resData={MOCK_DATA} />);

  const promotedLabel = screen.getByText("Promoted");
  expect(promotedLabel).toBeInTheDocument();
});
