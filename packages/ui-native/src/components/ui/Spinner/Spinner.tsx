import React, { useMemo } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { SpinnerContainer, SpinnerWrapper, SpinnerLabel, SpinnerDots, SpinnerBars } from './Spinner.style';
import type { SpinnerProps } from '@plainerV/ui-core';
import { SpinnerVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Валидирует и нормализует пропсы
 */
const validateProps = (props: SpinnerProps): SpinnerProps => {
  const { speed = 1, thickness = 2 } = props;

  return {
    ...props,
    speed: Math.max(0.1, Math.min(5, speed || 1)),
    thickness: Math.max(1, Math.min(10, thickness || 2)),
  };
};

/**
 * Компонент спиннера для React Native
 * @param size - размер спиннера
 * @param color - цвет спиннера
 * @param variant - вариант спиннера (CIRCLE, DOTS, BARS, PULSE)
 * @param speed - скорость анимации
 * @param thickness - толщина границы (для CIRCLE)
 * @param label - текст рядом со спиннером
 * @param labelPosition - позиция текста
 * @param centered - центрировать спиннер
 */
export const Spinner: React.FC<SpinnerProps> = ({
  size = Size.MD,
  color = '#68d5f8',
  variant = SpinnerVariant.CIRCLE,
  speed = 1,
  thickness = 2,
  label,
  labelPosition = 'bottom',
  centered = false,
  ariaLabel,
  style,
}) => {
  // Валидация и нормализация пропсов
  const validatedProps = useMemo(
    () =>
      validateProps({
        speed,
        thickness,
      }),
    [speed, thickness],
  );

  // Рендерим спиннер в зависимости от варианта
  const renderSpinner = () => {
    switch (variant) {
      case SpinnerVariant.DOTS:
        return (
          <SpinnerDots size={size} color={color} speed={validatedProps.speed} style={style}>
            <Dot delay={0} color={color} speed={validatedProps.speed} />
            <Dot delay={0.2} color={color} speed={validatedProps.speed} />
            <Dot delay={0.4} color={color} speed={validatedProps.speed} />
          </SpinnerDots>
        );

      case SpinnerVariant.BARS:
        return (
          <SpinnerBars size={size} color={color} speed={validatedProps.speed} style={style}>
            <Bar delay={0} color={color} speed={validatedProps.speed} />
            <Bar delay={0.2} color={color} speed={validatedProps.speed} />
            <Bar delay={0.4} color={color} speed={validatedProps.speed} />
          </SpinnerBars>
        );

      case SpinnerVariant.PULSE:
        return <PulseSpinner size={size} color={color} speed={validatedProps.speed} style={style} />;

      case SpinnerVariant.CIRCLE:
      default:
        return (
          <SpinnerContainer size={size} style={style}>
            <ActivityIndicator size={getActivityIndicatorSize(size)} color={color} />
          </SpinnerContainer>
        );
    }
  };

  const spinner = renderSpinner();

  // Если есть label, оборачиваем в контейнер
  if (label) {
    return (
      <SpinnerWrapper centered={centered} labelPosition={labelPosition} style={style}>
        {labelPosition === 'top' && <SpinnerLabel position={labelPosition}>{label}</SpinnerLabel>}
        {labelPosition === 'left' && <SpinnerLabel position={labelPosition}>{label}</SpinnerLabel>}
        {spinner}
        {labelPosition === 'right' && <SpinnerLabel position={labelPosition}>{label}</SpinnerLabel>}
        {labelPosition === 'bottom' && <SpinnerLabel position={labelPosition}>{label}</SpinnerLabel>}
      </SpinnerWrapper>
    );
  }

  // Если нужно центрировать, оборачиваем в контейнер
  if (centered) {
    return (
      <SpinnerWrapper centered={centered} style={style}>
        {spinner}
      </SpinnerWrapper>
    );
  }

  return spinner;
};

/**
 * Получает размер для ActivityIndicator
 */
const getActivityIndicatorSize = (size: Size): 'small' | 'large' => {
  switch (size) {
    case Size.XS:
    case Size.SM:
      return 'small';
    case Size.MD:
    case Size.LG:
    case Size.XL:
    default:
      return 'large';
  }
};

/**
 * Компонент точки для DOTS варианта
 */
const Dot: React.FC<{ delay: number; color: string; speed: number }> = ({ delay, color, speed }) => {
  const opacity = useSharedValue(0.3);
  const scale = useSharedValue(0.8);

  React.useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, {
        duration: (1000 / speed) * 0.6,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
    scale.value = withRepeat(
      withTiming(1.2, {
        duration: (1000 / speed) * 0.6,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
  }, [speed]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: color,
          marginHorizontal: 4,
        },
        animatedStyle,
      ]}
    />
  );
};

/**
 * Компонент полосы для BARS варианта
 */
const Bar: React.FC<{ delay: number; color: string; speed: number }> = ({ delay, color, speed }) => {
  const scaleY = useSharedValue(0.5);

  React.useEffect(() => {
    scaleY.value = withRepeat(
      withTiming(1, {
        duration: (1000 / speed) * 0.8,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
  }, [speed]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: scaleY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: 4,
          height: 24,
          backgroundColor: color,
          marginHorizontal: 2,
          borderRadius: 2,
        },
        animatedStyle,
      ]}
    />
  );
};

/**
 * Компонент пульсирующего спиннера
 */
const PulseSpinner: React.FC<{ size: Size; color: string; speed: number; style?: any }> = ({
  size,
  color,
  speed,
  style,
}) => {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0.5);

  React.useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.2, {
        duration: 1000 / speed,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
    opacity.value = withRepeat(
      withTiming(1, {
        duration: 1000 / speed,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
  }, [speed]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const getSize = () => {
    switch (size) {
      case Size.XS:
        return 16;
      case Size.SM:
        return 24;
      case Size.MD:
      default:
        return 32;
      case Size.LG:
        return 40;
      case Size.XL:
        return 48;
    }
  };

  return (
    <Animated.View
      style={[
        {
          width: getSize(),
          height: getSize(),
          borderRadius: getSize() / 2,
          backgroundColor: color,
        },
        animatedStyle,
        style,
      ]}
    />
  );
};

Spinner.displayName = 'Spinner';
