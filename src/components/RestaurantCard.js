import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";
const RestaurantCard = (props) => {
  const { resData } = props;
  const { loggedInUser } = useContext(UserContext);
  const { name, avgRating, cuisines, cloudinaryImageId, sla } = resData?.info;

  console.log("RestaurantData", resData);
  return (
    <div
      data-testid="resCard"
      className="m-4 p-4 w-50 rounded-lg bg-green-50 hover:bg-amber-50"
    >
      <img
        className="rounded-lg"
        src={CDN_URL + cloudinaryImageId}
        alt="res-logo"
        onError={(e) => {
          e.target.onerror = null; // Prevents an infinite loop if the fallback also fails
          // This function runs if the primary image fails to load
          e.target.src =
            "https://cdn.pixabay.com/photo/2016/11/20/09/06/bowl-1842294_1280.jpg";
        }}
      />
      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>{cuisines.join(" , ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{sla?.slaString}</h4>
      <h4>User: {loggedInUser}</h4>
    </div>
  );
};

//Higher order component

//input - restaurantCard => output -- restaurantCardPromoted

export const withPromotedLabel = (restaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};
export default RestaurantCard;
