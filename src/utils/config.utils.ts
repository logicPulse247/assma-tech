import { WidgetConfig } from '../domain/models';

/**
 * Reads widget configuration from DOM data attributes
 * Single Responsibility: Only handles DOM data extraction
 */
export function readWidgetConfig(containerId: string = 'saiz-widget-container'): WidgetConfig | null {
  const container = document.getElementById(containerId);
  
  if (!container) {
    console.warn(`[SAIZ Widget] Container element with id "${containerId}" not found`);
    return null;
  }

  const brandCode = container.dataset.brandcode || '';
  const productCode = container.dataset.productcode || '';
  const visitorId = container.dataset.visitorid || '';
  const language = container.dataset.language || 'en-us';

  if (!brandCode || !productCode) {
    console.warn('[SAIZ Widget] Missing required data attributes: brandcode and productcode');
    return null;
  }

  const config: WidgetConfig = {
    brandCode,
    productCode,
    visitorId,
    language,
  };

  console.log('[SAIZ Widget] Config loaded:', config);
  return config;
}

/**
 * Creates a default config for development/testing
 */
export function getDefaultConfig(): WidgetConfig {
  return {
    brandCode: 'ohapril',
    productCode: 'zahara-lace-longsleeve-black',
    visitorId: 'localhost',
    language: 'en-us',
  };
}

/**
 * Gets config from DOM or falls back to default
 */
export function getWidgetConfig(containerId?: string): WidgetConfig {
  const domConfig = readWidgetConfig(containerId);
  
  if (domConfig) {
    return domConfig;
  }

  console.log('[SAIZ Widget] Using default configuration');
  return getDefaultConfig();
}

