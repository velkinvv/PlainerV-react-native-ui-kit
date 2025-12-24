import styled from 'styled-components/native';
import { View } from 'react-native';
import type { DividerProps } from '@plainerV/ui-core';
import { DividerOrientation } from '@plainerV/ui-core';

/**
 * Контейнер разделителя
 */
export const DividerContainer = styled(View).attrs<DividerProps & { dividerSize: number }>(
  ({ theme, orientation, dividerSize }) => {
    const isHorizontal = orientation === DividerOrientation.HORIZONTAL;

    return {
      style: {
        backgroundColor: theme?.colors?.border || '#E5E7EB',
        width: isHorizontal ? '100%' : dividerSize,
        height: isHorizontal ? dividerSize : '100%',
      },
    };
  },
)<DividerProps & { dividerSize: number }>`
  /* Стили применяются через attrs */
`;
