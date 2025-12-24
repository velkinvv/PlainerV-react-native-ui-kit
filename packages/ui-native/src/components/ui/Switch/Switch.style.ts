import styled from 'styled-components/native';
import { View, Text, Pressable } from 'react-native';
import type { Size } from '@plainerV/ui-core';

/**
 * Контейнер переключателя
 */
export const SwitchContainer = styled(Pressable).attrs<{ size: Size; disabled?: boolean }>(
  ({ theme, size, disabled }) => {
    return {
      style: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        opacity: disabled ? 0.5 : 1,
      },
    };
  },
)<{ size: Size; disabled?: boolean }>`
  /* Стили применяются через attrs */
`;

/**
 * Трек переключателя
 */
export const SwitchTrack = styled(View).attrs<{ checked: boolean; disabled?: boolean; size: Size }>(
  ({ theme, checked, disabled, size }) => {
    const getWidth = () => {
      switch (size) {
        case Size.XS:
          return 36;
        case Size.SM:
          return 40;
        case Size.MD:
        default:
          return 44;
        case Size.LG:
          return 48;
        case Size.XL:
          return 52;
      }
    };

    const getHeight = () => {
      switch (size) {
        case Size.XS:
          return 20;
        case Size.SM:
          return 22;
        case Size.MD:
        default:
          return 24;
        case Size.LG:
          return 26;
        case Size.XL:
          return 28;
      }
    };

    const width = getWidth();
    const height = getHeight();

    return {
      style: {
        width,
        height,
        borderRadius: height / 2,
        backgroundColor: checked
          ? theme?.colors?.primary || '#3B82F6'
          : theme?.colors?.border || '#D1D5DB',
        padding: 2,
        justifyContent: 'center',
      },
    };
  },
)<{ checked: boolean; disabled?: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Ползунок переключателя
 */
export const SwitchThumb = styled(View).attrs<{ checked: boolean; disabled?: boolean; size: Size }>(
  ({ size }) => {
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
        backgroundColor: '#FFFFFF',
      },
    };
  },
)<{ checked: boolean; disabled?: boolean; size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Метка переключателя
 */
export const SwitchLabel = styled(Text).attrs<{ disabled?: boolean; size: Size }>(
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
  margin-left: 56px;
`;
