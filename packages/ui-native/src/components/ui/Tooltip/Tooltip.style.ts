import styled from 'styled-components/native';
import { View, Pressable, Text } from 'react-native';
import type { Size, TooltipPosition } from '@plainerV/ui-core';

/**
 * Контейнер для триггера тултипа
 */
export const TooltipContainer = styled(View)`
  position: relative;
`;

/**
 * Триггер тултипа
 */
export const TooltipTrigger = styled(Pressable)`
  /* Стили применяются через props */
`;

/**
 * Контент тултипа
 */
export const TooltipContent = styled(View).attrs<{ position: TooltipPosition; size: Size }>(
  ({ position, size }) => {
    const getFontSize = () => {
      switch (size) {
        case Size.SM:
          return 12;
        case Size.LG:
          return 16;
        case Size.MD:
        default:
          return 14;
      }
    };

    const getPadding = () => {
      switch (size) {
        case Size.SM:
          return { paddingVertical: 6, paddingHorizontal: 10 };
        case Size.LG:
          return { paddingVertical: 6, paddingHorizontal: 10 };
        case Size.MD:
        default:
          return { paddingVertical: 6, paddingHorizontal: 10 };
      }
    };

    // Определяем трансформацию в зависимости от позиции
    const getTransform = () => {
      switch (position) {
        case TooltipPosition.TOP:
          return [{ translateX: -50 }, { translateY: -100 }];
        case TooltipPosition.BOTTOM:
          return [{ translateX: -50 }];
        case TooltipPosition.LEFT:
          return [{ translateX: -100 }, { translateY: -50 }];
        case TooltipPosition.RIGHT:
          return [{ translateY: -50 }];
        default:
          return [{ translateX: -50 }, { translateY: -50 }];
      }
    };

    return {
      style: {
        backgroundColor: '#3B82F6', // Primary/500 main
        borderRadius: 16,
        ...getPadding(),
        maxWidth: 200,
        transform: getTransform(),
      },
    };
  },
)<{ position: TooltipPosition; size: Size }>`
  /* Стили применяются через attrs */
`;
