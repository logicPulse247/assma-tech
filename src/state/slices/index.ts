export { default as productReducer, fetchProduct, setProduct, setRecommendation, clearProduct, clearError } from './productSlice';
export { default as screenReducer, setCurrentScreen, goBack, openModal, closeModal, setLoading, resetScreenState } from './screenSlice';
export { default as themeReducer, setThemeMode, toggleTheme, setBrandCode, setCustomColors, resetTheme } from './themeSlice';
export type { ThemeMode } from './themeSlice';
export { 
  default as userReducer, 
  setGender, 
  setAge, 
  setWeight, 
  setHeight, 
  setUnit, 
  setAvatar,
  setTopSize,
  setPantSize,
  setBraSize,
  setClothingSizes,
  setExactMeasurements,
  setProfileComplete,
  resetProfile 
} from './userSlice';

