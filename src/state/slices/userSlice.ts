import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  UserProfile, 
  Gender, 
  MeasurementUnit, 
  AvatarConfig, 
  ClothingSizes,
  ExactMeasurements,
  TopSize,
  PantSize,
  BraSize
} from '../../domain/models';

interface UserState {
  profile: UserProfile;
  isProfileComplete: boolean;
  selectedClothingType: 'tops' | 'pants' | 'bras' | null;
}

const defaultAvatar: AvatarConfig = {
  bodyType: 'average',
  chest: 50,
  waist: 50,
  hips: 50,
  legs: 50,
};

const initialState: UserState = {
  profile: {
    gender: 'male',
    age: 27,
    weight: 80,
    height: 180,
    unit: 'cm',
    avatar: defaultAvatar,
    clothingSizes: {},
  },
  isProfileComplete: false,
  selectedClothingType: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setGender: (state, action: PayloadAction<Gender>) => {
      state.profile.gender = action.payload;
    },
    setAge: (state, action: PayloadAction<number>) => {
      state.profile.age = action.payload;
    },
    setWeight: (state, action: PayloadAction<number>) => {
      state.profile.weight = action.payload;
    },
    setHeight: (state, action: PayloadAction<number>) => {
      state.profile.height = action.payload;
    },
    setUnit: (state, action: PayloadAction<MeasurementUnit>) => {
      state.profile.unit = action.payload;
    },
    setAvatar: (state, action: PayloadAction<Partial<AvatarConfig>>) => {
      state.profile.avatar = { ...state.profile.avatar, ...action.payload };
    },
    setTopSize: (state, action: PayloadAction<TopSize | undefined>) => {
      state.profile.clothingSizes.tops = action.payload;
      state.selectedClothingType = 'tops';
    },
    setPantSize: (state, action: PayloadAction<PantSize | undefined>) => {
      state.profile.clothingSizes.pants = action.payload;
      state.selectedClothingType = 'pants';
    },
    setBraSize: (state, action: PayloadAction<BraSize | undefined>) => {
      state.profile.clothingSizes.bras = action.payload;
      state.selectedClothingType = 'bras';
    },
    setSelectedClothingType: (state, action: PayloadAction<'tops' | 'pants' | 'bras' | null>) => {
      state.selectedClothingType = action.payload;
    },
    setClothingSizes: (state, action: PayloadAction<ClothingSizes>) => {
      state.profile.clothingSizes = action.payload;
    },
    setExactMeasurements: (state, action: PayloadAction<ExactMeasurements | undefined>) => {
      state.profile.exactMeasurements = action.payload;
    },
    setProfileComplete: (state, action: PayloadAction<boolean>) => {
      state.isProfileComplete = action.payload;
    },
    resetProfile: (state) => {
      state.profile = initialState.profile;
      state.isProfileComplete = false;
    },
  },
});

export const {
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
  setSelectedClothingType,
  setExactMeasurements,
  setProfileComplete,
  resetProfile,
} = userSlice.actions;

export default userSlice.reducer;

