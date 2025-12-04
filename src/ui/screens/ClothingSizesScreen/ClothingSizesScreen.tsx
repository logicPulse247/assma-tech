import React, { useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { setTopSize, setPantSize, setBraSize } from '../../../state/slices/userSlice';
import { setCurrentScreen } from '../../../state/slices/screenSlice';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './ClothingSizesScreen.scss';

type AccordionSection = 'tops' | 'pants' | 'bras' | null;

const topSizes = ['XS', 'S', 'L', 'XL', '2XL'];
const waistSizes = [27, 28, 29, 30, 31];
const lengthSizes = [28, 30, 32, 34, 36];
const cupSizes = ['A', 'B', 'C', 'D', 'E'];
const underBustSizes = [75, 80, 85, 90, 95];

const ClothingSizesScreen: React.FC<ScreenProps> = ({ onNext }) => {
  const dispatch = useAppDispatch();
  const gender = useAppSelector((state) => state.user.profile.gender);
  const clothingSizes = useAppSelector((state) => state.user.profile.clothingSizes);
  
  const [expandedSection, setExpandedSection] = useState<AccordionSection>(null);
  const [sizeSystem, setSizeSystem] = useState<'EU' | 'US'>('EU');

  const toggleSection = useCallback((section: AccordionSection) => {
    setExpandedSection((prev) => (prev === section ? null : section));
  }, []);

  const handleTopSizeSelect = useCallback((size: string) => {
    dispatch(setTopSize({ system: sizeSystem, size }));
  }, [dispatch, sizeSystem]);

  const handleWaistSelect = useCallback((waist: number) => {
    dispatch(setPantSize({
      waist,
      length: clothingSizes.pants?.length || 32,
    }));
  }, [dispatch, clothingSizes.pants?.length]);

  const handleLengthSelect = useCallback((length: number) => {
    dispatch(setPantSize({
      waist: clothingSizes.pants?.waist || 29,
      length,
    }));
  }, [dispatch, clothingSizes.pants?.waist]);

  const handleCupSizeSelect = useCallback((cupSize: string) => {
    dispatch(setBraSize({
      cupSize,
      underBust: clothingSizes.bras?.underBust || 85,
    }));
  }, [dispatch, clothingSizes.bras?.underBust]);

  const handleUnderBustSelect = useCallback((underBust: number) => {
    dispatch(setBraSize({
      cupSize: clothingSizes.bras?.cupSize || 'C',
      underBust,
    }));
  }, [dispatch, clothingSizes.bras?.cupSize]);

  const handleSkip = useCallback(() => {
    dispatch(setCurrentScreen('preloader'));
  }, [dispatch]);

  const handleNext = useCallback(() => {
    if (onNext) {
      onNext();
    } else {
      dispatch(setCurrentScreen('preloader'));
    }
  }, [dispatch, onNext]);

  const hasSizeSelected = clothingSizes.tops || clothingSizes.pants || clothingSizes.bras;

  const getSizeValueClass = (currentValue: string | number, selectedValue: string | number | undefined, values: (string | number)[]) => {
    const isActive = currentValue === selectedValue;
    if (isActive) return 'size-value size-value--active';
    
    if (selectedValue !== undefined) {
      const selectedIndex = values.indexOf(selectedValue);
      const currentIndex = values.indexOf(currentValue);
      if (Math.abs(selectedIndex - currentIndex) === 1) {
        return 'size-value size-value--adjacent';
      }
    }
    return 'size-value';
  };

  return (
    <div className="clothing-sizes-screen">
      <div className="clothing-sizes-screen__header">
        <h2 className="clothing-sizes-screen__title">What size do you usually shop?</h2>
        <p className="clothing-sizes-screen__subtitle">(Optional)</p>
      </div>

      <div className="clothing-sizes-screen__accordion">
        <div className={`accordion-item ${expandedSection === 'tops' ? 'accordion-item--expanded' : ''}`}>
          <button
            className="accordion-item__header"
            onClick={() => toggleSection('tops')}
            aria-expanded={expandedSection === 'tops'}
          >
            <div className="accordion-item__header-left">
              <img 
                src="/images/ezgif-7-45ee7b661a 4 1.png" 
                alt="Clothes" 
                className="accordion-item__icon"
              />
              <span className="accordion-item__title">Clothes</span>
            </div>
            <ChevronIcon isOpen={expandedSection === 'tops'} />
          </button>
          
          {expandedSection === 'tops' && (
            <div className="accordion-item__content">
              <div className="size-system-toggle">
                <div className="size-system-toggle__container">
                  <button
                    className={`size-system-toggle__btn ${sizeSystem === 'EU' ? 'size-system-toggle__btn--active' : ''}`}
                    onClick={() => setSizeSystem('EU')}
                  >
                    EU (XS-XL)
                  </button>
                  <button
                    className={`size-system-toggle__btn ${sizeSystem === 'US' ? 'size-system-toggle__btn--active' : ''}`}
                    onClick={() => setSizeSystem('US')}
                  >
                    EU (34-42)
                  </button>
                </div>
              </div>

              <div className="size-row">
                <span className="size-row__label">Size</span>
                <div className="size-row__values">
                  {topSizes.map((size) => (
                    <button
                      key={size}
                      className={getSizeValueClass(size, clothingSizes.tops?.size, topSizes)}
                      onClick={() => handleTopSizeSelect(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={`accordion-item ${expandedSection === 'pants' ? 'accordion-item--expanded' : ''}`}>
          <button
            className="accordion-item__header"
            onClick={() => toggleSection('pants')}
            aria-expanded={expandedSection === 'pants'}
          >
            <div className="accordion-item__header-left">
              <img 
                src="/images/Pants.png" 
                alt="Pants" 
                className="accordion-item__icon"
              />
              <span className="accordion-item__title">Pants</span>
            </div>
            <ChevronIcon isOpen={expandedSection === 'pants'} />
          </button>
          
          {expandedSection === 'pants' && (
            <div className="accordion-item__content">
              <div className="size-row">
                <span className="size-row__label">Waist</span>
                <div className="size-row__values">
                  {waistSizes.map((size) => (
                    <button
                      key={size}
                      className={getSizeValueClass(size, clothingSizes.pants?.waist, waistSizes)}
                      onClick={() => handleWaistSelect(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="size-row">
                <span className="size-row__label">Length</span>
                <div className="size-row__values">
                  {lengthSizes.map((size) => (
                    <button
                      key={size}
                      className={getSizeValueClass(size, clothingSizes.pants?.length, lengthSizes)}
                      onClick={() => handleLengthSelect(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {gender === 'female' && (
          <div className={`accordion-item ${expandedSection === 'bras' ? 'accordion-item--expanded' : ''}`}>
            <button
              className="accordion-item__header"
              onClick={() => toggleSection('bras')}
              aria-expanded={expandedSection === 'bras'}
            >
              <div className="accordion-item__header-left">
                <img 
                  src="/images/Bra.png" 
                  alt="Bras" 
                  className="accordion-item__icon"
                />
                <span className="accordion-item__title">Bras</span>
              </div>
              <ChevronIcon isOpen={expandedSection === 'bras'} />
            </button>
            
            {expandedSection === 'bras' && (
              <div className="accordion-item__content">
                <div className="size-row">
                  <span className="size-row__label">Cup Size</span>
                  <div className="size-row__values">
                    {cupSizes.map((size) => (
                      <button
                        key={size}
                        className={getSizeValueClass(size, clothingSizes.bras?.cupSize, cupSizes)}
                        onClick={() => handleCupSizeSelect(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="size-row">
                  <span className="size-row__label">Under-bust</span>
                  <div className="size-row__values">
                    {underBustSizes.map((size) => (
                      <button
                        key={size}
                        className={getSizeValueClass(size, clothingSizes.bras?.underBust, underBustSizes)}
                        onClick={() => handleUnderBustSelect(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="clothing-sizes-screen__footer">
        {hasSizeSelected && (
          <button className="clothing-sizes-screen__next-btn" onClick={handleNext}>
            Next
          </button>
        )}
        <button className="clothing-sizes-screen__skip-btn" onClick={handleSkip}>
          Skip
        </button>
      </div>
    </div>
  );
};

const ChevronIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    className={`accordion-item__chevron ${isOpen ? 'accordion-item__chevron--open' : ''}`}
  >
    <path 
      d="M9 6L15 12L9 18" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

export default ClothingSizesScreen;
