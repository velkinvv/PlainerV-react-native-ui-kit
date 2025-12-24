import styled from 'styled-components/native';
import { View, Text } from 'react-native';
import type { Size } from '@plainerV/ui-core';

/**
 * Контейнер прогресса
 */
export const ProgressContainer = styled(View)`
  width: 100%;
`;

/**
 * Трек линейного прогресса
 */
export const LinearTrack = styled(View).attrs<{ size: Size; trackColor: string }>(
  ({ size, trackColor }) => {
    const getHeight = () => {
      switch (size) {
        case Size.XS:
          return 4;
        case Size.SM:
          return 6;
        case Size.MD:
        default:
          return 8;
        case Size.LG:
          return 10;
        case Size.XL:
          return 12;
      }
    };

    return {
      style: {
        width: '100%',
        height: getHeight(),
        backgroundColor: trackColor,
        borderRadius: getHeight() / 2,
        overflow: 'hidden',
      },
    };
  },
)<{ size: Size; trackColor: string }>`
  /* Стили применяются через attrs */
`;

/**
 * Заливка линейного прогресса
 */
export const LinearFill = styled(View).attrs<{ size: Size; progressColor: string }>(
  ({ size, progressColor }) => {
    const getHeight = () => {
      switch (size) {
        case Size.XS:
          return 4;
        case Size.SM:
          return 6;
        case Size.MD:
        default:
          return 8;
        case Size.LG:
          return 10;
        case Size.XL:
          return 12;
      }
    };

    return {
      style: {
        height: '100%',
        backgroundColor: progressColor,
        borderRadius: getHeight() / 2,
      },
    };
  },
)<{ size: Size; progressColor: string }>`
  /* Стили применяются через attrs */
`;

/**
 * Контейнер кругового прогресса
 */
export const CircularContainer = styled(View).attrs<{ size: number }>(({ size }) => {
  return {
    style: {
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
  };
})<{ size: number }>`
  /* Стили применяются через attrs */
`;

/**
 * Трек кругового прогресса
 */
export const CircularTrack = styled(View).attrs<{ size: number }>(({ size }) => {
  return {
    style: {
      width: size,
      height: size,
      borderRadius: size / 2,
      borderWidth: 4,
      borderColor: '#E5E7EB',
      position: 'absolute',
    },
  };
})<{ size: number }>`
  /* Стили применяются через attrs */
`;

/**
 * Заливка кругового прогресса (упрощенная версия)
 * Примечание: Для полноценного кругового прогресса рекомендуется использовать react-native-svg
 */
export const CircularFill = styled(View).attrs<{
  size: number;
  radius: number;
  value: number;
  color: string;
}>(({ size, value, color }) => {
  // Упрощенная версия: показываем прогресс через частичную заливку
  // Для полноценного кругового прогресса нужен react-native-svg
  return {
    style: {
      width: size,
      height: size,
      borderRadius: size / 2,
      borderWidth: 4,
      borderColor: color,
      borderTopColor: value > 25 ? color : '#E5E7EB',
      borderRightColor: value > 50 ? color : '#E5E7EB',
      borderBottomColor: value > 75 ? color : '#E5E7EB',
      position: 'absolute',
      transform: [{ rotate: '-90deg' }],
    },
  };
})<{ size: number; radius: number; value: number; color: string }>`
  /* Стили применяются через attrs */
`;

/**
 * Метка прогресса
 */
export const ProgressLabel = styled(Text).attrs<{ size: Size }>(({ size }) => {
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
      color: '#111827',
      fontWeight: '500',
    },
  };
})<{ size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Значение прогресса
 */
export const ProgressValue = styled(Text).attrs<{ size: Size }>(({ size }) => {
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
      color: '#6B7280',
      fontWeight: '500',
    },
  };
})<{ size: Size }>`
  /* Стили применяются через attrs */
`;
