import { LOGO_URL } from "../utils/constants";
import { useState, useEffect, useContext } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnNameReact, setBtnNameReact] = useState("Login");
  console.log("Header rendered");
  console.log(btnNameReact);
  //useState is used to create local state variables inside our function component{higher level}
  // Never create useState variables inside if-else, for loop, inside functions.
  //if no dependency array, then useEffect is called on every render.
  //if dependency array is empty = [] , then useEffect is called only on initial render
  //if we put something inside the dependency array, thn useEffect will be called only when the dependency changes.
  // Link component works as anchor tag of html but anchor tag will refresh/reload the whole page, which we don't require, hence we use Link.
  //That is why our React app is called single page applications, because only components gets changed/refreshed not the whole page/website.

  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    console.log("useEffect of Header called");
  }, [btnNameReact]);

  const { loggedInUser } = useContext(UserContext);
  console.log("context data", loggedInUser);

  //Subscribing to the store using a Selector

  const cartItems = useSelector((store) => store.cart.items);
  console.log("CartItems-", cartItems);

  return (
    <div className="flex justify-between bg-lime-50 shadow-lg sm:bg-green-50 lg:bg-green-100">
      <div className="logo-container">
        <img className="w-56" src={LOGO_URL}></img>
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">Online Status : {onlineStatus ? "🟢" : "🔴"}</li>
          <li className="px-4">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4">
            <Link to="/about">About Us</Link>
          </li>
          <li className="px-4">
            <Link to="/contact">Contact Us</Link>
          </li>
          <Link to="/cart">
            <li className="px-4 font-bold text-xl">Cart({cartItems.length})</li>
          </Link>
          <li className="px-4">
            <Link to="/grocery">Grocery</Link>
          </li>
          <button
            className="login"
            onClick={() => {
              btnNameReact == "Login"
                ? setBtnNameReact("LogOut")
                : setBtnNameReact("Login");
              console.log(btnNameReact);
            }}
          >
            {btnNameReact}
          </button>
          <li className="px-4 font-bold">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
