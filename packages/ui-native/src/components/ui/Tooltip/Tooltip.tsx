import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, Pressable, Modal, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import { TooltipContainer, TooltipContent, TooltipTrigger } from './Tooltip.style';
import type { TooltipProps } from '@plainerV/ui-core';
import { TooltipPosition } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Компонент тултипа для React Native
 * @param content - содержимое тултипа
 * @param position - позиция тултипа
 * @param size - размер тултипа
 * @param delay - задержка показа (мс)
 * @param disabled - отключить тултип
 * @param children - дочерние элементы (триггер)
 * @param style - дополнительные стили
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = TooltipPosition.TOP,
  size = Size.MD,
  delay = 200,
  disabled = false,
  children,
  style,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<View>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  // Показать тултип
  const showTooltip = useCallback(() => {
    if (disabled) return;

    timeoutRef.current = setTimeout(() => {
      if (triggerRef.current) {
        triggerRef.current.measure((x, y, width, height, pageX, pageY) => {
          const screenWidth = Dimensions.get('window').width;
          const screenHeight = Dimensions.get('window').height;
          const offset = 8;

          let newX = pageX;
          let newY = pageY;

          switch (position) {
            case TooltipPosition.TOP:
              newX = pageX + width / 2;
              newY = pageY - offset;
              break;
            case TooltipPosition.BOTTOM:
              newX = pageX + width / 2;
              newY = pageY + height + offset;
              break;
            case TooltipPosition.LEFT:
              newX = pageX - offset;
              newY = pageY + height / 2;
              break;
            case TooltipPosition.RIGHT:
              newX = pageX + width + offset;
              newY = pageY + height / 2;
              break;
          }

          // Ограничиваем позицию границами экрана
          newX = Math.max(10, Math.min(newX, screenWidth - 10));
          newY = Math.max(10, Math.min(newY, screenHeight - 10));

          setTooltipPosition({ x: newX, y: newY });
          setIsVisible(true);
          opacity.value = withTiming(1, { duration: 200 });
          scale.value = withTiming(1, { duration: 200 });
        });
      }
    }, delay);
  }, [disabled, delay, position]);

  // Скрыть тултип
  const hideTooltip = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    opacity.value = withTiming(0, { duration: 200 });
    scale.value = withTiming(0.8, { duration: 200 });
    setTimeout(() => setIsVisible(false), 200);
  }, []);

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <>
      <TooltipTrigger
        ref={triggerRef}
        onPressIn={showTooltip}
        onPressOut={hideTooltip}
        disabled={disabled}
        style={style}
      >
        {children}
      </TooltipTrigger>

      {isVisible && (
        <Modal
          transparent
          visible={isVisible}
          animationType="none"
          onRequestClose={hideTooltip}
        >
          <Pressable
            style={{ flex: 1 }}
            onPress={hideTooltip}
            activeOpacity={1}
          >
            <Animated.View
              style={[
                {
                  position: 'absolute',
                  left: tooltipPosition.x,
                  top: tooltipPosition.y,
                },
                animatedStyle,
              ]}
              pointerEvents="box-none"
            >
              <TooltipContent position={position} size={size}>
                {typeof content === 'string' ? (
                  <Text style={{ color: '#FFFFFF', textAlign: 'center' }}>{content}</Text>
                ) : (
                  content
                )}
              </TooltipContent>
            </Animated.View>
          </Pressable>
        </Modal>
      )}
    </>
  );
};

Tooltip.displayName = 'Tooltip';
