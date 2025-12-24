import React from 'react';
import { View, Text, Pressable, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  withSpring,
  useSharedValue,
  runOnJS,
} from 'react-native-reanimated';
import {
  ToastContainer,
  ToastItem,
  ToastIcon,
  ToastContent,
  ToastTitle,
  ToastMessage,
  ToastCloseButton,
} from './Toast.style';
import type { ToastProps, ToastType } from '@plainerV/ui-core';
import { ToastPosition } from '@plainerV/ui-core';
import { useToast } from '../../../hooks/useToast';

/**
 * Получает цвет для типа уведомления
 */
const getToastColor = (type: ToastType, theme?: any): string => {
  switch (type) {
    case 'success':
      return theme?.colors?.success || '#10B981';
    case 'error':
      return theme?.colors?.danger || '#EF4444';
    case 'warning':
      return theme?.colors?.warning || '#F59E0B';
    case 'info':
    default:
      return theme?.colors?.primary || '#3B82F6';
  }
};

/**
 * Получает иконку для типа уведомления
 */
const getToastIcon = (type: ToastType): string => {
  switch (type) {
    case 'success':
      return '✓';
    case 'error':
      return '✕';
    case 'warning':
      return '⚠';
    case 'info':
    default:
      return 'ℹ';
  }
};

/**
 * Компонент отдельного уведомления
 */
const ToastItemComponent: React.FC<{
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  onHide: (id: string) => void;
  position: ToastPosition;
}> = ({ id, type, message, title, onHide, position }) => {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  const getInitialTranslate = () => {
    switch (position) {
      case ToastPosition.TOP:
      case ToastPosition.TOP_LEFT:
      case ToastPosition.TOP_RIGHT:
        return -200;
      case ToastPosition.BOTTOM:
      case ToastPosition.BOTTOM_LEFT:
      case ToastPosition.BOTTOM_RIGHT:
        return 200;
      default:
        return 0;
    }
  };

  React.useEffect(() => {
    // Устанавливаем начальную позицию в зависимости от позиции
    const initialTranslate = getInitialTranslate();
    translateX.value = initialTranslate;

    // Анимация появления
    setTimeout(() => {
      translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
      opacity.value = withTiming(1, { duration: 300 });
      scale.value = withSpring(1, { damping: 15, stiffness: 150 });
    }, 0);
  }, []);

  const handleHide = () => {
    // Анимация исчезновения
    const initialTranslate = getInitialTranslate();
    translateX.value = withTiming(initialTranslate, { duration: 300 });
    opacity.value = withTiming(0, { duration: 300 });
    scale.value = withTiming(0.8, { duration: 300 }, () => {
      runOnJS(onHide)(id);
    });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { scale: scale.value },
      ],
      opacity: opacity.value,
    };
  });

  // Получаем тему через styled-components
  let theme: any = null;
  try {
    const { useTheme } = require('styled-components/native');
    theme = useTheme();
  } catch {
    // Тема не доступна, используем дефолтные цвета
  }

  const color = getToastColor(type, theme);
  const icon = getToastIcon(type);

  return (
    <Animated.View style={animatedStyle}>
      <ToastItem type={type} color={color}>
        <ToastIcon color={color}>
          <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '600' }}>{icon}</Text>
        </ToastIcon>
        <ToastContent>
          {title && (
            <ToastTitle>
              <Text style={{ color: '#111827', fontSize: 14, fontWeight: '600' }}>{title}</Text>
            </ToastTitle>
          )}
          <ToastMessage>
            <Text style={{ color: '#111827', fontSize: 14 }}>{message}</Text>
          </ToastMessage>
        </ToastContent>
        <ToastCloseButton onPress={handleHide}>
          <Text style={{ color: '#6B7280', fontSize: 18, fontWeight: '600' }}>×</Text>
        </ToastCloseButton>
      </ToastItem>
    </Animated.View>
  );
};

/**
 * Компонент Toast для отображения уведомлений
 * @param toasts - массив уведомлений (если не передан, используется useToast)
 * @param position - позиция отображения
 * @param onHide - обработчик закрытия
 * @param style - дополнительные стили
 */
export const Toast: React.FC<ToastProps> = ({
  toasts: externalToasts,
  position = ToastPosition.TOP,
  onHide,
  style,
}) => {
  const { toasts: hookToasts, hideToast } = useToast();
  const toasts = externalToasts || hookToasts;

  const handleHide = (id: string) => {
    if (onHide) {
      onHide(id);
    } else {
      hideToast(id);
    }
  };

  const getContainerStyle = () => {
    const screenWidth = Dimensions.get('window').width;
    const screenHeight = Dimensions.get('window').height;

    switch (position) {
      case ToastPosition.TOP:
        return {
          top: 20,
          left: screenWidth / 2,
          alignItems: 'center' as const,
        };
      case ToastPosition.TOP_LEFT:
        return {
          top: 20,
          left: 20,
          alignItems: 'flex-start' as const,
        };
      case ToastPosition.TOP_RIGHT:
        return {
          top: 20,
          right: 20,
          alignItems: 'flex-end' as const,
        };
      case ToastPosition.BOTTOM:
        return {
          bottom: 20,
          left: screenWidth / 2,
          alignItems: 'center' as const,
        };
      case ToastPosition.BOTTOM_LEFT:
        return {
          bottom: 20,
          left: 20,
          alignItems: 'flex-start' as const,
        };
      case ToastPosition.BOTTOM_RIGHT:
        return {
          bottom: 20,
          right: 20,
          alignItems: 'flex-end' as const,
        };
      default:
        return {
          top: 20,
          left: screenWidth / 2,
          alignItems: 'center' as const,
        };
    }
  };

  if (toasts.length === 0) {
    return null;
  }

  return (
    <ToastContainer style={[getContainerStyle(), style]} pointerEvents="box-none">
      {toasts.map(toast => (
        <ToastItemComponent
          key={toast.id}
          id={toast.id}
          type={toast.type}
          message={toast.message}
          title={toast.title}
          onHide={handleHide}
          position={position}
        />
      ))}
    </ToastContainer>
  );
};

Toast.displayName = 'Toast';
