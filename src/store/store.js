import { configureStore } from "@reduxjs/toolkit";
import passwordGeneratorReducer from "./passwordSlice";

export const store = configureStore({
  reducer: {
    passwordGenerator: passwordGeneratorReducer,
  },
});
