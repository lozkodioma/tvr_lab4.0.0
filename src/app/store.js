import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "../features/contacts/contactsSlice";
import { loggerMiddleware } from "./loggerMiddleware";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});
