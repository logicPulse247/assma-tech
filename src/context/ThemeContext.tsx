import React, { createContext, useContext, useState, useCallback, useMemo, useEffect, ReactNode } from 'react';
import { ThemeMode } from '../state/slices/themeSlice';

export interface BrandTheme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  fonts: {
    primary: string;
    secondary: string;
  };
  borderRadius: {
    small: string;
    medium: string;
    large: string;
    full: string;
  };
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
}

const defaultLightTheme: BrandTheme = {
  name: 'default-light',
  colors: {
    primary: '#000000',
    secondary: '#333333',
    accent: '#6B7280',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    error: '#EF4444',
    success: '#22C55E',
    warning: '#F59E0B',
  },
  fonts: {
    primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    secondary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '16px',
    full: '9999px',
  },
  shadows: {
    small: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    medium: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    large: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
};

const defaultDarkTheme: BrandTheme = {
  name: 'default-dark',
  colors: {
    primary: '#FFFFFF',
    secondary: '#E5E7EB',
    accent: '#9CA3AF',
    background: '#111827',
    surface: '#1F2937',
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    border: '#374151',
    error: '#F87171',
    success: '#4ADE80',
    warning: '#FBBF24',
  },
  fonts: {
    primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    secondary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '16px',
    full: '9999px',
  },
  shadows: {
    small: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
    medium: '0 4px 6px -1px rgba(0, 0, 0, 0.4)',
    large: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
  },
};

const brandThemes: Record<string, { light: BrandTheme; dark: BrandTheme }> = {
  default: {
    light: defaultLightTheme,
    dark: defaultDarkTheme,
  },
  ohapril: {
    light: {
      ...defaultLightTheme,
      name: 'ohapril-light',
      colors: {
        ...defaultLightTheme.colors,
        primary: '#000000',
        accent: '#4A5568',
      },
    },
    dark: {
      ...defaultDarkTheme,
      name: 'ohapril-dark',
    },
  },
};

interface ThemeContextValue {
  theme: BrandTheme;
  mode: ThemeMode;
  brandCode: string;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
  setBrand: (brandCode: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialBrandCode?: string;
  initialMode?: ThemeMode;
}

export const ModelContext: React.FC<ThemeProviderProps> = ({
  children,
  initialBrandCode = 'default',
  initialMode = 'light',
}) => {
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const [brandCode, setBrandCode] = useState<string>(initialBrandCode);

  const theme = useMemo(() => {
    const brandTheme = brandThemes[brandCode] || brandThemes.default;
    return mode === 'light' ? brandTheme.light : brandTheme.dark;
  }, [brandCode, mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    document.body.setAttribute('data-theme', mode);
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setBrand = useCallback((code: string) => {
    setBrandCode(code);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      mode,
      brandCode,
      toggleTheme,
      setMode,
      setBrand,
    }),
    [theme, mode, brandCode, toggleTheme, setBrand]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ModelContext');
  }
  return context;
};

export type { ThemeContextValue };

