import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import Contact from "./components/Contact";
import Error from "./components/Error";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import RestaurantMenu from "./components/RestaurantMenu";
import UserContext from "./utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from "./components/Cart";

//Chunking or Code Splitting or Dynamic Bundling or Lazy Loading or On demand loading or Dynamic Import

//to create a different bundle for About and Grocery. Optimization process.
const Grocery = lazy(() => import("./components/Grocery")); // lazy loading, lazy is a function from react library, it takes a callback function and import function, to load pages as and when required /only when we are on that page. it will have a different bundle than the main bundle.

const About = lazy(() => import("./components/About"));

const AppLayout = () => {
  const [userName, setUserName] = useState();

  //Autentication
  useEffect(() => {
    //MAKE AN API CALL AND SEND USERNAME AND PASSWORD
    const data = {
      name: "Jahnabi Sarma",
    };
    setUserName(data.name);
  }, []);

  return (
    <Provider store={appStore}>
      {/* providing a new value by overriding default value */}
      <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
        {" "}
        <div className="app">
          <UserContext.Provider value={{ loggedInUser: "Elon Musk" }}>
            <Header />
          </UserContext.Provider>
          <Outlet />
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

//creating router configuration inside app router
//configuration means it tells what will happen inside a specific route
//RouterProvider will provide this routing configuration to our App.
// a page is a composition of components

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
