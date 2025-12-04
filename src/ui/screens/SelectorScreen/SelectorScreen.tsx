import React, { useCallback, useRef, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { 
  setGender, 
  setAge, 
  setWeight, 
  setHeight, 
  setUnit 
} from '../../../state/slices/userSlice';
import { setCurrentScreen } from '../../../state/slices/screenSlice';
import { Gender, MeasurementUnit } from '../../../domain/models';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './SelectorScreen.scss';

const SelectorScreen: React.FC<ScreenProps> = ({ onNext }) => {
  const dispatch = useAppDispatch();
  const { gender, age, weight, height, unit } = useAppSelector((state) => state.user.profile);
  
  const ageScrollRef = useRef<HTMLDivElement | null>(null);
  const weightScrollRef = useRef<HTMLDivElement | null>(null);
  const heightScrollRef = useRef<HTMLDivElement | null>(null);

  const handleGenderChange = useCallback((selectedGender: Gender) => {
    dispatch(setGender(selectedGender));
  }, [dispatch]);

  const handleUnitChange = useCallback((selectedUnit: MeasurementUnit) => {
    dispatch(setUnit(selectedUnit));
  }, [dispatch]);

  const handleAgeChange = useCallback((value: number) => {
    dispatch(setAge(value));
  }, [dispatch]);

  const handleWeightChange = useCallback((value: number) => {
    dispatch(setWeight(value));
  }, [dispatch]);

  const handleHeightChange = useCallback((value: number) => {
    dispatch(setHeight(value));
  }, [dispatch]);

  const handleSubmit = useCallback(() => {
    if (onNext) {
      onNext();
    } else {
      dispatch(setCurrentScreen('avatar'));
    }
  }, [dispatch, onNext]);

  const generateValues = (center: number, range: number): number[] => {
    const values: number[] = [];
    for (let i = center - range; i <= center + range; i++) {
      if (i > 0) values.push(i);
    }
    return values;
  };

  const ageValues = generateValues(age, 8);
  const weightValues = generateValues(weight, 8);
  const heightValues = generateValues(height, 8);

  const getVisibleValues = (values: number[], selected: number): number[] => {
    const index = values.indexOf(selected);
    const start = Math.max(0, index - 2);
    const end = Math.min(values.length, index + 3);
    return values.slice(start, end);
  };

  useEffect(() => {
    const scrollToCenter = (ref: React.RefObject<HTMLDivElement | null>, value: number, values: number[]) => {
      if (ref.current) {
        const index = values.indexOf(value);
        const itemWidth = 35;
        const containerWidth = ref.current.offsetWidth;
        const scrollPosition = (index * itemWidth) - (containerWidth / 2) + (itemWidth / 2);
        ref.current.scrollLeft = scrollPosition;
      }
    };
    
    scrollToCenter(ageScrollRef, age, ageValues);
    scrollToCenter(weightScrollRef, weight, weightValues);
    scrollToCenter(heightScrollRef, height, heightValues);
  }, [age, weight, height, ageValues, weightValues, heightValues]);

  const renderValue = (value: number, selected: number, onClick: (v: number) => void) => {
    const diff = Math.abs(value - selected);
    let className = 'selector-screen__value';
    if (value === selected) {
      className += ' selector-screen__value--active';
    } else if (diff === 1) {
      className += ' selector-screen__value--adjacent';
    }
    
    return (
      <button
        key={value}
        className={className}
        onClick={() => onClick(value)}
      >
        {value}
      </button>
    );
  };

  return (
    <div className="selector-screen">
      <div className="selector-screen__header">
        <h2 className="selector-screen__title">Welcome to //SAIZ Recommender</h2>
        <p className="selector-screen__subtitle">Let's calculate the size that suits you best</p>
      </div>

      <div className="selector-screen__unit-toggle">
        <div className="unit-toggle">
          <button 
            className={`unit-toggle__btn ${unit === 'cm' ? 'unit-toggle__btn--active' : ''}`}
            onClick={() => handleUnitChange('cm')}
          >
            cm
          </button>
          <button 
            className={`unit-toggle__btn ${unit === 'in' ? 'unit-toggle__btn--active' : ''}`}
            onClick={() => handleUnitChange('in')}
          >
            in
          </button>
        </div>
      </div>

      <div className="selector-screen__gender-section">
        <div className="selector-screen__gender-label">Gender</div>
        <div className="selector-screen__gender-options">
          <button
            className={`gender-pill ${gender === 'male' ? 'gender-pill--active' : ''}`}
            onClick={() => handleGenderChange('male')}
          >
            Male
            <span className="gender-pill__check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5L4 7L8 3" stroke="#0F0F10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
          <button
            className={`gender-pill ${gender === 'female' ? 'gender-pill--active' : ''}`}
            onClick={() => handleGenderChange('female')}
          >
            Female
            <span className="gender-pill__check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5L4 7L8 3" stroke="#0F0F10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
          <button
            className={`gender-pill ${gender === 'other' ? 'gender-pill--active' : ''}`}
            onClick={() => handleGenderChange('other')}
          >
            Other
            <span className="gender-pill__check">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5L4 7L8 3" stroke="#0F0F10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
        </div>
      </div>

      <div className="selector-screen__inputs">
        <div className="selector-screen__input-row">
          <div className="selector-screen__input-label">
            <span className="selector-screen__input-name">Age</span>
          </div>
          <div className="selector-screen__input-values" ref={ageScrollRef}>
            {getVisibleValues(ageValues, age).map((value) => 
              renderValue(value, age, handleAgeChange)
            )}
          </div>
        </div>

        <div className="selector-screen__input-row">
          <div className="selector-screen__input-label">
            <span className="selector-screen__input-name">Weight</span>
            <span className="selector-screen__input-unit">{unit === 'cm' ? 'kg' : 'lb'}</span>
          </div>
          <div className="selector-screen__input-values" ref={weightScrollRef}>
            {getVisibleValues(weightValues, weight).map((value) => 
              renderValue(value, weight, handleWeightChange)
            )}
          </div>
        </div>

        <div className="selector-screen__input-row">
          <div className="selector-screen__input-label">
            <span className="selector-screen__input-name">Height</span>
            <span className="selector-screen__input-unit">{unit}</span>
          </div>
          <div className="selector-screen__input-values" ref={heightScrollRef}>
            {getVisibleValues(heightValues, height).map((value) => 
              renderValue(value, height, handleHeightChange)
            )}
          </div>
        </div>
      </div>

      <div className="selector-screen__footer">
        <button className="selector-screen__submit-btn" onClick={handleSubmit}>
          Get your size recommendation
        </button>
      </div>
    </div>
  );
};

export default SelectorScreen;
