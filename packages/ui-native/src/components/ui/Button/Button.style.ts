import styled from 'styled-components/native';
import { Pressable } from 'react-native';
import type { ButtonProps } from '@plainerV/ui-core';
import { ButtonVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';
import { getButtonSize, getButtonVariant, getButtonSettings } from '@plainerV/ui-core';

/**
 * Стилизованная кнопка для React Native
 * @param variant - вариант кнопки (PRIMARY, SECONDARY, OUTLINE, LINE, GHOST, DANGER, SUCCESS)
 * @param size - размер кнопки
 * @param disabled - состояние отключения
 * @param loading - состояние загрузки
 * @param fullWidth - полная ширина
 * @param rounded - скругленные углы
 */
export const StyledButton = styled(Pressable).attrs<ButtonProps>(({ theme, variant, size }) => {
  if (!theme?.buttons) {
    return {};
  }

  const buttonSize = getButtonSize(theme.buttons, size || Size.MD);
  const variantStyles = getButtonVariant(theme.buttons, variant || ButtonVariant.PRIMARY);
  const settings = getButtonSettings(theme.buttons);

  return {
    style: {
      minHeight: parseInt(buttonSize.minHeight) || 40,
      paddingHorizontal: parseInt(buttonSize.padding.split(' ')[1] || '16') || 16,
      paddingVertical: parseInt(buttonSize.padding.split(' ')[0] || '12') || 12,
      borderRadius: parseInt(buttonSize.borderRadius) || 8,
      fontSize: parseInt(buttonSize.fontSize) || 14,
      backgroundColor: variantStyles.background,
      borderWidth: variantStyles.border !== 'none' ? 1 : 0,
      borderColor: variantStyles.border !== 'none' ? variantStyles.border : 'transparent',
      fontFamily: settings.fontFamily,
      fontWeight: settings.fontWeight.default,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: parseInt(buttonSize.gap) || 8,
    },
  };
})<ButtonProps>`
  /* Дополнительные стили применяются через attrs */
  ${({ fullWidth }) =>
    fullWidth &&
    `
    width: 100%;
  `}

  ${({ rounded, theme }) => {
    if (!rounded || !theme?.buttons) return '';
    const buttonSize = getButtonSize(theme.buttons, Size.MD);
    return `
      border-radius: ${parseInt(buttonSize.minHeight) / 2}px;
    `;
  }}

  ${({ disabled, theme, variant }) => {
    if (!disabled || !theme?.buttons) return '';
    const variantStyles = getButtonVariant(theme.buttons, variant || ButtonVariant.PRIMARY);
    return `
      background-color: ${variantStyles.disabled.background};
      border-color: ${variantStyles.disabled.border};
    `;
  }}
`;

/**
 * Контейнер для состояния загрузки
 */
export const LoadingContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
