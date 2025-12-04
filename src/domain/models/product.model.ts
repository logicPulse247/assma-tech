export interface ProductModel {
  id: string;
  brandCode: string;
  productCode: string;
  name: string;
  isActive: boolean;
  category: ProductCategory;
  sizes: Size[];
  measurements: Measurement[];
  imageUrl?: string;
  description?: string;
  garmentType?: string;
  productGenderType?: string;
  status?: string;
  display?: {
    chest: boolean;
    waist: boolean;
    hip: boolean;
    length: boolean;
  };
  productMeasurements?: ProductSizeMeasurement[];
}

export interface ProductSizeMeasurement {
  waist: number;
  length: number;
  hip: number;
  chest: number;
  productSize: string;
  chestRange: { min: number; max: number; display: boolean };
  waistRange: { min: number; max: number; display: boolean };
  hipRange: { min: number; max: number; display: boolean };
  lengthRange: { min: number; max: number; display: boolean };
}

export interface Size {
  id: string;
  label: string;
  value: string;
  isAvailable: boolean;
}

export interface Measurement {
  type: MeasurementType;
  min: number;
  max: number;
  unit: MeasurementUnit;
}

export type ProductCategory = 'tops' | 'pants' | 'bras' | 'general';

export type MeasurementType = 
  | 'chest' 
  | 'waist' 
  | 'hips' 
  | 'length' 
  | 'cupSize' 
  | 'underBust';

export type MeasurementUnit = 'cm' | 'in';

export interface ProductRecommendation {
  recommendedSize: string;
  confidence: number;
  fitAnalysis: FitAnalysis[];
  alternativeSize?: string;
  message: string;
}

export interface FitAnalysis {
  area: string;
  status: 'too_tight' | 'fits_right' | 'too_loose';
  userMeasurement: string;
  productRange: string;
}

