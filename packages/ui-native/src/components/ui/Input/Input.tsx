import React, { forwardRef, useState } from 'react';
import { Text, TextInput as RNTextInput, View } from 'react-native';
import { StyledInput, StyledLabel, ErrorText, HelperText, InputContainer } from './Input.style';
import type { InputProps } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент поля ввода для React Native
 * @param label - метка поля
 * @param placeholder - плейсхолдер
 * @param value - значение
 * @param onChangeText - обработчик изменения текста
 * @param error - текст ошибки
 * @param helperText - вспомогательный текст
 * @param disabled - отключено ли поле
 * @param required - обязательное ли поле
 * @param size - размер поля
 * @param multiline - многострочное поле
 * @param numberOfLines - количество строк (для multiline)
 */
export const Input = forwardRef<RNTextInput, InputProps>(
  (
    {
      label,
      placeholder,
      value,
      onChangeText,
      error,
      helperText,
      disabled = false,
      required = false,
      size = Size.MD,
      multiline = false,
      numberOfLines,
      style,
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = () => {
      setIsFocused(true);
      props.onFocus?.();
    };

    const handleBlur = () => {
      setIsFocused(false);
      props.onBlur?.();
    };

    return (
      <InputContainer>
        {label && (
          <StyledLabel size={size} required={required} error={!!error}>
            {label}
            {required && <Text style={{ color: 'red' }}> *</Text>}
          </StyledLabel>
        )}
        <StyledInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A3A3A3"
          editable={!disabled}
          size={size}
          error={!!error}
          focused={isFocused}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={style}
          {...props}
        />
        {error && <ErrorText>{error}</ErrorText>}
        {helperText && !error && <HelperText>{helperText}</HelperText>}
      </InputContainer>
    );
  },
);

Input.displayName = 'Input';
