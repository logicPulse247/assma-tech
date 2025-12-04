import React, { useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { setExactMeasurements } from '../../../state/slices/userSlice';
import { setCurrentScreen } from '../../../state/slices/screenSlice';
import { MeasurementUnit } from '../../../domain/models';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './MeasurementsScreen.scss';

const MeasurementsScreen: React.FC<ScreenProps> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const userUnit = useAppSelector((state) => state.user.profile.unit);
  const existingMeasurements = useAppSelector((state) => state.user.profile.exactMeasurements);

  const [unit, setUnit] = useState<MeasurementUnit>(existingMeasurements?.unit || userUnit);
  const [chest, setChest] = useState(existingMeasurements?.chest || 80);
  const [waist, setWaist] = useState(existingMeasurements?.waist || 80);
  const [hips, setHips] = useState(existingMeasurements?.hips || 80);

  const generateValues = (center: number): number[] => {
    return [center - 2, center - 1, center, center + 1, center + 2];
  };

  const handleUnitChange = useCallback((selectedUnit: MeasurementUnit) => {
    setUnit(selectedUnit);
  }, []);

  const handleSubmit = useCallback(() => {
    dispatch(setExactMeasurements({
      chest,
      waist,
      hips,
      unit,
    }));
    dispatch(setCurrentScreen('recommendation'));
  }, [dispatch, chest, waist, hips, unit]);

  const chestValues = generateValues(chest);
  const waistValues = generateValues(waist);
  const hipsValues = generateValues(hips);

  const getValueClass = (currentValue: number, selectedValue: number, values: number[]) => {
    const isActive = currentValue === selectedValue;
    if (isActive) return 'measurements-screen__value measurements-screen__value--active';
    
    const selectedIndex = values.indexOf(selectedValue);
    const currentIndex = values.indexOf(currentValue);
    if (Math.abs(selectedIndex - currentIndex) === 1) {
      return 'measurements-screen__value measurements-screen__value--adjacent';
    }
    return 'measurements-screen__value';
  };

  return (
    <div className="measurements-screen">
      <div className="measurements-screen__header">
        <h2 className="measurements-screen__title">Enter your exact measurements</h2>
        <p className="measurements-screen__subtitle">
          Lorem ipsum dolor sit amet consectetur, bibendum eu auctor arcu.
        </p>
      </div>

      <div className="measurements-screen__unit-toggle">
        <div className="measurements-screen__unit-container">
          <button 
            className={`measurements-screen__unit-btn ${unit === 'cm' ? 'measurements-screen__unit-btn--active' : ''}`}
            onClick={() => handleUnitChange('cm')}
          >
            cm
          </button>
          <button 
            className={`measurements-screen__unit-btn ${unit === 'in' ? 'measurements-screen__unit-btn--active' : ''}`}
            onClick={() => handleUnitChange('in')}
          >
            in
          </button>
        </div>
      </div>

      <div className="measurements-screen__measurements">
        <div className="measurements-screen__row">
          <div className="measurements-screen__row-label">
            <span className="measurements-screen__row-name">Chest</span>
            <span className="measurements-screen__row-unit">{unit}</span>
          </div>
          <div className="measurements-screen__row-values">
            {chestValues.map((value) => (
              <button
                key={value}
                className={getValueClass(value, chest, chestValues)}
                onClick={() => setChest(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div className="measurements-screen__row">
          <div className="measurements-screen__row-label">
            <span className="measurements-screen__row-name">Waist</span>
            <span className="measurements-screen__row-unit">{unit}</span>
          </div>
          <div className="measurements-screen__row-values">
            {waistValues.map((value) => (
              <button
                key={value}
                className={getValueClass(value, waist, waistValues)}
                onClick={() => setWaist(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div className="measurements-screen__row">
          <div className="measurements-screen__row-label">
            <span className="measurements-screen__row-name">Hips</span>
            <span className="measurements-screen__row-unit">{unit}</span>
          </div>
          <div className="measurements-screen__row-values">
            {hipsValues.map((value) => (
              <button
                key={value}
                className={getValueClass(value, hips, hipsValues)}
                onClick={() => setHips(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="measurements-screen__footer">
        <button className="measurements-screen__shop-btn" onClick={handleSubmit}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M13.3333 4L12 12H4L2.66667 4H13.3333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5.33333 6.66667V2.66667C5.33333 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33333 6.66667 1.33333H9.33333C9.68696 1.33333 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V6.66667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Shop now
        </button>
      </div>
    </div>
  );
};

export default MeasurementsScreen;
