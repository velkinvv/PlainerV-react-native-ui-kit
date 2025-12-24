import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components/native';
import { storage } from './adapters';

/**
 * Режимы темы
 */
export enum ThemeMode {
  LIGHT = 'LIGHT',
  DARK = 'DARK',
}

/**
 * Интерфейс для контекста темы
 */
interface ThemeContextProps {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

/**
 * Хук для использования темы
 * @returns контекст темы
 */
export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
};

/**
 * Пропсы для ThemeProvider
 */
interface ThemeProviderProps {
  /**
   * Дочерние компоненты
   */
  children: React.ReactNode;

  /**
   * Начальная тема (опционально)
   */
  initialTheme?: any;

  /**
   * Режим темы (LIGHT или DARK)
   */
  mode?: ThemeMode;
}

/**
 * Провайдер темы для React Native
 * Управляет темой приложения и сохраняет выбор пользователя
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme,
  mode: controlledMode,
}) => {
  // Инициализируем тему из storage или по умолчанию
  const getInitialTheme = (): ThemeMode => {
    if (controlledMode) {
      return controlledMode;
    }

    // Пытаемся загрузить из storage
    storage.getItem('theme-mode').then(savedTheme => {
      if (savedTheme === 'dark') {
        return ThemeMode.DARK;
      }
      if (savedTheme === 'light') {
        return ThemeMode.LIGHT;
      }
    });

    return ThemeMode.LIGHT;
  };

  const [mode, setMode] = useState<ThemeMode>(getInitialTheme);

  // Используем контролируемый режим если передан
  const currentMode = controlledMode || mode;

  // Создаем тему на основе режима
  const theme = useMemo(() => {
    if (initialTheme) {
      return initialTheme;
    }

    // Базовая тема (будет заменена на реальные темы из ui-themes)
    return {
      mode: currentMode,
      colors: {
        background: currentMode === ThemeMode.DARK ? '#1E293B' : '#F9FAFB',
        text: currentMode === ThemeMode.DARK ? '#FFFFFF' : '#111827',
        primary: '#3B82F6',
      },
      buttons: undefined, // Будет добавлено из ui-themes
    };
  }, [currentMode, initialTheme]);

  const toggle = () => {
    const newMode = currentMode === ThemeMode.LIGHT ? ThemeMode.DARK : ThemeMode.LIGHT;
    if (!controlledMode) {
      setMode(newMode);
    }
    storage.setItem('theme-mode', newMode.toLowerCase());
  };

  const handleSetMode = (newMode: ThemeMode) => {
    if (!controlledMode) {
      setMode(newMode);
    }
    storage.setItem('theme-mode', newMode.toLowerCase());
  };

  // Сохраняем тему в storage при изменении
  useEffect(() => {
    if (!controlledMode) {
      storage.setItem('theme-mode', currentMode.toLowerCase());
    }
  }, [currentMode, controlledMode]);

  return (
    <ThemeContext.Provider value={{ mode: currentMode, setMode: handleSetMode, toggle }}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
};
