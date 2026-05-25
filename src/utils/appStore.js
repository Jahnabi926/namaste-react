import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

//each slice will have its own reducer
const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default appStore;
