import React, { forwardRef } from 'react';
import { Text, ActivityIndicator } from 'react-native';
import { clsx } from 'clsx';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Pressable } from 'react-native';
import { StyledButton, LoadingContainer } from './Button.style';
import type { ButtonProps } from '@plainerV/ui-core';
import { ButtonVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';
import { useTheme } from 'styled-components';
import { getButtonAnimations } from '@plainerV/ui-core';

/**
 * Компонент кнопки для React Native
 * @param children - содержимое кнопки
 * @param variant - вариант кнопки (PRIMARY, SECONDARY, OUTLINE, LINE, GHOST, DANGER, SUCCESS)
 * @param size - размер кнопки (XS, SM, MD, LG, XL)
 * @param disabled - отключена ли кнопка
 * @param loading - состояние загрузки
 * @param fullWidth - полная ширина
 * @param rounded - скругленные углы
 * @param iconStart - иконка в начале
 * @param iconEnd - иконка в конце
 * @param onPress - обработчик нажатия
 * @param className - дополнительный класс (для совместимости)
 * @param style - дополнительные стили
 */
export const Button = forwardRef<any, ButtonProps>(
  (
    {
      children,
      variant = ButtonVariant.PRIMARY,
      size = Size.MD,
      disabled = false,
      loading = false,
      fullWidth = false,
      rounded = false,
      iconStart,
      iconEnd,
      onPress,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const theme = useTheme();
    const animations = getButtonAnimations(theme?.buttons);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      if (!disabled && !loading && animations) {
        scale.value = withSpring(animations.tapScale || 0.95);
      }
    };

    const handlePressOut = () => {
      if (!disabled && !loading && animations) {
        scale.value = withSpring(animations.hoverScale || 1.05);
        setTimeout(() => {
          scale.value = withSpring(1);
        }, 100);
      }
    };

    const renderContent = () => {
      if (loading) {
        return (
          <LoadingContainer>
            <ActivityIndicator size="small" color={theme?.colors?.text || '#000'} />
            <Text style={{ marginLeft: 8, color: theme?.colors?.text || '#000' }}>
              Загрузка...
            </Text>
          </LoadingContainer>
        );
      }

      // Если есть только иконки без текста
      if ((iconStart || iconEnd) && !children) {
        return (
          <>
            {iconStart}
            {iconEnd}
          </>
        );
      }

      // Если есть иконки с текстом
      if ((iconStart || iconEnd) && children) {
        return (
          <>
            {iconStart}
            {children}
            {iconEnd}
          </>
        );
      }

      // Только текст
      return children;
    };

    return (
      <Animated.View style={animatedStyle}>
        <StyledButton
          ref={ref}
          variant={variant}
          size={size}
          disabled={disabled || loading}
          loading={loading}
          fullWidth={fullWidth}
          rounded={rounded}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={style}
          {...props}
        >
          {renderContent()}
        </StyledButton>
      </Animated.View>
    );
  },
);

Button.displayName = 'Button';
