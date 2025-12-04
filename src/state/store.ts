import { configureStore } from '@reduxjs/toolkit';
import { productReducer, screenReducer, themeReducer, userReducer } from './slices';

export const store = configureStore({
  reducer: {
    product: productReducer,
    screen: screenReducer,
    theme: themeReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['product/fetchProduct/fulfilled'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

