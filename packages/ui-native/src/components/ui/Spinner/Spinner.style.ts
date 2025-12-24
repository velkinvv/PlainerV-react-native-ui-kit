import styled from 'styled-components/native';
import { View, Text } from 'react-native';
import type { SpinnerProps } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Контейнер спиннера
 */
export const SpinnerContainer = styled(View)<{ size: Size }>`
  align-items: center;
  justify-content: center;
`;

/**
 * Обертка спиннера с label
 */
export const SpinnerWrapper = styled(View)<{ centered?: boolean; labelPosition?: string }>`
  ${({ centered, labelPosition }) => {
    if (centered) {
      return `
        align-items: center;
        justify-content: center;
      `;
    }
    if (labelPosition === 'left' || labelPosition === 'right') {
      return `
        flex-direction: row;
        align-items: center;
      `;
    }
    return `
      flex-direction: column;
      align-items: center;
    `;
  }}
`;

/**
 * Метка спиннера
 */
export const SpinnerLabel = styled(Text)<{ position?: string }>`
  font-size: 14px;
  color: ${({ theme }) => theme?.colors?.text || '#111827'};
  margin: ${({ position }) => {
    switch (position) {
      case 'top':
        return '0 0 8px 0';
      case 'bottom':
        return '8px 0 0 0';
      case 'left':
        return '0 8px 0 0';
      case 'right':
        return '0 0 0 8px';
      default:
        return '8px 0 0 0';
    }
  }};
`;

/**
 * Контейнер для DOTS варианта
 */
export const SpinnerDots = styled(View)<{ size: Size; color: string; speed: number }>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

/**
 * Контейнер для BARS варианта
 */
export const SpinnerBars = styled(View)<{ size: Size; color: string; speed: number }>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;
