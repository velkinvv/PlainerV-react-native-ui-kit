/**
 * Адаптеры для React Native
 * Предоставляет платформо-специфичные реализации для React Native
 */

// Адаптер для styled-components
export { styled } from 'styled-components/native';

// Адаптер для анимаций
export {
  Animated,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';

// Адаптер для навигации и взаимодействия
export { Pressable, TouchableOpacity, View, Text, TextInput, ActivityIndicator } from 'react-native';

// Адаптер для хранения
import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch {
      // Игнорируем ошибки
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // Игнорируем ошибки
    }
  },
};

// Адаптер для размеров экрана
import { Dimensions, useWindowDimensions, Platform as RNPlatform } from 'react-native';

export const getWindowSize = () => {
  const { width, height } = Dimensions.get('window');
  return { width, height };
};

export { useWindowDimensions, Dimensions };

// Экспорт Platform для проверки платформы
export const Platform = RNPlatform;
