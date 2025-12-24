/**
 * Темная тема для кнопок (адаптирована для React Native)
 */
import type { ButtonTheme } from '@plainerV/ui-core';
import { ButtonVariant } from '@plainerV/ui-core';
import { Size } from '../types';
import { primary, success, danger, neutral, blue } from '../colors';

export const darkButtonTheme: ButtonTheme = {
  // Размеры кнопок (те же, что и в светлой теме)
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

  // Варианты кнопок для темной темы
  variants: {
    [ButtonVariant.PRIMARY]: {
      background: blue[400],
      color: neutral[10],
      border: blue[400],
      hover: {
        background: blue[300],
        border: blue[300],
      },
      active: {
        background: blue[200],
        border: blue[200],
      },
      focus: {
        border: blue[400],
      },
      disabled: {
        background: neutral[700],
        border: neutral[700],
        color: neutral[500],
      },
    },
    [ButtonVariant.SECONDARY]: {
      background: neutral[600],
      color: neutral[10],
      border: neutral[600],
      hover: {
        background: neutral[500],
        border: neutral[500],
      },
      active: {
        background: neutral[400],
        border: neutral[400],
      },
      focus: {
        border: neutral[600],
      },
      disabled: {
        background: neutral[700],
        border: neutral[700],
        color: neutral[500],
      },
    },
    [ButtonVariant.OUTLINE]: {
      background: 'transparent',
      color: blue[400],
      border: blue[400],
      hover: {
        background: blue[400],
        border: blue[400],
        color: neutral[10],
      },
      active: {
        background: blue[300],
        border: blue[300],
        color: neutral[10],
      },
      focus: {
        border: blue[400],
      },
      disabled: {
        background: 'transparent',
        border: neutral[700],
        color: neutral[500],
      },
    },
    [ButtonVariant.LINE]: {
      background: 'transparent',
      color: neutral[300],
      border: 'none',
      hover: {
        background: neutral[700],
        border: 'none',
      },
      active: {
        background: neutral[600],
        border: 'none',
      },
      focus: {
        border: 'none',
      },
      disabled: {
        background: 'transparent',
        border: 'none',
        color: neutral[500],
      },
    },
    [ButtonVariant.GHOST]: {
      background: 'transparent',
      color: neutral[300],
      border: 'none',
      hover: {
        background: neutral[700],
        border: 'none',
      },
      active: {
        background: neutral[600],
        border: 'none',
      },
      focus: {
        border: 'none',
      },
      disabled: {
        background: 'transparent',
        border: 'none',
        color: neutral[500],
      },
    },
    [ButtonVariant.DANGER]: {
      background: danger[400],
      color: neutral[10],
      border: danger[400],
      hover: {
        background: danger[500],
        border: danger[500],
      },
      active: {
        background: danger[600],
        border: danger[600],
      },
      focus: {
        border: danger[400],
      },
      disabled: {
        background: neutral[700],
        border: neutral[700],
        color: neutral[500],
      },
    },
    [ButtonVariant.SUCCESS]: {
      background: success[400],
      color: neutral[10],
      border: success[400],
      hover: {
        background: success[500],
        border: success[500],
      },
      active: {
        background: success[600],
        border: success[600],
      },
      focus: {
        border: success[400],
      },
      disabled: {
        background: neutral[700],
        border: neutral[700],
        color: neutral[500],
      },
    },
    [ButtonVariant.SKELETON]: {
      background: neutral[700],
      color: neutral[500],
      border: neutral[600],
      hover: {
        background: neutral[700],
        border: neutral[600],
      },
      active: {
        background: neutral[700],
        border: neutral[600],
      },
      focus: {
        border: neutral[600],
      },
      disabled: {
        background: neutral[700],
        border: neutral[600],
        color: neutral[500],
      },
    },
  },

  // Анимации (те же, что и в светлой теме)
  animations: {
    transition: '200ms',
    hoverScale: 1.02,
    tapScale: 0.98,
  },

  // Настройки (те же, что и в светлой теме)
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
