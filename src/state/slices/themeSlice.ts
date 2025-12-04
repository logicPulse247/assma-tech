import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
  brandCode: string;
  customColors: Record<string, string>;
}

const initialState: ThemeState = {
  mode: 'light',
  brandCode: 'default',
  customColors: {},
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    setBrandCode: (state, action: PayloadAction<string>) => {
      state.brandCode = action.payload;
    },
    setCustomColors: (state, action: PayloadAction<Record<string, string>>) => {
      state.customColors = action.payload;
    },
    resetTheme: (state) => {
      state.mode = 'light';
      state.customColors = {};
    },
  },
});

export const { 
  setThemeMode, 
  toggleTheme, 
  setBrandCode, 
  setCustomColors, 
  resetTheme 
} = themeSlice.actions;

export default themeSlice.reducer;

