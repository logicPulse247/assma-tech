import { MeasurementUnit } from './product.model';

export interface WidgetConfig {
  brandCode: string;
  productCode: string;
  visitorId: string;
  language: string;
}

export interface UserProfile {
  gender: Gender;
  age: number;
  weight: number;
  height: number;
  unit: MeasurementUnit;
  avatar: AvatarConfig;
  clothingSizes: ClothingSizes;
  exactMeasurements?: ExactMeasurements;
}

export type Gender = 'male' | 'female' | 'other';

export interface AvatarConfig {
  bodyType: BodyType;
  chest: number;
  waist: number;
  hips: number;
  legs: number;
}

export type BodyType = 'slim' | 'average' | 'athletic' | 'curvy' | 'plus';

export interface ClothingSizes {
  tops?: TopSize;
  pants?: PantSize;
  bras?: BraSize;
}

export interface TopSize {
  system: 'EU' | 'US' | 'UK';
  size: string;
}

export interface PantSize {
  waist: number;
  length: number;
}

export interface BraSize {
  cupSize: string;
  underBust: number;
}

export interface ExactMeasurements {
  chest: number;
  waist: number;
  hips: number;
  unit: MeasurementUnit;
}

export type ScreenType = 
  | 'selector'
  | 'info'
  | 'avatar'
  | 'clothing-sizes'
  | 'preloader'
  | 'recommendation'
  | 'detailed-view'
  | 'measurements';

