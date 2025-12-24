import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SwitchContainer, SwitchTrack, SwitchThumb, SwitchLabel, ErrorText } from './Switch.style';
import type { SwitchProps } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент переключателя для React Native
 * @param checked - включен ли переключатель
 * @param onChange - обработчик изменения
 * @param label - текстовая метка
 * @param disabled - отключить переключатель
 * @param size - размер переключателя
 * @param error - сообщение об ошибке
 */
export const Switch: React.FC<SwitchProps> = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  size = Size.MD,
  error,
  style,
}) => {
  const translateX = useSharedValue(checked ? 1 : 0);

  React.useEffect(() => {
    translateX.value = withSpring(checked ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [checked]);

  const handlePress = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  const getMaxTranslateX = () => {
    const trackWidth = size === Size.XS ? 36 : size === Size.SM ? 40 : size === Size.MD ? 44 : size === Size.LG ? 48 : 52;
    const thumbSize = size === Size.XS ? 16 : size === Size.SM ? 18 : size === Size.MD ? 20 : size === Size.LG ? 22 : 24;
    return trackWidth - thumbSize - 4; // 4 = padding * 2
  };

  const thumbAnimatedStyle = useAnimatedStyle(() => {
    const maxTranslateX = getMaxTranslateX();
    return {
      transform: [{ translateX: translateX.value * maxTranslateX }],
    };
  });

  const trackAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: checked ? 1 : 0.5,
    };
  });

  return (
    <View style={style}>
      <SwitchContainer onPress={handlePress} disabled={disabled} size={size}>
        <SwitchTrack
          checked={checked}
          disabled={disabled}
          size={size}
          style={trackAnimatedStyle}
        >
          <Animated.View style={thumbAnimatedStyle}>
            <SwitchThumb checked={checked} disabled={disabled} size={size} />
          </Animated.View>
        </SwitchTrack>
        {label && (
          <SwitchLabel disabled={disabled} size={size}>
            {label}
          </SwitchLabel>
        )}
      </SwitchContainer>
      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
};

Switch.displayName = 'Switch';
