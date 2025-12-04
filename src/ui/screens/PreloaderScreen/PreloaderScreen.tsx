import React, { useEffect, useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { setCurrentScreen } from '../../../state/slices/screenSlice';
import { setRecommendation } from '../../../state/slices/productSlice';
import { ScreenProps } from '../../../factory/ScreenFactory';
import { apiService } from '../../../data/services/api.service';
import { RecommendationRequest } from '../../../domain/interfaces';
import './PreloaderScreen.scss';

const clothingImages: Record<string, string> = {
  tops: '/images/ezgif-7-45ee7b661a 4 1.png',
  pants: '/images/Pants.png',
  bras: '/images/Bra.png',
};

const clothingNames: Record<string, string> = {
  tops: 'Printed T-shirt',
  pants: 'Pants',
  bras: 'Bra',
};

const PreloaderScreen: React.FC<ScreenProps> = ({ onNext }) => {
  const dispatch = useAppDispatch();
  const product = useAppSelector((state) => state.product.product);
  const widgetConfig = useAppSelector((state) => state.product.widgetConfig);
  const userProfile = useAppSelector((state) => state.user.profile);
  const selectedClothingType = useAppSelector((state) => state.user.selectedClothingType);
  const [progress, setProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [apiCalled, setApiCalled] = useState(false);

  const getSelectedSize = (): string => {
    if (selectedClothingType === 'tops' && userProfile.clothingSizes.tops) {
      return userProfile.clothingSizes.tops.size || 'M';
    } else if (selectedClothingType === 'pants' && userProfile.clothingSizes.pants) {
      return `W${userProfile.clothingSizes.pants.waist}/L${userProfile.clothingSizes.pants.length}`;
    } else if (selectedClothingType === 'bras' && userProfile.clothingSizes.bras) {
      return `${userProfile.clothingSizes.bras.underBust}${userProfile.clothingSizes.bras.cupSize}`;
    }
    return 'M';
  };

  const buildRecommendationRequest = (): RecommendationRequest => {
    const genderMap: Record<string, 'Male' | 'Female' | 'Other'> = {
      male: 'Male',
      female: 'Female',
      other: 'Other',
    };

    const bmi = userProfile.weight / Math.pow(userProfile.height / 100, 2);

    return {
      productCode: widgetConfig?.productCode || '',
      brandCode: widgetConfig?.brandCode || '',
      measurementUnit: userProfile.unit,
      genderType: genderMap[userProfile.gender] || 'Male',
      age: userProfile.age,
      bodyWeight: userProfile.weight,
      bmi: Math.round(bmi * 10) / 10,
      bmiKey: 0,
      chestLevel: userProfile.avatar.chest,
      waistLevel: userProfile.avatar.waist,
      hipLevel: userProfile.avatar.hips,
      height: userProfile.height,
      clothSizingSystem: userProfile.clothingSizes.tops?.system || 'EU',
      clothSize: userProfile.clothingSizes.tops?.size || '',
      clothStandardSize: userProfile.clothingSizes.tops?.size || '',
      pantWaist: userProfile.clothingSizes.pants?.waist || 0,
      pantLength: userProfile.clothingSizes.pants?.length || 0,
      braCupSize: userProfile.clothingSizes.bras?.cupSize || '',
      braUnderBustSizingSystem: 'EU',
      braUnderBustSize: userProfile.clothingSizes.bras?.underBust || 0,
      braUnderBustStandardSize: userProfile.clothingSizes.bras?.underBust || 0,
      usualSizeSkipOption: !userProfile.clothingSizes.tops && !userProfile.clothingSizes.pants && !userProfile.clothingSizes.bras,
      editChest: userProfile.exactMeasurements?.chest || 0,
      editWaist: userProfile.exactMeasurements?.waist || 0,
      editHip: userProfile.exactMeasurements?.hips || 0,
      isEdited: !!userProfile.exactMeasurements,
      skipAnimation: false,
      language: widgetConfig?.language || 'en',
      visitorId: widgetConfig?.visitorId || '',
    };
  };

  const useFallbackData = useCallback(() => {
    const selectedSize = getSelectedSize();
    dispatch(setRecommendation({
      recommendedSize: selectedSize,
      confidence: 85,
      fitAnalysis: [
        { area: 'chest', status: 'too_tight' as const, userMeasurement: '90-94cm', productRange: '90-94 cm' },
        { area: 'waist', status: 'fits_right' as const, userMeasurement: '90-94cm', productRange: '90-94 cm' },
        { area: 'hips', status: 'fits_right' as const, userMeasurement: '90-94cm', productRange: '90-94 cm' },
      ],
      alternativeSize: selectedSize === 'M' ? 'L' : 'XL',
      message: `We believe your expected size ${selectedSize} will fit well. Based on your measurements, this is the best size for you.`,
    }));
  }, [dispatch, userProfile.clothingSizes, selectedClothingType]);

  const navigateToRecommendation = useCallback(() => {
    setIsAnalyzing(false);
    setTimeout(() => {
      if (onNext) {
        onNext();
      } else {
        dispatch(setCurrentScreen('recommendation'));
      }
    }, 500);
  }, [dispatch, onNext]);

  const fetchRecommendation = useCallback(async () => {
    if (apiCalled) return;
    setApiCalled(true);

    try {
      const request = buildRecommendationRequest();
      console.log('[PreloaderScreen] Calling API with request:', request);
      
      const response = await apiService.getRecommendation(request);
      console.log('[PreloaderScreen] API response:', response);

      if (response.success && response.data && response.data.data) {
        const apiData = response.data.data;
        const bodyMeasurement = apiData.calculatedBodyMeasurement || apiData.bodyMeasurement;
        
        const buildFitAnalysis = () => {
          const analysis: Array<{area: string; status: 'too_tight' | 'fits_right' | 'too_loose'; userMeasurement: string; productRange: string}> = [];
          
          const determineFitStatus = (userMeasurement: number, ranges: any[] | undefined, measuredSize: string): { status: 'too_tight' | 'fits_right' | 'too_loose'; range: any | null } => {
            if (!ranges || ranges.length === 0) {
              return { status: 'fits_right', range: null };
            }
            
            let range = ranges.find(r => r.item3 === measuredSize);
            if (!range) {
              range = ranges.find(r => r.item5?.includes(measuredSize));
            }
            if (!range) {
              range = ranges[0];
            }
            
            const rangeMid = (range.item1 + range.item2) / 2;
            const rangeSize = range.item2 - range.item1;
            const tolerance = rangeSize * 0.1;
            
            if (userMeasurement > range.item2 + tolerance) {
              return { status: 'too_tight', range };
            } else if (userMeasurement < range.item1 - tolerance) {
              return { status: 'too_loose', range };
            }
            return { status: 'fits_right', range };
          };
          
          const userChest = Math.round(bodyMeasurement.chest);
          const chestResult = determineFitStatus(userChest, apiData.calculatedProductRanges?.chestRange, apiData.measuredSize);
          analysis.push({
            area: 'chest',
            status: chestResult.status,
            userMeasurement: `${userChest}cm`,
            productRange: chestResult.range ? `${Math.round(chestResult.range.item1)}-${Math.round(chestResult.range.item2)} cm` : 'N/A'
          });
          
          const userWaist = Math.round(bodyMeasurement.waist);
          const waistResult = determineFitStatus(userWaist, apiData.calculatedProductRanges?.waistRange, apiData.measuredSize);
          analysis.push({
            area: 'waist',
            status: waistResult.status,
            userMeasurement: `${userWaist}cm`,
            productRange: waistResult.range ? `${Math.round(waistResult.range.item1)}-${Math.round(waistResult.range.item2)} cm` : 'N/A'
          });
          
          const userHip = Math.round(bodyMeasurement.hip);
          const hipResult = determineFitStatus(userHip, apiData.calculatedProductRanges?.hipRange, apiData.measuredSize);
          analysis.push({
            area: 'hips',
            status: hipResult.status,
            userMeasurement: `${userHip}cm`,
            productRange: hipResult.range ? `${Math.round(hipResult.range.item1)}-${Math.round(hipResult.range.item2)} cm` : 'N/A'
          });
          
          return analysis;
        };

        const fitModelSizes = apiData.fitModelSizes?.split(',') || [];
        const alternativeSize = fitModelSizes.find(s => s !== apiData.measuredSize) || undefined;

        dispatch(setRecommendation({
          recommendedSize: apiData.measuredSize,
          confidence: Math.round(100 - Math.abs(apiData.deltaPercentage?.average || 0)),
          fitAnalysis: buildFitAnalysis(),
          alternativeSize,
          message: apiData.relativeFitScaleText || `We recommend size ${apiData.measuredSize} for the best fit.`,
        }));
      } else {
        console.log('[PreloaderScreen] API failed, using fallback data');
        useFallbackData();
      }
    } catch (error) {
      console.error('[PreloaderScreen] API error:', error);
      useFallbackData();
    }

    navigateToRecommendation();
  }, [apiCalled, dispatch, userProfile, widgetConfig, selectedClothingType, useFallbackData, navigateToRecommendation]);

  const productName = selectedClothingType 
    ? clothingNames[selectedClothingType] 
    : (product?.name || 'Printed T-shirt');
  
  const productImage = selectedClothingType 
    ? clothingImages[selectedClothingType] 
    : clothingImages.tops;
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100 && isAnalyzing && !apiCalled) {
      fetchRecommendation();
    }
  }, [progress, isAnalyzing, apiCalled, fetchRecommendation]);

  const handleSkip = useCallback(() => {
    useFallbackData();
    dispatch(setCurrentScreen('recommendation'));
  }, [dispatch, useFallbackData]);

  return (
    <div className="preloader-screen">
      <div className="preloader-screen__gauge">
        <div className="size-gauge">
          <svg className="size-gauge__svg" viewBox="0 0 222 55" preserveAspectRatio="xMidYMid meet">
            <path
              d="M 10 45 Q 111 5 212 45"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <g transform="translate(45, 28)">
              <line 
                x1="0" 
                y1="-18" 
                x2="0" 
                y2="0" 
                stroke="#000000" 
                strokeWidth="3.79"
                strokeLinecap="round"
              />
              <circle cx="0" cy="2" r="3" fill="#000000" />
            </g>
          </svg>
          
          <div className="size-gauge__labels">
            <span className="size-gauge__label size-gauge__label--active">runs smaller</span>
            <span className="size-gauge__label">runs larger</span>
          </div>
        </div>
      </div>

      <div className="preloader-screen__info">
        <p className="preloader-screen__info-text">
          <strong>{productName}</strong> runs smaller than average.
        </p>
      </div>

      <div className="preloader-screen__product">
        <img 
          src={productImage}
          alt={productName} 
          className="preloader-screen__product-image"
        />
        <div className="preloader-screen__product-fade"></div>
      </div>

      <div className="preloader-screen__status">
        {isAnalyzing ? (
          <>
            <p className="preloader-screen__status-title">Analyzing the product...</p>
            <p className="preloader-screen__status-subtitle">Comparing to 1000s of products...</p>
          </>
        ) : (
          <p className="preloader-screen__status-title">Analysis complete!</p>
        )}
      </div>

      <div className="preloader-screen__footer">
        {isAnalyzing && (
          <button className="preloader-screen__skip-btn" onClick={handleSkip}>
            Skip
          </button>
        )}
      </div>
    </div>
  );
};

export default PreloaderScreen;
