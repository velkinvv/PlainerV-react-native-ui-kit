import React from 'react';
import { View } from 'react-native';
import { RadioButton } from '../RadioButton';
import { RadioGroupContainer } from './RadioGroup.style';
import type { RadioGroupProps } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент группы радиокнопок для React Native
 * @param options - опции для выбора
 * @param value - выбранное значение
 * @param onChange - обработчик изменения
 * @param name - имя группы
 * @param disabled - отключить всю группу
 * @param size - размер
 * @param error - сообщение об ошибке
 * @param helperText - вспомогательный текст
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onChange,
  name,
  disabled = false,
  size = Size.MD,
  error,
  helperText,
  style,
}) => {
  const handleChange = (optionValue: string) => {
    if (!disabled && onChange) {
      onChange(optionValue);
    }
  };

  return (
    <RadioGroupContainer style={style}>
      {options.map((option, index) => (
        <RadioButton
          key={option.value}
          checked={value === option.value}
          onChange={handleChange}
          label={option.label}
          disabled={disabled || option.disabled}
          size={size}
          name={name || `radio-group-${index}`}
          value={option.value}
          error={index === 0 ? error : undefined}
          helperText={index === 0 ? helperText : undefined}
        />
      ))}
    </RadioGroupContainer>
  );
};

RadioGroup.displayName = 'RadioGroup';
