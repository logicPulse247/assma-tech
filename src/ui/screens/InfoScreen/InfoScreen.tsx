import React, { useCallback } from 'react';
import { useAppDispatch } from '../../../state/hooks';
import { setCurrentScreen } from '../../../state/slices/screenSlice';
import { ScreenProps } from '../../../factory/ScreenFactory';
import './InfoScreen.scss';

interface InfoItem {
  id: number;
  content: string;
}

const infoItems: InfoItem[] = [
  {
    id: 1,
    content: 'On entering these details, we can calculate your probable size, which we will then compare with the sizes of the selected article in order to recommend the best size for you.',
  },
  {
    id: 2,
    content: 'The information you provide will remain anonymous and will only be used for recommending your size.',
  },
  {
    id: 3,
    content: 'Help us to cut down the number of returns and make a positive contribution towards the environment.',
  },
];

const InfoScreen: React.FC<ScreenProps> = ({ onNext }) => {
  const dispatch = useAppDispatch();

  const handleContinue = useCallback(() => {
    if (onNext) {
      onNext();
    } else {
      dispatch(setCurrentScreen('avatar'));
    }
  }, [dispatch, onNext]);

  return (
    <div className="info-screen">
      <div className="info-screen__header">
        <h2 className="info-screen__title">How //SAIZ works</h2>
      </div>

      <div className="info-screen__cards">
        {infoItems.map((item) => (
          <div key={item.id} className="info-card">
            <p className="info-card__content">{item.content}</p>
            <span className="info-card__number">{item.id}</span>
          </div>
        ))}
      </div>

      <div className="info-screen__footer">
        <button className="info-screen__submit-btn" onClick={handleContinue}>
          Get your size recommendation
        </button>
      </div>
    </div>
  );
};

export default InfoScreen;
