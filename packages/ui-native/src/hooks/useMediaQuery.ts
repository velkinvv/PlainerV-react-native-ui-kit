import { useState, useEffect } from 'react';
import { Dimensions, ScaledSize } from 'react-native';
import { useDimensions } from './useDimensions';

/**
 * Упрощенная версия useMediaQuery для React Native
 * Работает на основе размеров экрана, а не CSS медиа-запросов
 * @param query - строка запроса в формате "(min-width: 768)" или "(max-width: 1024)"
 * @returns boolean - соответствует ли текущий размер экрана запросу
 */
export function useMediaQuery(query: string): boolean {
  const { width, height } = useDimensions();
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    // Парсим запрос
    const minWidthMatch = query.match(/min-width:\s*(\d+)/);
    const maxWidthMatch = query.match(/max-width:\s*(\d+)/);
    const minHeightMatch = query.match(/min-height:\s*(\d+)/);
    const maxHeightMatch = query.match(/max-height:\s*(\d+)/);
    const orientationMatch = query.match(/orientation:\s*(portrait|landscape)/);

    let result = true;

    if (minWidthMatch) {
      const minWidth = parseInt(minWidthMatch[1], 10);
      result = result && width >= minWidth;
    }

    if (maxWidthMatch) {
      const maxWidth = parseInt(maxWidthMatch[1], 10);
      result = result && width <= maxWidth;
    }

    if (minHeightMatch) {
      const minHeight = parseInt(minHeightMatch[1], 10);
      result = result && height >= minHeight;
    }

    if (maxHeightMatch) {
      const maxHeight = parseInt(maxHeightMatch[1], 10);
      result = result && height <= maxHeight;
    }

    if (orientationMatch) {
      const orientation = orientationMatch[1];
      const isPortrait = height > width;
      if (orientation === 'portrait') {
        result = result && isPortrait;
      } else if (orientation === 'landscape') {
        result = result && !isPortrait;
      }
    }

    setMatches(result);
  }, [query, width, height]);

  return matches;
}

// Предопределенные медиа-запросы
export const useIsMobile = () => useMediaQuery('(max-width: 768)');
export const useIsTablet = () => useMediaQuery('(min-width: 769) and (max-width: 1024)');
export const useIsDesktop = () => useMediaQuery('(min-width: 1025)');
export const useIsLargeScreen = () => useMediaQuery('(min-width: 1440)');

// Хук для определения ориентации
export const useIsPortrait = () => {
  const { width, height } = useDimensions();
  return height > width;
};

export const useIsLandscape = () => {
  const { width, height } = useDimensions();
  return width > height;
};
