import styled from 'styled-components/native';
import { Text } from 'react-native';
import type { TypographyProps } from '@plainerV/ui-core';

/**
 * Стилизованная типографика
 */
export const StyledTypography = styled(Text).attrs<TypographyProps>(({ theme, variant, color, align, fontWeight, fontSize }) => {
  const getFontSize = () => {
    if (fontSize) {
      return parseInt(fontSize) || 14;
    }

    switch (variant) {
      case 'h1':
        return 30;
      case 'h2':
        return 24;
      case 'h3':
        return 20;
      case 'h4':
        return 18;
      case 'h5':
        return 16;
      case 'h6':
        return 14;
      case 'body':
      default:
        return 14;
      case 'caption':
        return 12;
      case 'overline':
        return 10;
    }
  };

  const getFontWeight = () => {
    if (fontWeight) {
      return fontWeight;
    }

    switch (variant) {
      case 'h1':
        return '700';
      case 'h2':
      case 'h3':
        return '600';
      case 'h4':
      case 'h5':
      case 'h6':
        return '500';
      case 'body':
      default:
        return '400';
      case 'caption':
      case 'overline':
        return '400';
    }
  };

  const getLineHeight = () => {
    switch (variant) {
      case 'h1':
      case 'h2':
      case 'h3':
        return getFontSize() * 1.2;
      case 'h4':
      case 'h5':
      case 'h6':
        return getFontSize() * 1.4;
      case 'body':
      default:
        return getFontSize() * 1.4;
      case 'caption':
        return getFontSize() * 1.4;
      case 'overline':
        return getFontSize() * 1.4;
    }
  };

  return {
    style: {
      fontSize: getFontSize(),
      fontWeight: getFontWeight(),
      lineHeight: getLineHeight(),
      textAlign: align || 'left',
      color: color || theme?.colors?.text || '#111827',
    },
  };
})<TypographyProps>`
  /* Дополнительные стили применяются через attrs */
`;
