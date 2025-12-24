import styled from 'styled-components/native';
import { View, Text, Pressable } from 'react-native';
import type { Size } from '@plainerV/ui-core';

/**
 * Контейнер Dropdown
 */
export const DropdownContainer = styled(View)`
  width: 100%;
`;

/**
 * Элемент списка Dropdown
 */
export const DropdownItem = styled(Pressable).attrs<{ size: Size; selected?: boolean }>(
  ({ theme, size, selected }) => {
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
        flexDirection: 'row',
        alignItems: 'center',
        padding: getPadding(),
        backgroundColor: selected
          ? theme?.colors?.primary || '#3B82F6'
          : 'transparent',
        borderRadius: 8,
        marginVertical: 2,
      },
    };
  },
)<{ size: Size; selected?: boolean; disabled?: boolean }>`
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
`;

/**
 * Текст элемента списка
 */
export const DropdownItemText = styled(Text)<{ selected?: boolean; disabled?: boolean }>`
  flex: 1;
  font-size: 14px;
  color: ${({ theme, selected, disabled }) => {
    if (disabled) {
      return theme?.colors?.textSecondary || '#9CA3AF';
    }
    if (selected) {
      return '#FFFFFF';
    }
    return theme?.colors?.text || '#111827';
  }};
`;

/**
 * Иконка элемента списка
 */
export const DropdownItemIcon = styled(View)`
  margin-right: 12px;
  align-items: center;
  justify-content: center;
`;

/**
 * Контейнер поиска
 */
export const DropdownSearchContainer = styled(View)`
  margin-bottom: 16px;
`;
