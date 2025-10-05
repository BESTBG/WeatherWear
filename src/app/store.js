import { configureStore } from "@reduxjs/toolkit";
import { api } from "../features/api/api";
import weatherReducer from "../features/weather/weatherContextSlice";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
  devTools: process.env.NODE_ENV !== "production",
});