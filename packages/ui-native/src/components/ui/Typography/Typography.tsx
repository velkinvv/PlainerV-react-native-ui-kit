import React from 'react';
import { Text } from 'react-native';
import { StyledTypography } from './Typography.style';
import type { TypographyProps } from '@plainerV/ui-core';

/**
 * Компонент типографики для React Native
 * @param variant - вариант типографики (h1, h2, h3, h4, h5, h6, body, caption, etc.)
 * @param color - цвет текста
 * @param align - выравнивание текста
 * @param fontWeight - вес шрифта
 * @param fontSize - размер шрифта
 * @param children - содержимое
 */
export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color,
  align = 'left',
  fontWeight,
  fontSize,
  children,
  style,
  ...props
}) => {
  return (
    <StyledTypography
      variant={variant}
      color={color}
      align={align}
      fontWeight={fontWeight}
      fontSize={fontSize}
      style={style}
      {...props}
    >
      {children}
    </StyledTypography>
  );
};

Typography.displayName = 'Typography';
