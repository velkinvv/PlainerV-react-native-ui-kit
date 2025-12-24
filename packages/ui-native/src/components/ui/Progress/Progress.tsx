import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from 'styled-components/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import {
  ProgressContainer,
  LinearTrack,
  LinearFill,
  CircularContainer,
  CircularTrack,
  CircularFill,
  ProgressLabel,
  ProgressValue,
} from './Progress.style';
import type { ProgressProps } from '@plainerV/ui-core';
import { ProgressVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Ограничивает значение прогресса в диапазоне 0-max
 */
const clampProgress = (value: number, max: number): number => {
  return Math.min(Math.max(value, 0), max);
};

/**
 * Получает цвет прогресса на основе статуса
 */
const getProgressColor = (status?: ProgressStatus | string, theme?: any): string => {
  switch (status) {
    case 'success':
    case ProgressStatus.SUCCESS:
      return theme?.colors?.success || '#10B981';
    case 'error':
    case ProgressStatus.ERROR:
      return theme?.colors?.danger || '#EF4444';
    case 'loading':
    case ProgressStatus.LOADING:
      return theme?.colors?.primary || '#3B82F6';
    case 'await':
    case ProgressStatus.AWAIT:
    default:
      return theme?.colors?.primary || '#3B82F6';
  }
};

/**
 * Компонент индикатора прогресса для React Native
 * @param value - текущее значение прогресса (0-100)
 * @param max - максимальное значение (по умолчанию 100)
 * @param size - размер компонента
 * @param variant - вариант отображения (linear или circular)
 * @param status - статус прогресса
 * @param indeterminate - неопределенный режим (анимация загрузки)
 * @param showValue - показывать значение
 * @param label - метка
 * @param trackColor - цвет трека
 * @param progressColor - цвет прогресса
 * @param animated - анимированный
 */
export const Progress: React.FC<ProgressProps> = ({
  value = 0,
  max = 100,
  size = Size.MD,
  variant = 'linear',
  status,
  indeterminate = false,
  showValue = false,
  label,
  trackColor,
  progressColor,
  animated = true,
  style,
}) => {
  const progress = useMemo(() => clampProgress(value, max), [value, max]);
  const percentage = useMemo(() => Math.round((progress / max) * 100), [progress, max]);

  const fillWidth = useSharedValue(indeterminate ? 0 : percentage);
  const indeterminateAnimation = useSharedValue(0);

  React.useEffect(() => {
    if (indeterminate) {
      indeterminateAnimation.value = withRepeat(
        withTiming(100, {
          duration: 1500,
          easing: Easing.linear,
        }),
        -1,
        false,
      );
    } else {
      fillWidth.value = animated
        ? withTiming(percentage, { duration: 300 })
        : percentage;
    }
  }, [indeterminate, percentage, animated]);

  const fillAnimatedStyle = useAnimatedStyle(() => {
    if (indeterminate) {
      return {
        width: `${indeterminateAnimation.value}%`,
      };
    }
    return {
      width: `${fillWidth.value}%`,
    };
  });

  let theme: any;
  try {
    theme = useTheme();
  } catch {
    theme = null;
  }
  const finalProgressColor = progressColor || getProgressColor(status, theme);
  const finalTrackColor = trackColor || theme?.colors?.border || '#E5E7EB';

  if (variant === 'circular' || variant === ProgressVariant.CIRCULAR) {
    return (
      <ProgressContainer style={style}>
        {label && <ProgressLabel size={size} style={{ marginBottom: 8 }}>{label}</ProgressLabel>}
        <CircularProgress size={size} value={percentage} color={finalProgressColor} />
        {showValue && (
          <ProgressValue size={size} style={{ marginTop: 8 }}>
            {indeterminate ? '...' : `${percentage}%`}
          </ProgressValue>
        )}
      </ProgressContainer>
    );
  }

  return (
    <ProgressContainer style={style}>
      {(label || showValue) && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          {label && <ProgressLabel size={size}>{label}</ProgressLabel>}
          {showValue && (
            <ProgressValue size={size}>{indeterminate ? '...' : `${percentage}%`}</ProgressValue>
          )}
        </View>
      )}
      <LinearTrack size={size} trackColor={finalTrackColor}>
        <Animated.View style={[{ height: '100%' }, fillAnimatedStyle]}>
          <LinearFill size={size} progressColor={finalProgressColor} />
        </Animated.View>
      </LinearTrack>
    </ProgressContainer>
  );
};

/**
 * Круговой прогресс (упрощенная версия без SVG)
 */
const CircularProgress: React.FC<{
  size: Size;
  value: number;
  color: string;
}> = ({ size, value, color }) => {
  const getSize = () => {
    switch (size) {
      case Size.XS:
        return 40;
      case Size.SM:
        return 48;
      case Size.MD:
      default:
        return 64;
      case Size.LG:
        return 80;
      case Size.XL:
        return 96;
    }
  };

  const sizeValue = getSize();
  const radius = sizeValue / 2 - 4;

  return (
    <CircularContainer size={sizeValue}>
      <CircularTrack size={sizeValue}>
        <CircularFill
          size={sizeValue}
          radius={radius}
          value={value}
          color={color}
        />
      </CircularTrack>
      <View
        style={{
          position: 'absolute',
          alignItems: 'center',
          justifyContent: 'center',
          width: sizeValue,
          height: sizeValue,
        }}
      >
        <Text style={{ fontSize: sizeValue / 4, fontWeight: '600', color: '#111827' }}>
          {value}%
        </Text>
      </View>
    </CircularContainer>
  );
};

Progress.displayName = 'Progress';
