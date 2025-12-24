import React from 'react';
import { View, Text, Pressable } from 'react-native';
import {
  RadioContainer,
  RadioCircle,
  RadioDot,
  RadioLabel,
  ErrorText,
  HelperText,
} from './RadioButton.style';
import type { RadioButtonProps } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент радиокнопки для React Native
 * @param checked - выбрана ли радиокнопка
 * @param onChange - обработчик изменения
 * @param label - текстовая метка
 * @param disabled - отключить радиокнопку
 * @param size - размер радиокнопки
 * @param name - имя группы
 * @param value - значение
 * @param error - сообщение об ошибке
 * @param helperText - вспомогательный текст
 */
export const RadioButton: React.FC<RadioButtonProps> = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  size = Size.MD,
  name,
  value,
  error,
  helperText,
  style,
}) => {
  const handlePress = () => {
    if (!disabled && onChange && value) {
      onChange(value);
    }
  };

  return (
    <View style={style}>
      <RadioContainer onPress={handlePress} disabled={disabled} size={size}>
        <RadioCircle checked={checked} disabled={disabled} size={size}>
          {checked && <RadioDot checked={checked} size={size} />}
        </RadioCircle>
        {label && (
          <RadioLabel disabled={disabled} size={size}>
            {label}
          </RadioLabel>
        )}
      </RadioContainer>
      {error && <ErrorText>{error}</ErrorText>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </View>
  );
};

RadioButton.displayName = 'RadioButton';
