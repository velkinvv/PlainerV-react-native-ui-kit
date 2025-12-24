import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Хук для работы с AsyncStorage в React Native
 * Аналог useLocalStorage для веб-версии
 * @param key - ключ для хранения
 * @param initialValue - начальное значение
 * @returns кортеж [значение, функция установки, функция удаления]
 */
export function useAsyncStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  // Получаем значение из AsyncStorage или используем initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    // В React Native мы не можем синхронно читать из AsyncStorage
    // Поэтому начинаем с initialValue и обновляем после загрузки
    return initialValue;
  });

  // Загружаем значение при монтировании
  useEffect(() => {
    const loadValue = async () => {
      try {
        const item = await AsyncStorage.getItem(key);
        if (item !== null) {
          setStoredValue(JSON.parse(item));
        }
      } catch (error) {
        // console.error(`Error reading AsyncStorage key "${key}":`, error);
        // Оставляем initialValue
      }
    };

    loadValue();
  }, [key]);

  // Функция для установки значения
  const setValue = useCallback(
    async (value: T | ((val: T) => T)) => {
      try {
        // Позволяем value быть функцией, чтобы у нас была та же API, что и у useState
        const valueToStore = value instanceof Function ? value(storedValue) : value;

        // Сохраняем в state
        setStoredValue(valueToStore);

        // Сохраняем в AsyncStorage
        await AsyncStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        // console.error(`Error setting AsyncStorage key "${key}":`, error);
      }
    },
    [key, storedValue],
  );

  // Функция для удаления значения
  const removeValue = useCallback(async () => {
    try {
      setStoredValue(initialValue);
      await AsyncStorage.removeItem(key);
    } catch (error) {
      // console.error(`Error removing AsyncStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}
