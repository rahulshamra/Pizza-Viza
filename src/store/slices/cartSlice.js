"use client";
import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  items: [],
};

function findItemIndex(items, id, size) {
  return items.findIndex((item) => item._id === id && item.size === size);
}

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.items = action.payload;
    },
    // payload: { _id, name, image, size, qty, unitPrice }
    addToCart: (state, action) => {
      state.items.push(action.payload);
      toast.success("Added to cart");
    },
    // payload: { _id, size, qty } - replaces qty for an existing line
    updateQty: (state, action) => {
      const index = findItemIndex(
        state.items,
        action.payload._id,
        action.payload.size
      );
      if (index >= 0) {
        state.items[index].qty = action.payload.qty;
      }
    },
    increment: (state, action) => {
      const index = findItemIndex(
        state.items,
        action.payload._id,
        action.payload.size
      );
      if (index >= 0) {
        state.items[index].qty += 1;
      }
    },
    decrement: (state, action) => {
      const index = findItemIndex(
        state.items,
        action.payload._id,
        action.payload.size
      );
      if (index >= 0 && state.items[index].qty > 1) {
        state.items[index].qty -= 1;
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) =>
          item._id !== action.payload._id || item.size !== action.payload.size
      );
      toast.success("Removed from cart");
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  setCart,
  addToCart,
  updateQty,
  increment,
  decrement,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
