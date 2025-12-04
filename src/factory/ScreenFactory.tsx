import React, { ComponentType, lazy, Suspense } from 'react';
import { ScreenType } from '../domain/models';

export interface ScreenProps {
  onNext?: () => void;
  onBack?: () => void;
  onClose?: () => void;
}

interface ScreenConfig {
  component: ComponentType<ScreenProps>;
  title: string;
  showBackButton: boolean;
  showCloseButton: boolean;
}

type BrandScreenRegistry = Record<ScreenType, ScreenConfig>;

const SelectorScreen = lazy(() => import('../ui/screens/SelectorScreen'));
const InfoScreen = lazy(() => import('../ui/screens/InfoScreen'));
const AvatarScreen = lazy(() => import('../ui/screens/AvatarScreen'));
const ClothingSizesScreen = lazy(() => import('../ui/screens/ClothingSizesScreen'));
const PreloaderScreen = lazy(() => import('../ui/screens/PreloaderScreen'));
const RecommendationScreen = lazy(() => import('../ui/screens/RecommendationScreen'));
const DetailedViewScreen = lazy(() => import('../ui/screens/DetailedViewScreen'));
const MeasurementsScreen = lazy(() => import('../ui/screens/MeasurementsScreen'));

const ScreenLoader: React.FC = () => (
  <div className="screen-loader">
    <div className="screen-loader__spinner"></div>
  </div>
);

const defaultScreens: BrandScreenRegistry = {
  'selector': {
    component: SelectorScreen,
    title: 'Welcome to //SAIZ Recommender',
    showBackButton: false,
    showCloseButton: true,
  },
  'info': {
    component: InfoScreen,
    title: 'How //SAIZ works',
    showBackButton: true,
    showCloseButton: true,
  },
  'avatar': {
    component: AvatarScreen,
    title: 'Set up your avatar',
    showBackButton: true,
    showCloseButton: true,
  },
  'clothing-sizes': {
    component: ClothingSizesScreen,
    title: 'What size do you usually shop?',
    showBackButton: true,
    showCloseButton: true,
  },
  'preloader': {
    component: PreloaderScreen,
    title: '',
    showBackButton: true,
    showCloseButton: true,
  },
  'recommendation': {
    component: RecommendationScreen,
    title: '//SAIZ Recommendation',
    showBackButton: true,
    showCloseButton: true,
  },
  'detailed-view': {
    component: DetailedViewScreen,
    title: '',
    showBackButton: true,
    showCloseButton: true,
  },
  'measurements': {
    component: MeasurementsScreen,
    title: 'Enter your exact measurements',
    showBackButton: true,
    showCloseButton: true,
  },
};

const brandScreenRegistries: Record<string, Partial<BrandScreenRegistry>> = {
  'default': {},
  'ohapril': {},
};

  
export class ScreenFactory {
  private brandCode: string;
  private screenRegistry: BrandScreenRegistry;

  constructor(brandCode: string) {
    this.brandCode = brandCode;
    this.screenRegistry = this.initializeRegistry();
  }

    private initializeRegistry(): BrandScreenRegistry {
    const brandOverrides = brandScreenRegistries[this.brandCode] || {};
    return {
      ...defaultScreens,
      ...brandOverrides,
    };
  }

  public getScreenConfig(screenType: ScreenType): ScreenConfig {
    const config = this.screenRegistry[screenType];
    if (!config) {
      console.warn(`Screen type "${screenType}" not found, falling back to selector`);
      return this.screenRegistry['selector'];
    }
    return config;
  }

  public getScreen(screenType: ScreenType, props: ScreenProps): React.ReactElement {
    const config = this.getScreenConfig(screenType);
    const Component = config.component;

    return (
      <Suspense fallback={<ScreenLoader />}>
        <Component {...props} />
      </Suspense>
    );
  }

  public getScreenTitle(screenType: ScreenType): string {
    return this.getScreenConfig(screenType).title;
  }

  public shouldShowBackButton(screenType: ScreenType): boolean {
    return this.getScreenConfig(screenType).showBackButton;
  }

  public shouldShowCloseButton(screenType: ScreenType): boolean {
    return this.getScreenConfig(screenType).showCloseButton;
  }

  public getBrandCode(): string {
    return this.brandCode;
  }

  public static create(brandCode: string): ScreenFactory {
    return new ScreenFactory(brandCode || 'default');
  }
}

export const useScreenFactory = (brandCode: string): ScreenFactory => {
  return React.useMemo(() => ScreenFactory.create(brandCode), [brandCode]);
};

