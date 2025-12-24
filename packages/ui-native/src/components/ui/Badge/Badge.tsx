import React, { forwardRef } from 'react';
import { Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Pressable } from 'react-native';
import { BadgeContainer } from './Badge.style';
import type { BadgeProps } from '@plainerV/ui-core';
import { BadgeVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент бейджа для React Native
 * @param children - содержимое бейджа
 * @param variant - вариант бейджа
 * @param size - размер бейджа
 * @param isDot - специальный dot размер (8x8px без текста)
 * @param rounded - скругленные углы (по умолчанию true)
 * @param onPress - обработчик нажатия
 */
export const Badge = forwardRef<any, BadgeProps>(
  (
    {
      children,
      variant = BadgeVariant.DEFAULT,
      size = Size.MD,
      isDot = false,
      rounded = true,
      onPress,
      style,
      ...props
    },
    ref,
  ) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      if (onPress) {
        scale.value = withSpring(0.95);
      }
    };

    const handlePressOut = () => {
      if (onPress) {
        scale.value = withSpring(1.05);
        setTimeout(() => {
          scale.value = withSpring(1);
        }, 100);
      }
    };

    // Функция для форматирования содержимого Badge
    const formatBadgeContent = (content: React.ReactNode): React.ReactNode => {
      if (isDot) return null;

      // Если содержимое - число больше 9, показываем "9+"
      if (typeof content === 'number' && content > 9) {
        return '9+';
      }

      // Если содержимое - строка, которая является числом больше 9
      if (typeof content === 'string') {
        const num = parseInt(content, 10);
        if (!isNaN(num) && num > 9) {
          return '9+';
        }
      }

      return content;
    };

    const getTextColor = () => {
      switch (variant || BadgeVariant.DEFAULT) {
        case BadgeVariant.DEFAULT_MAIN_INVERSION:
          return '#3B82F6'; // primary color
        case BadgeVariant.OUTLINE:
          return '#3B82F6'; // primary color
        case BadgeVariant.OUTLINE_INVERSION:
          return '#111827'; // text color
        default:
          return '#FFFFFF'; // white
      }
    };

    const badgeContent = (
      <BadgeContainer
        ref={ref}
        variant={variant}
        size={size}
        isDot={isDot}
        rounded={rounded}
        style={style}
        {...props}
      >
        {isDot ? null : (
          <Text
            style={{
              color: getTextColor(),
              fontSize: 12,
              fontWeight: '600',
            }}
          >
            {formatBadgeContent(children)}
          </Text>
        )}
      </BadgeContainer>
    );

    if (onPress) {
      return (
        <Animated.View style={animatedStyle}>
          <Pressable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            {badgeContent}
          </Pressable>
        </Animated.View>
      );
    }

    return <Animated.View style={animatedStyle}>{badgeContent}</Animated.View>;
  },
);

Badge.displayName = 'Badge';
