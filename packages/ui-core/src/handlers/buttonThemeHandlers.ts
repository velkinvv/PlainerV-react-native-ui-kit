import type { Size } from '../types';
import type { ButtonVariant } from '../types/ui';

/**
 * Интерфейс для темы кнопок
 * Будет импортирован из ui-themes когда темы будут готовы
 */
export interface ButtonTheme {
  sizes: Record<Size, ButtonSize>;
  variants: Record<ButtonVariant, ButtonVariantStyles>;
  animations: ButtonAnimations;
  settings: ButtonSettings;
}

export interface ButtonSize {
  minHeight: string;
  padding: string;
  gap: string;
  borderRadius: string;
  fontSize: string;
  minWidth?: string;
}

export interface ButtonVariantStyles {
  background: string;
  color: string;
  border: string;
  hover: {
    background: string;
    border: string;
    color?: string;
  };
  active: {
    background: string;
    border: string;
    color?: string;
  };
  focus: {
    border: string;
    outline?: string;
  };
  disabled: {
    background: string;
    border: string;
    color: string;
  };
}

export interface ButtonAnimations {
  transition: string;
  hoverScale: number;
  tapScale: number;
}

export interface ButtonSettings {
  fontFamily: string;
  fontWeight: {
    default: number;
    large: number;
  };
  lineHeight: string;
  textAlign: string;
  userSelect: string;
  whiteSpace: string;
  cursor: {
    default: string;
    hover: string;
    active: string;
    disabled: string;
    loading: string;
  };
}

/**
 * Хендлеры для работы с темой кнопок
 * Предоставляют удобные функции для получения стилей из темы
 */

/**
 * Получает размеры кнопки из темы
 * @param theme - тема кнопок
 * @param size - размер кнопки
 * @returns размеры кнопки
 */
export const getButtonSize = (theme: ButtonTheme, size: Size): ButtonSize => {
  return theme.sizes[size];
};

/**
 * Получает стили варианта кнопки из темы
 * @param theme - тема кнопок
 * @param variant - вариант кнопки
 * @returns стили варианта
 */
export const getButtonVariant = (theme: ButtonTheme, variant: ButtonVariant): ButtonVariantStyles => {
  return theme.variants[variant];
};

/**
 * Получает анимации кнопки из темы
 * @param theme - тема кнопок
 * @returns настройки анимаций
 */
export const getButtonAnimations = (theme: ButtonTheme): ButtonAnimations => {
  return theme.animations;
};

/**
 * Получает настройки кнопки из темы
 * @param theme - тема кнопок
 * @returns настройки кнопки
 */
export const getButtonSettings = (theme: ButtonTheme): ButtonSettings => {
  return theme.settings;
};

/**
 * Получает стили для состояния disabled
 * @param theme - тема кнопок
 * @param variant - вариант кнопки
 * @returns стили для disabled состояния
 */
export const getButtonDisabledStyles = (theme: ButtonTheme, variant: ButtonVariant) => {
  const variantStyles = theme.variants[variant];
  return variantStyles.disabled;
};

/**
 * Получает стили для состояния hover
 * @param theme - тема кнопок
 * @param variant - вариант кнопки
 * @returns стили для hover состояния
 */
export const getButtonHoverStyles = (theme: ButtonTheme, variant: ButtonVariant) => {
  const variantStyles = theme.variants[variant];
  return variantStyles.hover;
};

/**
 * Получает стили для состояния active
 * @param theme - тема кнопок
 * @param variant - вариант кнопки
 * @returns стили для active состояния
 */
export const getButtonActiveStyles = (theme: ButtonTheme, variant: ButtonVariant) => {
  const variantStyles = theme.variants[variant];
  return variantStyles.active;
};

/**
 * Получает стили для состояния focus
 * @param theme - тема кнопок
 * @param variant - вариант кнопки
 * @returns стили для focus состояния
 */
export const getButtonFocusStyles = (theme: ButtonTheme, variant: ButtonVariant) => {
  const variantStyles = theme.variants[variant];
  return variantStyles.focus;
};
