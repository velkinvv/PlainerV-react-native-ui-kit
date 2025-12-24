import styled from 'styled-components/native';
import { TextInput, Text, View } from 'react-native';
import { Size } from '@plainerV/ui-core';

/**
 * Контейнер для поля ввода
 */
export const InputContainer = styled.View`
  width: 100%;
  margin-bottom: 16px;
`;

/**
 * Метка поля ввода
 */
export const StyledLabel = styled(Text)<{ size: Size; required?: boolean; error?: boolean }>`
  font-size: ${({ size }) => {
    switch (size) {
      case Size.XS:
        return '12px';
      case Size.SM:
        return '13px';
      case Size.MD:
      default:
        return '14px';
      case Size.LG:
        return '15px';
      case Size.XL:
        return '16px';
    }
  }};
  font-weight: 500;
  margin-bottom: 8px;
  color: ${({ theme, error }) => {
    if (error) {
      return theme?.colors?.danger || '#EF4444';
    }
    return theme?.colors?.text || '#111827';
  }};
`;

/**
 * Стилизованное поле ввода
 */
export const StyledInput = styled(TextInput).attrs<{
  size: Size;
  error?: boolean;
  focused?: boolean;
}>(({ theme, size, error, focused }) => {
  const getHeight = () => {
    switch (size) {
      case Size.XS:
        return 32;
      case Size.SM:
        return 36;
      case Size.MD:
      default:
        return 40;
      case Size.LG:
        return 44;
      case Size.XL:
        return 48;
    }
  };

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

  const getPadding = () => {
    switch (size) {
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
  };

  return {
    style: {
      height: getHeight(),
      fontSize: getFontSize(),
      paddingHorizontal: getPadding(),
      paddingVertical: getPadding() / 2,
      borderRadius: 8,
      backgroundColor: theme?.colors?.input || theme?.colors?.backgroundSecondary || '#FFFFFF',
      borderWidth: 1,
      borderColor: error
        ? theme?.colors?.danger || '#EF4444'
        : focused
          ? theme?.colors?.primary || '#3B82F6'
          : theme?.colors?.border || '#E5E7EB',
      color: theme?.colors?.text || '#111827',
    },
  };
})<{
  size: Size;
  error?: boolean;
  focused?: boolean;
}>`
  /* Дополнительные стили применяются через attrs */
`;

/**
 * Текст ошибки
 */
export const ErrorText = styled(Text)`
  font-size: 12px;
  color: ${({ theme }) => theme?.colors?.danger || '#EF4444'};
  margin-top: 4px;
`;

/**
 * Вспомогательный текст
 */
export const HelperText = styled(Text)`
  font-size: 12px;
  color: ${({ theme }) => theme?.colors?.textSecondary || '#6B7280'};
  margin-top: 4px;
`;
