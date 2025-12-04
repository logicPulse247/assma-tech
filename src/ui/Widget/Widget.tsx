import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { fetchProduct, setWidgetConfig } from '../../state/slices/productSlice';
import { openModal, setCurrentScreen } from '../../state/slices/screenSlice';
import { setBrandCode } from '../../state/slices/themeSlice';
import { WidgetConfig } from '../../domain/models';
import { ModelContext } from '../../context/ThemeContext';
import Modal from '../components/Modal';
import './Widget.scss';

interface WidgetProps {
  config: WidgetConfig;
}

const WidgetContent: React.FC<WidgetProps> = ({ config }) => {
  const dispatch = useAppDispatch();
  const { product, isLoading, error, isProductActive } = useAppSelector((state) => state.product);
  const { isModalOpen } = useAppSelector((state) => state.screen);

  useEffect(() => {
    if (config.brandCode && config.productCode) {
      console.log('[Widget] Fetching product:', config.brandCode, config.productCode);
      dispatch(setWidgetConfig(config));
      dispatch(fetchProduct({
        brandCode: config.brandCode,
        productCode: config.productCode,
      }));
      dispatch(setBrandCode(config.brandCode));
    }
  }, [dispatch, config]);

  useEffect(() => {
    if (product && isProductActive && !isModalOpen) {
      console.log('[Widget] Product is active, opening modal automatically');
      dispatch(setCurrentScreen('selector'));
      dispatch(openModal());
    }
  }, [product, isProductActive, isModalOpen, dispatch]);

  useEffect(() => {
    console.log('[Widget] State:', { 
      product: product?.name, 
      isActive: product?.isActive,
      isProductActive, 
      isLoading, 
      error 
    });
  }, [product, isProductActive, isLoading, error]);

  if (isLoading) {
    return (
      <div className="saiz-widget__loading">
        <div className="spinner" />
        <span>Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="saiz-widget__error">
        <p>Unable to load size recommendation</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }

  if (product && !isProductActive) {
    return (
      <div className="saiz-widget__inactive-message">
        <p>Size recommendation is not available for this product.</p>
      </div>
    );
  }

  if (product && isProductActive) {
    return (
      <div className="saiz-widget">
        <Modal brandCode={config.brandCode} />
      </div>
    );
  }

  return (
    <div className="saiz-widget__loading">
      <div className="spinner" />
      <span>Loading...</span>
    </div>
  );
};

const Widget: React.FC<WidgetProps> = ({ config }) => {
  return (
    <ModelContext initialBrandCode={config.brandCode} initialMode="light">
      <WidgetContent config={config} />
    </ModelContext>
  );
};

export default Widget;

