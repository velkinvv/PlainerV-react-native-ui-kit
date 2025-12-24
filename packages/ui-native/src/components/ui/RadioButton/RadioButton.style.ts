import styled from 'styled-components/native';
import { View, Text, Pressable } from 'react-native';
import type { Size } from '@plainerV/ui-core';

/**
 * Контейнер радиокнопки
 */
export const RadioContainer = styled(Pressable).attrs<{ size: Size; disabled?: boolean }>(
  ({ theme, size, disabled }) => {
    return {
      style: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        opacity: disabled ? 0.5 : 1,
      },
    };
  },
)<{ size: Size; disabled?: boolean }>`
  /* Стили применяются через attrs */
`;

/**
 * Круг радиокнопки
 */
export const RadioCircle = styled(View).attrs<{ checked: boolean; disabled?: boolean; size: Size }>(
  ({ theme, checked, disabled, size }) => {
    const getSize = () => {
      switch (size) {
        case Size.XS:
          return 16;
        case Size.SM:
          return 18;
        case Size.MD:
        default:
          return 20;
        case Size.LG:
          return 22;
        case Size.XL:
          return 24;
      }
    };

    const sizeValue = getSize();

    return {
      style: {
        width: sizeValue,
        height: sizeValue,
        borderRadius: sizeValue / 2,
        borderWidth: 2,
        borderColor: checked
          ? theme?.colors?.primary || '#3B82F6'
          : theme?.colors?.border || '#D1D5DB',
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      },
    };
  },
)<{ checked: boolean; disabled?: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Точка радиокнопки
 */
export const RadioDot = styled(View).attrs<{ checked: boolean; size: Size }>(({ size }) => {
  const getSize = () => {
    switch (size) {
      case Size.XS:
        return 8;
      case Size.SM:
        return 10;
      case Size.MD:
      default:
        return 12;
      case Size.LG:
        return 14;
      case Size.XL:
        return 16;
    }
  };

  return {
    style: {
      width: getSize(),
      height: getSize(),
      borderRadius: getSize() / 2,
      backgroundColor: '#3B82F6',
    },
  };
})<{ checked: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Метка радиокнопки
 */
export const RadioLabel = styled(Text).attrs<{ disabled?: boolean; size: Size }>(
  ({ theme, disabled, size }) => {
    const getFontSize = () => {
      switch (size) {
        case Size.XS:
          return 12;
        case Size.SM:
          return 13;
        case Size.MD:
        default:
          return 14;
        case Size.LG:
          return 15;
        case Size.XL:
          return 16;
      }
    };

    return {
      style: {
        fontSize: getFontSize(),
        color: disabled
          ? theme?.colors?.textSecondary || '#9CA3AF'
          : theme?.colors?.text || '#111827',
      },
    };
  },
)<{ disabled?: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Текст ошибки
 */
export const ErrorText = styled(Text)`
  font-size: 12px;
  color: ${({ theme }) => theme?.colors?.danger || '#EF4444'};
  margin-top: 4px;
  margin-left: 28px;
`;

/**
 * Вспомогательный текст
 */
export const HelperText = styled(Text)`
  font-size: 12px;
  color: ${({ theme }) => theme?.colors?.textSecondary || '#6B7280'};
  margin-top: 4px;
  margin-left: 28px;
`;
