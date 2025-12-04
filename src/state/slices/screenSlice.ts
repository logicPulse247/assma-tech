import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ScreenType } from '../../domain/models';

interface ScreenState {
  currentScreen: ScreenType;
  previousScreen: ScreenType | null;
  screenHistory: ScreenType[];
  isModalOpen: boolean;
  isLoading: boolean;
}

const initialState: ScreenState = {
  currentScreen: 'selector',
  previousScreen: null,
  screenHistory: ['selector'],
  isModalOpen: false,
  isLoading: false,
};

const screenSlice = createSlice({
  name: 'screen',
  initialState,
  reducers: {
    setCurrentScreen: (state, action: PayloadAction<ScreenType>) => {
      state.previousScreen = state.currentScreen;
      state.currentScreen = action.payload;
      state.screenHistory.push(action.payload);
    },
    goBack: (state) => {
      if (state.screenHistory.length > 1) {
        state.screenHistory.pop();
        state.currentScreen = state.screenHistory[state.screenHistory.length - 1];
        state.previousScreen = state.screenHistory.length > 1 
          ? state.screenHistory[state.screenHistory.length - 2] 
          : null;
      }
    },
    openModal: (state) => {
      state.isModalOpen = true;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.currentScreen = 'selector';
      state.previousScreen = null;
      state.screenHistory = ['selector'];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    resetScreenState: (state) => {
      state.currentScreen = 'selector';
      state.previousScreen = null;
      state.screenHistory = ['selector'];
      state.isLoading = false;
    },
  },
});

export const { 
  setCurrentScreen, 
  goBack, 
  openModal, 
  closeModal, 
  setLoading,
  resetScreenState 
} = screenSlice.actions;

export default screenSlice.reducer;

