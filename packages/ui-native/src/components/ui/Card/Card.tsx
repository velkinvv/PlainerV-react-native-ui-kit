import React, { forwardRef } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Pressable } from 'react-native';
import { StyledCard } from './Card.style';
import type { CardProps } from '@plainerV/ui-core';
import { CardVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент карточки для React Native
 * @param children - содержимое карточки
 * @param variant - вариант карточки (ELEVATED, OUTLINED, FILLED)
 * @param size - размер карточки
 * @param padding - внутренние отступы
 * @param hoverable - эффект при наведении
 * @param clickable - кликабельность
 * @param fullWidth - полная ширина
 * @param onPress - обработчик нажатия
 */
export const Card = forwardRef<any, CardProps>(
  (
    {
      children,
      variant = CardVariant.ELEVATED,
      size = Size.MD,
      padding = Size.MD,
      hoverable = false,
      clickable = false,
      fullWidth = false,
      onPress,
      style,
      ...props
    },
    ref,
  ) => {
    const scale = useSharedValue(1);
    const translateY = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [
        { scale: scale.value },
        { translateY: translateY.value },
      ],
    }));

    const handlePressIn = () => {
      if (clickable || hoverable) {
        scale.value = withSpring(0.98);
        if (hoverable) {
          translateY.value = withSpring(-2);
        }
      }
    };

    const handlePressOut = () => {
      if (clickable || hoverable) {
        scale.value = withSpring(1);
        translateY.value = withSpring(0);
      }
    };

    const cardContent = (
      <StyledCard
        ref={ref}
        variant={variant}
        size={size}
        padding={padding}
        hoverable={hoverable}
        clickable={clickable}
        fullWidth={fullWidth}
        style={style}
        {...props}
      >
        {children}
      </StyledCard>
    );

    if (clickable || onPress) {
      return (
        <Animated.View style={animatedStyle}>
          <Pressable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            {cardContent}
          </Pressable>
        </Animated.View>
      );
    }

    return <Animated.View style={animatedStyle}>{cardContent}</Animated.View>;
  },
);

Card.displayName = 'Card';
