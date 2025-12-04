import React, { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { setCurrentScreen, goBack } from '../../../state/slices/screenSlice';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './RecommendationScreen.scss';

const clothingImages: Record<string, string> = {
  tops: '/images/ezgif-7-45ee7b661a 4 1.png',
  pants: '/images/Pants.png',
  bras: '/images/Bra.png',
};

const RecommendationScreen: React.FC<ScreenProps> = ({ onBack, onClose }) => {
  const dispatch = useAppDispatch();
  const recommendation = useAppSelector((state) => state.product.recommendation);
  const product = useAppSelector((state) => state.product.product);
  const selectedClothingType = useAppSelector((state) => state.user.selectedClothingType);

  const isTorsoGarment = selectedClothingType === 'tops' || selectedClothingType === 'bras' || !selectedClothingType;
  const isPants = selectedClothingType === 'pants';

  const productImage = selectedClothingType 
    ? clothingImages[selectedClothingType] 
    : clothingImages.tops;

  const handleLearnMore = useCallback(() => {
    dispatch(setCurrentScreen('detailed-view'));
  }, [dispatch]);

  const handleChangeAvatar = useCallback(() => {
    dispatch(setCurrentScreen('avatar'));
  }, [dispatch]);

  const handleEnterMeasurements = useCallback(() => {
    dispatch(setCurrentScreen('measurements'));
  }, [dispatch]);

  const handleShopNow = useCallback(() => {
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  const recommendedSize = recommendation?.recommendedSize || 'L';
  const fitAnalysis = recommendation?.fitAnalysis || [];
  const message = recommendation?.message || 'We believe your expected size M will be too small. We recommend going a size up.';

  const isLongSize = recommendedSize.length > 3;

  return (
    <div className="recommendation-screen">
      <div className="recommendation-screen__header">
        <h2 className="recommendation-screen__title">//SAIZ Recommendation</h2>
        <div className="recommendation-screen__size-badge">
          <span className={`recommendation-screen__size ${isLongSize ? 'recommendation-screen__size--long' : ''}`}>{recommendedSize}</span>
        </div>
      </div>

      <p className="recommendation-screen__message">{message}</p>

      <div className="recommendation-screen__avatar-section">
        <div className="recommendation-screen__side-actions">
          <button 
            className="recommendation-screen__action-btn"
            onClick={handleChangeAvatar}
            aria-label="Change avatar"
          >
            <div className='Change_avtardiv'>
              <img src="/images/body-icon.png" alt="Change avatar" />
            </div>
            <span>Change avatar</span>
          </button>
          
          <button 
            className="recommendation-screen__action-btn"
            onClick={handleEnterMeasurements}
            aria-label="Enter measurements"
          >
            <div className='Change_avtardiv'>
              <img src="/images/ruler.png" alt="Enter measurements" />
            </div>
            <span>Enter your measurements</span>
          </button>
        </div>

        <div className="recommendation-screen__avatar-container">
          <div className={`recommendation-screen__avatar ${isPants ? 'recommendation-screen__avatar--lower' : 'recommendation-screen__avatar--torso'}`}>
            <div className="recommendation-screen__gradient-top"></div>
            
            <img 
              src="/images/AdobeStock_317492893-removebg 6 (3).png" 
              alt="Avatar" 
              className="recommendation-screen__avatar-image"
            />
            
            <img 
              src={productImage}
              alt={product?.name || 'Product'} 
              className={`recommendation-screen__product-overlay ${isPants ? 'recommendation-screen__product-overlay--lower' : 'recommendation-screen__product-overlay--torso'}`}
            />

            {isTorsoGarment && (
              <div className="recommendation-screen__gradient-bottom"></div>
            )}

            {fitAnalysis.map((analysis) => (
              <div 
                key={analysis.area}
                className={`recommendation-screen__fit-indicator recommendation-screen__fit-indicator--${analysis.area}`}
              >
                <img style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', top:-5, zIndex: 0}} src={analysis.status === 'too_tight' ? `/images/tight-ring.png` : analysis.status === 'fits_right' ? `/images/right-ring.png` : `/images/loose-ring.png`} alt={analysis.area} />
                <span style={{position: 'relative', zIndex: 1}} className={`fit-badge fit-badge--${analysis.status === 'too_tight' ? 'tight' : analysis.status === 'fits_right' ? 'right' : 'loose'}`}>
                  {analysis.status === 'too_tight' ? 'too tight' : analysis.status === 'fits_right' ? 'fits right' : 'too loose'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="recommendation-screen__learn-more">
        <button className="recommendation-screen__learn-btn" onClick={handleLearnMore}>
          Learn more about sizes
        </button>
      </div>

      <div className="recommendation-screen__footer">
        <button className="recommendation-screen__shop-btn" onClick={handleShopNow}>
          <img src="/images/shopping-bag.png" alt="Shop now" />
          Shop now
        </button>
      </div>
    </div>
  );
};

export default RecommendationScreen;
