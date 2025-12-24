import React from 'react';
import { DividerContainer } from './Divider.style';
import type { DividerProps } from '@plainerV/ui-core';
import { DividerOrientation } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Получает размер разделителя в пикселях
 */
const getDividerSize = (size: Size): number => {
  switch (size) {
    case Size.XS:
      return 1;
    case Size.SM:
      return 2;
    case Size.MD:
    default:
      return 1;
    case Size.LG:
      return 2;
    case Size.XL:
      return 3;
  }
};

/**
 * Компонент разделителя для React Native
 * @param orientation - ориентация разделителя (HORIZONTAL, VERTICAL)
 * @param size - размер разделителя
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = DividerOrientation.HORIZONTAL,
  size = Size.MD,
  style,
}) => {
  return (
    <DividerContainer
      orientation={orientation}
      size={size}
      dividerSize={getDividerSize(size)}
      style={style}
    />
  );
};

Divider.displayName = 'Divider';
