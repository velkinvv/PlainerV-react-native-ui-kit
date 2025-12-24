import styled from 'styled-components/native';
import { View } from 'react-native';
import { Platform } from 'react-native';
import type { CardProps } from '@plainerV/ui-core';
import { CardVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Стилизованная карточка для React Native
 */
export const StyledCard = styled(View).attrs<CardProps>(({ theme, variant, size, padding }) => {
  const getPadding = () => {
    switch (padding || Size.MD) {
      case Size.XS:
        return 8;
      case Size.SM:
        return 12;
      case Size.MD:
      default:
        return 16;
      case Size.LG:
        return 20;
      case Size.XL:
        return 24;
    }
  };

  const getBorderRadius = () => {
    switch (size || Size.MD) {
      case Size.XS:
        return 4;
      case Size.SM:
        return 6;
      case Size.MD:
      default:
        return 8;
      case Size.LG:
        return 12;
      case Size.XL:
        return 16;
    }
  };

  const getElevation = () => {
    if (Platform.OS === 'android') {
      return variant === CardVariant.ELEVATED ? 4 : 0;
    }
    return 0;
  };

  const getShadow = () => {
    if (Platform.OS === 'ios') {
      if (variant === CardVariant.ELEVATED) {
        return {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        };
      }
    }
    return {};
  };

  const getBackgroundColor = () => {
    return theme?.colors?.card || theme?.colors?.backgroundSecondary || '#FFFFFF';
  };

  const getBorderColor = () => {
    if (variant === CardVariant.OUTLINED) {
      return theme?.colors?.border || '#E5E7EB';
    }
    return 'transparent';
  };

  return {
    style: {
      padding: getPadding(),
      borderRadius: getBorderRadius(),
      backgroundColor: getBackgroundColor(),
      borderWidth: variant === CardVariant.OUTLINED ? 1 : 0,
      borderColor: getBorderColor(),
      elevation: getElevation(),
      ...getShadow(),
    },
  };
})<CardProps>`
  ${({ fullWidth }) =>
    fullWidth &&
    `
    width: 100%;
  `}
`;
