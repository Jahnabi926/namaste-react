import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    //in redux toolkit, we have to mutate the state. but behind the scenes it does like vanilla redux, doesn't mutate. it uses immer library. it finds the difference between the new and old state and gives a copy of a new immutable state
    //modifying / mutating my state
    addItem: (state, action) => {
      state.items.push(action.payload);

      //   but in older vanilla redux we didn't mutate state and returning was mandatory. we use to do--
      //   const newState = [...state];
      //   newState.items.push(action.payload)
      //   return newstate
    },

    removeItem: (state) => {
      state.items.pop();
    },
    clearCart: (state) => {
      ///redux toolkit says either mutate the existing state or return a new state
      state.items.length = 0; // or return { items: [] }
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
