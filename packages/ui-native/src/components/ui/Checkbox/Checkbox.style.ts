import styled from 'styled-components/native';
import { View, Text, Pressable } from 'react-native';
import type { Size } from '@plainerV/ui-core';

/**
 * Контейнер чекбокса
 */
export const CheckboxContainer = styled(Pressable).attrs<{ size: Size; disabled?: boolean }>(
  ({ theme, size, disabled }) => {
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
 * Квадрат чекбокса
 */
export const CheckboxBox = styled(View).attrs<{ checked: boolean; disabled?: boolean; size: Size }>(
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
        borderRadius: 4,
        borderWidth: 2,
        borderColor: checked
          ? theme?.colors?.primary || '#3B82F6'
          : theme?.colors?.border || '#D1D5DB',
        backgroundColor: checked
          ? theme?.colors?.primary || '#3B82F6'
          : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      },
    };
  },
)<{ checked: boolean; disabled?: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Иконка галочки
 */
export const CheckIcon = styled(View).attrs<{ checked: boolean; size: Size }>(({ size }) => {
  const getSize = () => {
    switch (size) {
      case Size.XS:
        return 10;
      case Size.SM:
        return 12;
      case Size.MD:
      default:
        return 14;
      case Size.LG:
        return 16;
      case Size.XL:
        return 18;
      }
    };

    return {
      style: {
        width: getSize(),
        height: getSize(),
        alignItems: 'center',
        justifyContent: 'center',
      },
    };
  },
)<{ checked: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Метка чекбокса
 */
export const CheckboxLabel = styled(Text).attrs<{ disabled?: boolean; size: Size }>(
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
