import styled from 'styled-components/native';
import { View } from 'react-native';
import { Platform } from 'react-native';
import type { BadgeProps } from '@plainerV/ui-core';
import { BadgeVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Контейнер бейджа для React Native
 */
export const BadgeContainer = styled(View).attrs<BadgeProps>(({ theme, variant, size, isDot }) => {
  const getSize = () => {
    if (isDot) {
      switch (size || Size.MD) {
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
    }

    switch (size || Size.MD) {
      case Size.XS:
        return 16;
      case Size.SM:
        return 20;
      case Size.MD:
      default:
        return 24;
      case Size.LG:
        return 28;
      case Size.XL:
        return 32;
    }
  };

  const getPadding = () => {
    if (isDot) return 0;
    switch (size || Size.MD) {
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

  const getBackgroundColor = () => {
    switch (variant || BadgeVariant.DEFAULT) {
      case BadgeVariant.DEFAULT:
        return theme?.colors?.danger || '#EF4444';
      case BadgeVariant.DEFAULT_MAIN:
        return theme?.colors?.primary || '#3B82F6';
      case BadgeVariant.DEFAULT_MAIN_INVERSION:
        return theme?.colors?.backgroundSecondary || '#FFFFFF';
      case BadgeVariant.DEFAULT_SUCCESS:
        return theme?.colors?.success || '#10B981';
      case BadgeVariant.DISABLE:
        return theme?.colors?.border || '#D4D4D4';
      case BadgeVariant.OUTLINE:
        return 'transparent';
      case BadgeVariant.OUTLINE_INVERSION:
        return 'transparent';
      case BadgeVariant.PRIMARY:
        return theme?.colors?.primary || '#3B82F6';
      case BadgeVariant.SECONDARY:
        return theme?.colors?.secondary || '#737373';
      case BadgeVariant.SUCCESS:
        return theme?.colors?.success || '#10B981';
      case BadgeVariant.WARNING:
        return theme?.colors?.warning || '#F59E0B';
      case BadgeVariant.DANGER:
        return theme?.colors?.danger || '#EF4444';
      default:
        return theme?.colors?.danger || '#EF4444';
    }
  };

  const getTextColor = () => {
    switch (variant || BadgeVariant.DEFAULT) {
      case BadgeVariant.DEFAULT_MAIN_INVERSION:
        return theme?.colors?.primary || '#3B82F6';
      case BadgeVariant.OUTLINE:
        return theme?.colors?.primary || '#3B82F6';
      case BadgeVariant.OUTLINE_INVERSION:
        return theme?.colors?.text || '#111827';
      default:
        return '#FFFFFF';
    }
  };

  const getBorderColor = () => {
    if (variant === BadgeVariant.OUTLINE || variant === BadgeVariant.OUTLINE_INVERSION) {
      return getTextColor();
    }
    return 'transparent';
  };

  const sizeValue = getSize();

  return {
    style: {
      width: sizeValue,
      height: sizeValue,
      minWidth: isDot ? sizeValue : undefined,
      minHeight: sizeValue,
      paddingHorizontal: isDot ? 0 : getPadding(),
      paddingVertical: isDot ? 0 : getPadding() / 2,
      borderRadius: sizeValue / 2, // Всегда круглый
      backgroundColor: getBackgroundColor(),
      borderWidth: variant === BadgeVariant.OUTLINE || variant === BadgeVariant.OUTLINE_INVERSION ? 1 : 0,
      borderColor: getBorderColor(),
      alignItems: 'center',
      justifyContent: 'center',
    },
  };
})<BadgeProps>`
  /* Дополнительные стили применяются через attrs */
`;
