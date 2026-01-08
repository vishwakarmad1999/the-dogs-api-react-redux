import { configureStore } from "@reduxjs/toolkit";

import { dogsApiSlice } from "../features/dogs/dogsApiSlice";

export const store = configureStore({
  reducer: {
    [dogsApiSlice.reducerPath]: dogsApiSlice.reducer,
  },
  middleware(getDefaultMiddleware) {
    return getDefaultMiddleware().concat(dogsApiSlice.middleware);
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
