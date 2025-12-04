import React, { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/hooks';
import { goBack, resetScreenState, setCurrentScreen } from '../../../state/slices/screenSlice';
import { useScreenFactory, ScreenProps } from '../../../factory/ScreenFactory';
import { useTheme } from '../../../context/ThemeContext';
import './Modal.scss';

interface ModalProps {
  brandCode: string;
}

const screenProgress: Record<string, number> = {
  'selector': 0.22,
  'info': 0.22,
  'avatar': 0.50,
  'clothing-sizes': 0.75,
  'preloader': 0.85,
  'recommendation': 0.85,
  'detailed-view': 0.85,
  'measurements': 0.85,
};

const Modal: React.FC<ModalProps> = ({ brandCode }) => {
  const dispatch = useAppDispatch();
  const { currentScreen, screenHistory } = useAppSelector((state) => state.screen);
  const { mode, toggleTheme } = useTheme();
  
  const screenFactory = useScreenFactory(brandCode);

  const handleClose = useCallback(() => {
    dispatch(resetScreenState());
  }, [dispatch]);

  const handleBack = useCallback(() => {
    dispatch(goBack());
  }, [dispatch]);

  const handleInfoClick = useCallback(() => {
    dispatch(setCurrentScreen('info'));
  }, [dispatch]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const screenProps: ScreenProps = {
    onBack: handleBack,
    onClose: handleClose,
  };

  const showBackButton = screenFactory.shouldShowBackButton(currentScreen) && screenHistory.length > 1;
  const showCloseButton = screenFactory.shouldShowCloseButton(currentScreen);
  const showInfoButton = currentScreen === 'selector';
  const progress = screenProgress[currentScreen] || 0.1;

  return (
    <div className="saiz-modal" role="dialog" aria-modal="true" data-theme={mode}>
      <div className="saiz-modal__backdrop" onClick={handleClose} />

      <div className="saiz-modal__container" data-theme={mode}>
        <div className="saiz-modal__header">
          <div className="saiz-modal__header-left">
            {showBackButton && (
              <button
                className="saiz-modal__icon-btn"
                onClick={handleBack}
                aria-label="Go back"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
            {showInfoButton && (
              <button
                className="saiz-modal__info-btn"
                onClick={handleInfoClick}
                aria-label="Info"
              >
                <img src={mode === 'dark' ? '/images/infoDark.png' : '/images/info.png'} alt="info" />
              </button>
            )}
          </div>

          <div className="saiz-modal__header-logo">
            <span className="saiz-modal__logo-text">//SAIZ</span>
          </div>

          <div className="saiz-modal__header-right">
            <button
              className="saiz-modal__icon-btn saiz-modal__theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
            >
              {mode === 'light' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              )}
            </button>
            {showCloseButton && (
              <button
                className="saiz-modal__icon-btn"
                onClick={handleClose}
                aria-label="Close modal"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="saiz-modal__progress">
          <div className="saiz-modal__progress-bg" />
          <div 
            className="saiz-modal__progress-bar" 
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <div className="saiz-modal__body">
          {screenFactory.getScreen(currentScreen, screenProps)}
        </div>
      </div>
    </div>
  );
};

export default Modal;
