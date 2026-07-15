import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import claimsReducer from "./slices/claimsSlice";
import themeReducer from "./slices/themeSlice";
import insuranceReducer from "./slices/insuranceSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    claims: claimsReducer,
    theme: themeReducer,
    insurance: insuranceReducer
  }
});
