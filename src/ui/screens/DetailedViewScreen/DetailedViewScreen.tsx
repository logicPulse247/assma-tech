import React, { useCallback, useState } from 'react';
import { useAppSelector } from '../../../state/hooks';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './DetailedViewScreen.scss';

const availableSizes = ['S', 'M', 'L', 'XL', '2XL'];

const clothingImages: Record<string, string> = {
  tops: '/images/ezgif-7-45ee7b661a 4 1.png',
  pants: '/images/Pants.png',
  bras: '/images/Bra.png',
};

const DetailedViewScreen: React.FC<ScreenProps> = ({ onClose }) => {
  const recommendation = useAppSelector((state) => state.product.recommendation);
  const product = useAppSelector((state) => state.product.product);
  const selectedClothingType = useAppSelector((state) => state.user.selectedClothingType);
  
  const [selectedSize, setSelectedSize] = useState(recommendation?.recommendedSize || 'L');

  const isTorsoGarment = selectedClothingType === 'tops' || selectedClothingType === 'bras' || !selectedClothingType;
  const isPants = selectedClothingType === 'pants';

  const productImage = selectedClothingType 
    ? clothingImages[selectedClothingType] 
    : clothingImages.tops;

  const handleSizeSelect = useCallback((size: string) => {
    setSelectedSize(size);
  }, []);

  const handleShopNow = useCallback(() => {
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  const fitAnalysis = recommendation?.fitAnalysis || [
    { area: 'chest', status: 'too_tight' as const, userMeasurement: '90-94cm', productRange: '90-94 cm' },
    { area: 'waist', status: 'fits_right' as const, userMeasurement: '90-94cm', productRange: '90-94 cm' },
    { area: 'hips', status: 'fits_right' as const, userMeasurement: '90-94cm', productRange: '90-94 cm' },
  ];

  const gaugePosition = 20;

  return (
    <div className="detailed-view-screen">
      <div className="detailed-view-screen__header">
        <span className="detailed-view-screen__header-label">Recommended size</span>
        <span className="detailed-view-screen__header-size">{recommendation?.recommendedSize || 'L'}</span>
        <button className="detailed-view-screen__size-chart-btn">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M5 5H11M5 8H11M5 11H8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="detailed-view-screen__size-selector-wrapper">
        <div className="detailed-view-screen__size-selector">
          {availableSizes.map((size) => (
            <button
              key={size}
              className={`detailed-view-screen__size-btn ${size === selectedSize ? 'detailed-view-screen__size-btn--active' : ''}`}
              onClick={() => handleSizeSelect(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="detailed-view-screen__body">
        <div className="detailed-view-screen__measurements detailed-view-screen__measurements--left">
          <div className="detailed-view-screen__measurement">
            <div className="detailed-view-screen__measurement-title">Your chest 90-94cm</div>
            <div className="detailed-view-screen__measurement-divider"></div>
            <div className="detailed-view-screen__measurement-info">
              <span className="detailed-view-screen__measurement-label">Product</span>
              <div className="detailed-view-screen__measurement-row">
                <span className="detailed-view-screen__measurement-size">{selectedSize}</span>
                <span className="detailed-view-screen__measurement-range">90 -94 cm</span>
              </div>
            </div>
          </div>
          
          <div className="detailed-view-screen__measurement">
            <div className="detailed-view-screen__measurement-title">Your hips 90-94cm</div>
            <div className="detailed-view-screen__measurement-divider"></div>
            <div className="detailed-view-screen__measurement-info">
              <span className="detailed-view-screen__measurement-label">Product</span>
              <div className="detailed-view-screen__measurement-row">
                <span className="detailed-view-screen__measurement-size">{selectedSize}</span>
                <span className="detailed-view-screen__measurement-range">90 -94 cm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="detailed-view-screen__avatar-container">
          <div className={`detailed-view-screen__avatar ${isPants ? 'detailed-view-screen__avatar--lower' : 'detailed-view-screen__avatar--torso'}`}>
            <div className="detailed-view-screen__gradient-top"></div>
            
            <img 
              src="/images/AdobeStock_317492893-removebg 6 (3).png" 
              alt="Avatar" 
              className="detailed-view-screen__avatar-image"
            />
            
            <img 
              src={productImage}
              alt={product?.name || 'Product'} 
              className={`detailed-view-screen__product-overlay ${isPants ? 'detailed-view-screen__product-overlay--lower' : 'detailed-view-screen__product-overlay--torso'}`}
            />

            {isTorsoGarment && (
              <div className="detailed-view-screen__gradient-bottom"></div>
            )}

            {fitAnalysis.map((analysis) => (
              <div 
                key={analysis.area}
                className={`detailed-view-screen__fit-badge detailed-view-screen__fit-badge--${analysis.area}`}
              >
                <img 
                  style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: -5, zIndex: 0}} 
                  src={analysis.status === 'too_tight' ? `/images/tight-ring.png` : analysis.status === 'fits_right' ? `/images/right-ring.png` : `/images/loose-ring.png`} 
                  alt={analysis.area} 
                />
                <span style={{position: 'relative', zIndex: 1}} className={`fit-badge fit-badge--${analysis.status === 'too_tight' ? 'tight' : analysis.status === 'fits_right' ? 'right' : 'loose'}`}>
                  {analysis.status === 'too_tight' ? 'too tight' : analysis.status === 'fits_right' ? 'fits right' : 'too loose'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="detailed-view-screen__measurements detailed-view-screen__measurements--right">
          <div className="detailed-view-screen__measurement">
            <div className="detailed-view-screen__measurement-title">Your waist 90-94cm</div>
            <div className="detailed-view-screen__measurement-divider"></div>
            <div className="detailed-view-screen__measurement-info">
              <span className="detailed-view-screen__measurement-label">Product</span>
              <div className="detailed-view-screen__measurement-row">
                <span className="detailed-view-screen__measurement-size">{selectedSize}</span>
                <span className="detailed-view-screen__measurement-range">90 -94 cm</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="detailed-view-screen__gauge">
        <div className="size-gauge">
          <svg className="size-gauge__svg" viewBox="0 0 280 50" preserveAspectRatio="xMidYMid meet">
            <path
              d="M 30 45 Q 140 5 250 45"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <g transform={`translate(${30 + (gaugePosition / 100) * 220}, ${45 - Math.sin((gaugePosition / 100) * Math.PI) * 35})`}>
              <line x1="0" y1="-20" x2="0" y2="5" stroke="#0F0F10" strokeWidth="3" strokeLinecap="round"/>
            </g>
          </svg>
          
          <div className="size-gauge__labels">
            <span className="size-gauge__label size-gauge__label--active">runs smaller</span>
            <span className="size-gauge__label">runs larger</span>
          </div>
        </div>
      </div>

      <div className="detailed-view-screen__footer">
        <button className="detailed-view-screen__shop-btn" onClick={handleShopNow}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M13.33 4L12 12H4L2.67 4H13.33Z" fill="currentColor"/>
            <path d="M5.33 6.67V2.67C5.33 2.31 5.47 1.97 5.72 1.72C5.97 1.47 6.31 1.33 6.67 1.33H9.33C9.69 1.33 10.03 1.47 10.28 1.72C10.53 1.97 10.67 2.31 10.67 2.67V6.67" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Shop now
        </button>
      </div>
    </div>
  );
};

export default DetailedViewScreen;
