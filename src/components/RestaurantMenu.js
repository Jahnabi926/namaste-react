import React from "react";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import { MENU_TYPE } from "../utils/constants";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  const { resId } = useParams();

  const resInfo = useRestaurantMenu(resId);

  const [showIndex, setShowIndex] = useState(1);

  if (resInfo == null) return <Shimmer />;
  // if there is no dependency array, the useEffect api call will run everytime my component renders. We dont need, we only need once on initial render.
  const { name, cuisines, costForTwo } = resInfo?.cards[2]?.card?.card?.info;
  // Object destructuring
  //optional chaining
  const { itemCards } =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card;
  console.log("ItemCards", itemCards);

  const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (c) => c.card?.card?.["@type"] === MENU_TYPE,
    );

  console.log("Categories-", categories);

  return (
    <div className="text-center">
      <h1 className="font-bold my-6 text-2xl">{name}</h1>
      <p className="font-bold text-lg">
        {cuisines.join(" , ")} - {costForTwo}
      </p>
      {/* categories accordions */}
      {categories.map((category, index) => {
        return (
          <RestaurantCategory
            key={category?.card?.card?.title}
            data={category?.card?.card}
            showItems={index === showIndex ? true : false}
            setShowIndex={() =>
              setShowIndex(index === showIndex ? null : index)
            } //by clicking on the child the parent's state should change. opening only one accordion at a time. close others.
          />
          //lifting the state "showItems" up from child "restaurantCategory" to parent "restaurantmenu".
          // Hence restaurantCategory is a controlled component and Restaurant Menu is a uncontrolled component.
        );
      })}
    </div>
  );
};

export default RestaurantMenu;
