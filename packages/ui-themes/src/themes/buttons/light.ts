/**
 * Светлая тема для кнопок (адаптирована для React Native)
 */
import type { ButtonTheme } from '@plainerV/ui-core';
import { ButtonVariant } from '@plainerV/ui-core';
import { Size } from '../types';
import { primary, success, danger, neutral } from '../colors';

export const lightButtonTheme: ButtonTheme = {
  // Размеры кнопок (числа вместо строк для React Native)
  sizes: {
    [Size.XS]: {
      minHeight: '28',
      padding: '6 8',
      fontSize: '12',
      borderRadius: '14',
      gap: '6',
    },
    [Size.SM]: {
      minHeight: '32',
      padding: '8 12',
      fontSize: '14',
      borderRadius: '16',
      gap: '8',
    },
    [Size.MD]: {
      minHeight: '36',
      padding: '10 18',
      fontSize: '14',
      borderRadius: '18',
      gap: '8',
    },
    [Size.LG]: {
      minHeight: '40',
      padding: '12 20',
      fontSize: '16',
      borderRadius: '20',
      gap: '8',
    },
    [Size.XL]: {
      minHeight: '64',
      padding: '16 28',
      fontSize: '20',
      borderRadius: '32',
      gap: '8',
      minWidth: '130',
    },
  },

  // Варианты кнопок
  variants: {
    [ButtonVariant.PRIMARY]: {
      background: primary[500],
      color: neutral[10],
      border: primary[500],
      hover: {
        background: primary[600],
        border: primary[600],
      },
      active: {
        background: primary[700],
        border: primary[700],
      },
      focus: {
        border: primary[500],
      },
      disabled: {
        background: neutral[300],
        border: neutral[300],
        color: neutral[400],
      },
    },
    [ButtonVariant.SECONDARY]: {
      background: neutral[500],
      color: neutral[10],
      border: neutral[500],
      hover: {
        background: neutral[600],
        border: neutral[600],
      },
      active: {
        background: neutral[700],
        border: neutral[700],
      },
      focus: {
        border: neutral[500],
      },
      disabled: {
        background: neutral[300],
        border: neutral[300],
        color: neutral[400],
      },
    },
    [ButtonVariant.OUTLINE]: {
      background: 'transparent',
      color: neutral[500],
      border: neutral[500],
      hover: {
        background: neutral[600],
        border: neutral[600],
        color: neutral[10],
      },
      active: {
        background: neutral[700],
        border: neutral[700],
        color: neutral[10],
      },
      focus: {
        border: neutral[500],
      },
      disabled: {
        background: 'transparent',
        border: neutral[300],
        color: neutral[400],
      },
    },
    [ButtonVariant.LINE]: {
      background: 'transparent',
      color: neutral[500],
      border: 'none',
      hover: {
        background: neutral[100],
        border: 'none',
      },
      active: {
        background: neutral[200],
        border: 'none',
      },
      focus: {
        border: 'none',
      },
      disabled: {
        background: 'transparent',
        border: 'none',
        color: neutral[400],
      },
    },
    [ButtonVariant.GHOST]: {
      background: 'transparent',
      color: neutral[500],
      border: 'none',
      hover: {
        background: neutral[100],
        border: 'none',
      },
      active: {
        background: neutral[200],
        border: 'none',
      },
      focus: {
        border: 'none',
      },
      disabled: {
        background: 'transparent',
        border: 'none',
        color: neutral[400],
      },
    },
    [ButtonVariant.DANGER]: {
      background: danger[500],
      color: neutral[10],
      border: danger[500],
      hover: {
        background: danger[600],
        border: danger[600],
      },
      active: {
        background: danger[600],
        border: danger[600],
      },
      focus: {
        border: danger[500],
      },
      disabled: {
        background: neutral[300],
        border: neutral[300],
        color: neutral[400],
      },
    },
    [ButtonVariant.SUCCESS]: {
      background: success[500],
      color: neutral[10],
      border: success[500],
      hover: {
        background: success[600],
        border: success[600],
      },
      active: {
        background: success[600],
        border: success[600],
      },
      focus: {
        border: success[500],
      },
      disabled: {
        background: neutral[300],
        border: neutral[300],
        color: neutral[400],
      },
    },
    [ButtonVariant.SKELETON]: {
      background: neutral[200],
      color: neutral[400],
      border: neutral[300],
      hover: {
        background: neutral[200],
        border: neutral[300],
      },
      active: {
        background: neutral[200],
        border: neutral[300],
      },
      focus: {
        border: neutral[300],
      },
      disabled: {
        background: neutral[200],
        border: neutral[300],
        color: neutral[400],
      },
    },
  },

  // Анимации
  animations: {
    transition: '200ms',
    hoverScale: 1.02,
    tapScale: 0.98,
  },

  // Настройки
  settings: {
    fontFamily: 'System',
    fontWeight: {
      default: 500,
      large: 600,
    },
    lineHeight: '1.4',
    textAlign: 'center',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    cursor: {
      default: 'pointer',
      hover: 'pointer',
      active: 'pointer',
      disabled: 'not-allowed',
      loading: 'wait',
    },
  },
};
