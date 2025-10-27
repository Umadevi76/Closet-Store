// src/redux/store.jsx
import { configureStore } from "@reduxjs/toolkit";
import contentReducer from "./contentSlice";

// Create Redux store
export const store = configureStore({
  reducer: {
    content: contentReducer, // add more slices here if needed
  },
});

// Optional: Enable Redux DevTools
if (import.meta.env.DEV) {
  console.log("Redux store initialized:", store.getState());
}
