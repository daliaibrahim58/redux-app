// store.js
import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./features/api/apiSlice"; // ✅ base slice only

export const Store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer, // ✅ Only once!
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
