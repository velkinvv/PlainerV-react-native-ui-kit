import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { CheckboxContainer, CheckboxBox, CheckIcon, CheckboxLabel, ErrorText } from './Checkbox.style';
import type { CheckboxProps } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент чекбокса для React Native
 * @param checked - отмечен ли чекбокс
 * @param onChange - обработчик изменения
 * @param label - текстовая метка
 * @param disabled - отключить чекбокс
 * @param size - размер чекбокса
 * @param error - сообщение об ошибке
 */
export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  size = Size.MD,
  error,
  style,
}) => {
  const handlePress = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <View style={style}>
      <CheckboxContainer onPress={handlePress} disabled={disabled} size={size}>
        <CheckboxBox checked={checked} disabled={disabled} size={size}>
          {checked && (
            <CheckIcon checked={checked} size={size}>
              <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }}>✓</Text>
            </CheckIcon>
          )}
        </CheckboxBox>
        {label && (
          <CheckboxLabel disabled={disabled} size={size}>
            {label}
          </CheckboxLabel>
        )}
      </CheckboxContainer>
      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
};

Checkbox.displayName = 'Checkbox';
