import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartItem(state, action) {
      //payload is the new item to be added to the cart
      state.cart.push(action.payload);
    },
    deleteCartItem(state, action) {
      // payload is the pizzaId of the item to be deleted from the cart
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },
    incrementCartItem(state, action) {
      // payload is the pizzaId of the item to be incremented in the cart
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    decrementCartItem(state, action) {
      // payload is the pizzaId of the item to be decremented in the cart
      const item = state.cart.find((item) => item.pizzaId === action.payload);

      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;

      if (item.quantity === 0) cartSlice.caseReducers.deleteCartItem(state, action);
    },
    clearCartItem(state) {
      state.cart = [];
    },
  },
});

export const {
  addCartItem,
  deleteCartItem,
  incrementCartItem,
  decrementCartItem,
  clearCartItem,
} = cartSlice.actions;
export default cartSlice.reducer;

export const getCart = (state) => state.cart.cart;

export const getTotalCartItems = (state) =>
  state.cart.cart.reduce((total, item) => total + item.quantity, 0);

export const getTotalCartPrice = (state) =>
  state.cart.cart.reduce((total, item) => total + item.totalPrice, 0);

export const getCurrentQuantityById = (id) => (state) => {
  return state.cart.cart.find((item) => item.pizzaId === id)?.quantity || 0;
};
