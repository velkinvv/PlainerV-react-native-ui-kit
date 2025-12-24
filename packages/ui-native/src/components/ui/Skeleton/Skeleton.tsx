import React, { useMemo, useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { SkeletonWrapper, SkeletonGroup } from './Skeleton.style';
import type { SkeletonProps } from '@plainerV/ui-core';
import { SkeletonVariant, SkeletonGroupDirection } from '@plainerV/ui-core';

/**
 * Преобразует значение размера в число
 */
const getSizeValue = (value?: number | string, fallback?: number): number => {
  if (typeof value === 'number') {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? fallback || 0 : parsed;
  }
  return fallback || 0;
};

/**
 * Получает предустановленные размеры для вариантов
 */
const getVariantDimensions = (
  variant?: SkeletonVariant,
): { width?: number; height?: number; shape?: 'rect' | 'circle' } => {
  switch (variant) {
    case SkeletonVariant.TEXT:
      return { width: undefined, height: 16, shape: 'rect' };
    case SkeletonVariant.AVATAR:
      return { width: 48, height: 48, shape: 'circle' };
    case SkeletonVariant.BUTTON:
      return { width: 120, height: 40, shape: 'rect' };
    default:
      return {};
  }
};

/**
 * Валидирует и нормализует пропсы
 */
const validateProps = (props: SkeletonProps): SkeletonProps => {
  const { count = 1, gap = 8, animationSpeed = 1.5 } = props;

  return {
    ...props,
    count: Math.max(1, Math.floor(count || 1)),
    gap: Math.max(0, gap || 0),
    animationSpeed: Math.max(0.1, Math.min(5, animationSpeed || 1.5)),
  };
};

/**
 * Компонент скелетона для React Native
 */
export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  shape = 'rect',
  animated = true,
  animationSpeed = 1.5,
  count = 1,
  inline = false,
  gap = 8,
  direction = SkeletonGroupDirection.COLUMN,
  variant,
  borderRadius,
  ariaLabel,
  style,
}) => {
  // Валидация и нормализация пропсов
  const validatedProps = useMemo(
    () =>
      validateProps({
        count,
        gap,
        animationSpeed,
      }),
    [count, gap, animationSpeed],
  );

  // Получаем размеры из варианта, если указан
  const variantDims = useMemo(() => getVariantDimensions(variant), [variant]);

  // Вычисляем финальные размеры
  const finalWidth = useMemo(
    () => width || variantDims.width,
    [width, variantDims.width],
  );

  const finalHeight = useMemo(
    () => height || variantDims.height || 16,
    [height, variantDims.height],
  );

  const finalShape = useMemo(() => variantDims.shape || shape, [variantDims.shape, shape]);

  // Вычисляем border-radius
  const finalBorderRadius = useMemo(() => {
    if (borderRadius !== undefined) {
      return getSizeValue(borderRadius, 0);
    }
    return finalShape === 'circle' ? (finalHeight || 16) / 2 : 12;
  }, [borderRadius, finalShape, finalHeight]);

  // Рендерим один элемент
  if (validatedProps.count <= 1) {
    return (
      <SkeletonItem
        width={finalWidth}
        height={finalHeight}
        shape={finalShape}
        animated={animated}
        animationSpeed={validatedProps.animationSpeed}
        borderRadius={finalBorderRadius}
        inline={inline}
        style={style}
      />
    );
  }

  // Рендерим группу элементов
  const items = useMemo(
    () =>
      Array.from({ length: validatedProps.count }, (_, index) => (
        <SkeletonItem
          key={`skeleton-${index}`}
          width={finalWidth}
          height={finalHeight}
          shape={finalShape}
          animated={animated}
          animationSpeed={validatedProps.animationSpeed}
          borderRadius={finalBorderRadius}
          inline={inline}
        />
      )),
    [
      validatedProps.count,
      finalWidth,
      finalHeight,
      finalShape,
      animated,
      validatedProps.animationSpeed,
      finalBorderRadius,
      inline,
    ],
  );

  return (
    <SkeletonGroup gap={validatedProps.gap} direction={direction} style={style}>
      {items}
    </SkeletonGroup>
  );
};

/**
 * Элемент скелетона
 */
const SkeletonItem: React.FC<{
  width?: number;
  height: number;
  shape: 'rect' | 'circle';
  animated: boolean;
  animationSpeed: number;
  borderRadius: number;
  inline?: boolean;
  style?: any;
}> = ({ width, height, shape, animated, animationSpeed, borderRadius, inline, style }) => {
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    if (animated) {
      opacity.value = withRepeat(
        withTiming(1, {
          duration: 1000 / animationSpeed,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true,
      );
    }
  }, [animated, animationSpeed]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: width || '100%',
          height,
          borderRadius,
          backgroundColor: '#E5E7EB',
        },
        inline && { alignSelf: 'flex-start' },
        animated && animatedStyle,
        style,
      ]}
    />
  );
};

Skeleton.displayName = 'Skeleton';
