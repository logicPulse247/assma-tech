export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error?: string;
}

export interface RecommendationRequest {
  productCode: string;
  brandCode: string;
  measurementUnit: string;
  genderType: 'Male' | 'Female' | 'Other';
  age: number;
  bodyWeight: number;
  bmi: number;
  bmiKey: number;
  chestLevel: number;
  waistLevel: number;
  hipLevel: number;
  height: number;
  clothSizingSystem: string;
  clothSize: string;
  clothStandardSize: string;
  pantWaist: number;
  pantLength: number;
  braCupSize: string;
  braUnderBustSizingSystem: string;
  braUnderBustSize: number;
  braUnderBustStandardSize: number;
  usualSizeSkipOption: boolean;
  editChest: number;
  editWaist: number;
  editHip: number;
  isEdited: boolean;
  skipAnimation: boolean;
  language: string;
  visitorId: string;
}

export interface RecommendationResponse {
  data: RecommendationData;
  garmentType: string;
  displayChest: boolean;
  displayWaist: boolean;
  displayHip: boolean;
  displayLength: boolean;
  noSize: boolean;
}

export interface RecommendationData {
  relativeFitScale: number;
  relativeFitScaleText: string;
  fitModelChest: number;
  fitModelWaist: number;
  fitModelHip: number;
  fitModelLength: number;
  fitModelSizes: string;
  fitModelProductGenderType: string;
  calculatedProductRanges: CalculatedProductRanges;
  bodyMeasurement: BodyMeasurement;
  calculatedBodyMeasurement: BodyMeasurement;
  deltaPercentage: DeltaPercentage;
  outOfRange: string | null;
  minMax: string;
  measuredSize: string;
  product: RecommendationProduct;
  displayChest: boolean;
  displayWaist: boolean;
  displayHip: boolean;
  displayLength: boolean;
}

export interface CalculatedProductRanges {
  chestRange: ProductRange[];
  waistRange: ProductRange[];
  lengthRange: ProductRange[];
  hipRange: ProductRange[];
}

export interface ProductRange {
  item1: number;
  item2: number;
  item3: string;
  item4: number;
  item5: string[];
}

export interface BodyMeasurement {
  waist: number;
  chest: number;
  hip: number;
  length: number;
  bmi: number;
  torsoLength: number;
  isBodyMeasured: boolean;
}

export interface DeltaPercentage {
  average: number;
  waist: number;
  chest: number;
  hip: number;
  length: number;
  bmi: number;
  torsoLength: number;
  isBodyMeasured: boolean;
}

export interface RecommendationProduct {
  id: string;
  brandCode: string;
  productCode: string;
  productName: string;
  garmentType: string;
  isActive: boolean;
  status: string;
  shopifyStatus: string;
  sourceProductId: string;
}

export interface FitAnalysisItem {
  area: string;
  status: 'too_tight' | 'fits_right' | 'too_loose';
  userMeasurement: string;
  productRange: string;
}

export interface ProductApiResponse {
  id: string;
  brandCode: string;
  productCode: string;
  productName: string;
  garmentType: string;
  isActive: boolean;
  status: string;
  shopifyStatus: string;
  sourceProductId: string;
  productGenderType: string;
  productMeasurements: ProductMeasurementApiResponse[];
  productImages: ProductImageApiResponse[];
  productAttributes: unknown[];
  hasAttributes: boolean;
  nudges: unknown[];
  hasNudges: boolean;
  showNudges: boolean;
  automatNudge: unknown | null;
  displayAutomatNudge: boolean;
  display: DisplayConfig;
  useDynamicFitModel: boolean;
  dynamicFitModel: DynamicFitModel;
}

export interface ProductMeasurementApiResponse {
  waist: number;
  length: number;
  hip: number;
  chest: number;
  productSize: string;
  chestRange: RangeConfig;
  waistRange: RangeConfig;
  hipRange: RangeConfig;
  lengthRange: RangeConfig;
}

export interface RangeConfig {
  min: number;
  max: number;
  display: boolean;
}

export interface ProductImageApiResponse {
  src: string;
}

export interface DisplayConfig {
  chest: boolean;
  waist: boolean;
  hip: boolean;
  length: boolean;
}

export interface DynamicFitModel {
  waist: number;
  chest: number;
  hip: number;
  height: number;
  productSize: string;
}

export interface SizeApiResponse {
  id: string;
  label: string;
  value: string;
  is_available: boolean;
}

export interface MeasurementApiResponse {
  type: string;
  min: number;
  max: number;
  unit: string;
}

export interface RecommendationApiRequest {
  brand_code: string;
  product_code: string;
  visitor_id: string;
  user_profile: UserProfileApiRequest;
}

export interface UserProfileApiRequest {
  gender: string;
  age: number;
  weight: number;
  height: number;
  unit: string;
  body_type: string;
  clothing_sizes: {
    tops?: { system: string; size: string };
    pants?: { waist: number; length: number };
    bras?: { cup_size: string; under_bust: number };
  };
  exact_measurements?: {
    chest: number;
    waist: number;
    hips: number;
    unit: string;
  };
}

