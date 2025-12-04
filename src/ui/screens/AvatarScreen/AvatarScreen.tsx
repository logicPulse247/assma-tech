import React, { useCallback, useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { setAvatar } from '../../../state/slices/userSlice';
import { setCurrentScreen } from '../../../state/slices/screenSlice';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './AvatarScreen.scss';

type BodyPart = 'shape' | 'chest' | 'waist' | 'hips' | 'legs';

interface BodyPartConfig {
  id: BodyPart;
  label: string;
  sliderType: 'horizontal' | 'vertical';
}

const bodyParts: BodyPartConfig[] = [
  { id: 'shape', label: 'Body Shape', sliderType: 'vertical' },
  { id: 'chest', label: 'Chest', sliderType: 'horizontal' },
  { id: 'waist', label: 'Waist', sliderType: 'horizontal' },
  { id: 'hips', label: 'Hips', sliderType: 'horizontal' },
  { id: 'legs', label: 'Legs', sliderType: 'vertical' },
];

const AvatarScreen: React.FC<ScreenProps> = ({ onNext }) => {
  const dispatch = useAppDispatch();
  const avatar = useAppSelector((state) => state.user.profile.avatar);
  
  const [selectedPart, setSelectedPart] = useState<BodyPart>('chest');
  const [sliderValue, setSliderValue] = useState(50);

  useEffect(() => {
    switch (selectedPart) {
      case 'shape':
        setSliderValue(avatar.chest);
        break;
      case 'chest':
        setSliderValue(avatar.chest);
        break;
      case 'waist':
        setSliderValue(avatar.waist);
        break;
      case 'hips':
        setSliderValue(avatar.hips);
        break;
      case 'legs':
        setSliderValue(avatar.legs);
        break;
    }
  }, [selectedPart, avatar]);

  const handlePartSelect = useCallback((part: BodyPart) => {
    setSelectedPart(part);
  }, []);

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setSliderValue(value);
    
    switch (selectedPart) {
      case 'shape':
        dispatch(setAvatar({ chest: value, waist: value, hips: value }));
        break;
      case 'chest':
        dispatch(setAvatar({ chest: value }));
        break;
      case 'waist':
        dispatch(setAvatar({ waist: value }));
        break;
      case 'hips':
        dispatch(setAvatar({ hips: value }));
        break;
      case 'legs':
        dispatch(setAvatar({ legs: value }));
        break;
    }
  }, [dispatch, selectedPart]);

  const handleReset = useCallback(() => {
    dispatch(setAvatar({
      chest: 50,
      waist: 50,
      hips: 50,
      legs: 50,
      bodyType: 'average',
    }));
    setSliderValue(50);
  }, [dispatch]);

  const handleNext = useCallback(() => {
    if (onNext) {
      onNext();
    } else {
      dispatch(setCurrentScreen('clothing-sizes'));
    }
  }, [dispatch, onNext]);

  const currentSliderType = bodyParts.find(p => p.id === selectedPart)?.sliderType || 'horizontal';
  const circleScale = 0.85 + (sliderValue / 100) * 0.3;
  const isDefaultProportions = avatar.chest === 50 && avatar.waist === 50 && avatar.hips === 50 && avatar.legs === 50;
  const avatarOpacity = isDefaultProportions ? 0.5 : 1;

  const getAvatarTransform = () => {
    const baseScale = 1;
    const variation = (sliderValue - 50) / 100 * 0.15;
    
    switch (selectedPart) {
      case 'shape':
        return `scale(${baseScale + variation})`;
      case 'chest':
        return `scaleX(${baseScale + variation})`;
      case 'waist':
        return `scaleX(${baseScale + variation * 0.8})`;
      case 'hips':
        return `scaleX(${baseScale + variation})`;
      case 'legs':
        return `scaleY(${baseScale + variation})`;
      default:
        return 'scale(1)';
    }
  };

  return (
    <div className="avatar-screen">
      <div className="avatar-screen__header">
        <h2 className="avatar-screen__title">Set up your avatar</h2>
        <p className="avatar-screen__subtitle">Recreate your body shape as much as possible.</p>
      </div>

      <div className="avatar-screen__display">
        <div className="avatar-screen__avatar-wrapper">
          <div className="avatar-screen__gradient-top"></div>

          <div 
            className="avatar-screen__circle-indicator"
            style={{ transform: `translateX(-50%) scale(${circleScale})` }}
          ></div>

          {currentSliderType === 'horizontal' ? (
            <div className="avatar-screen__arc-slider avatar-screen__arc-slider--horizontal">
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={handleSliderChange}
                className="avatar-screen__range-input avatar-screen__range-input--horizontal"
              />
              <div 
                className="avatar-screen__arc-handle"
                style={{ left: `${sliderValue}%` }}
              ></div>
            </div>
          ) : (
            <div className="avatar-screen__arc-slider avatar-screen__arc-slider--vertical">
              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={handleSliderChange}
                className="avatar-screen__range-input avatar-screen__range-input--vertical"
              />
              <div 
                className="avatar-screen__arc-handle avatar-screen__arc-handle--vertical"
                style={{ top: `${100 - sliderValue}%` }}
              ></div>
            </div>
          )}

          

          <div className="avatar-screen__avatar">
            <div className="avatar-body">
              <div className="avatar-body__image-container">
                <img 
                  src="/images/AdobeStock_317492893-removebg 6 (3).png" 
                  alt="Avatar body" 
                  className="avatar-body__image"
                  style={{ 
                    transform: getAvatarTransform(),
                    opacity: avatarOpacity,
                    transition: 'opacity 0.3s ease, transform 0.2s ease'
                  }}
                />
              </div>
            </div>
          </div>

          <div className="avatar-screen__gradient-bottom"></div>
        </div>

        <div className="avatar-screen__controls">
          {bodyParts.map((part) => (
            <button
              key={part.id}
              type="button"
              className={`avatar-screen__part-btn ${selectedPart === part.id ? 'avatar-screen__part-btn--active' : ''}`}
              onClick={() => handlePartSelect(part.id)}
              aria-label={part.label}
              title={part.label}
            >
              {part.id === 'shape' ? (
                <div className="avatar-screen__shape-icon">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                    <rect width="18" height="18" fill="url(#pattern0_0_296)"/>
                    <defs>
                      <pattern id="pattern0_0_296" patternContentUnits="objectBoundingBox" width="1" height="1">
                        <use xlinkHref="#image0_0_296" transform="scale(0.0208333)"/>
                      </pattern>
                      <image id="image0_0_296" width="48" height="48" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAMKADAAQAAAABAAAAMAAAAADbN2wMAAADhElEQVRoBdWYP2tUURDFN7KFRQoLwRQptljQwkIwRcrY2WnpB0ivH8LCwg8gqLWNhUWKgMIGtFMhhWAKi4ALRrAQDFgo6PklO3Dc3Zd37777kufAyZ1378yZmfvvvexSrx1ZFe2GQIvsC2+EsdBpWVd2I+FPBRhbEzop95TVL6Eq+ejHBttOCQlFgrQkuS08mAB9urjOFMG28eTY60NhWuhjLArFpxPbaWRJkWBfqBLGvIhXVYan1c8t4zM6TAiMja9Y3FQJruVN7ogyCmCfpwozH35wLCznFvY8dhyY/67pdarbNlqBpgXUJdr6eNMC9i3DnBvlmvmNTT919b8/xMzYjhAH8rX0vlAljGET9hzmMxe2jl+LJMhVOS30efKdeZFdVGJPhZhVWpJ7KTycAJ0+t8EH3zMT7m+fUU8uR4ej0bsgdwZWCiU+XSSFwJ0lS1nWvd4V2Y8ED/Rbz++FTwL6N+FQmCfL6mTbcJg5E9cnupojOdDfG8Le8WPZvwT+KMTMsafvC032Mb58cvv5IMYFobg8EWMk/0P6RsEIcMEZ/I8Kch9RsdxBTnu7dIAJp8cYlIzBVgnyrZLEU1zbFoeYxeSdmKKANmY/EoU74hCzmPwUUxC3csAmmcIdcYhZRAZiCdJxEcaTSbhKI97gZNNeL+Vz2u98yNsWj+Gx58btYgG+ykUK8D3PW7Zt8Rgee27clBXwN62TzyUs0HloHMumz1VTCnASJ59LWKDTJ8knby51SgHu2PeHlvSsGCkF7Fmit6TXHiyzz1XhJkbIh1CatJD6hxZ39GfhrTASnglrQq7ggy8ccMEZ9z8tMYtN1uYUuQdC3xVyBZ9pHn8mZlG5KbYdwb/dIyB9uVLFsyMiYrUmHLKBsC741qq9s2Ufwu0SxcMB10DIOsCybyz8GxmJXMlgu2p+cCwsKbfQSeRjGxyYXqeumsG+6dlq0wI8uCdVl4jb+iTU+c2MlyxgOMNe3eG2Z7qFPLgnVZ368YjbOked38x40xXYM8acQ+y2jQqw+AupfOjFLcS93k9gOS8bfwf4x2KCe3kTViGK2EygxybsfQUTXGdNUmZs1uvfni09Xp50PVZ7VyAxPou/CsglgZcXW4d3QMiLUM6yJbEvQsxqaosPvp2QVWXBbPrPL1WFYPNcwKex5P46XReQA8k2GQp8G60IyIHwXeDGYXsdCkXkLzhlREm67PC8AAAAAElFTkSuQmCC"/>
                    </defs>
                  </svg>
                </div>
              ) : (
                <div className="avatar-screen__part-icon">
                  <BodyPartPreview part={part.id} />
                </div>
              )}
              {selectedPart === part.id && part.id !== 'shape' && (
                <div className="avatar-screen__part-slider-indicator"></div>
              )}
            </button>
          ))}
        </div>

        <div className="avatar-screen__reset-container">
          <button 
            type="button"
            className="avatar-screen__reset-btn" 
            onClick={handleReset} 
            aria-label="Reset avatar"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 12C4 7.58172 7.58172 4 12 4C14.5006 4 16.7332 5.17052 18.1679 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M20 12C20 16.4183 16.4183 20 12 20C9.49936 20 7.26681 18.8295 5.83209 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M18 4V7H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 20V17H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="avatar-screen__reset-label">Reset</span>
        </div>
      </div>

      <div className="avatar-screen__footer">
        <button 
          type="button"
          className="avatar-screen__next-btn" 
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

const BodyPartPreview: React.FC<{ part: BodyPart }> = ({ part }) => {
  switch (part) {
    case 'chest':
      return <img src="/images/chest.png" alt="Chest" />;
    case 'waist':
      return <img src="/images/waist.png" alt="Waist" />;
    case 'hips':
      return <img src="/images/hips.png" alt="Hips" />;
    case 'legs':
      return <img src="/images/legs.png" alt="Legs" />;
    default:
      return null;
  }
};

export default AvatarScreen;
