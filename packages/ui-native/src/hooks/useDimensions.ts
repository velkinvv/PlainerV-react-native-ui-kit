import { useState, useEffect } from 'react';
import { Dimensions, ScaledSize } from 'react-native';

export interface WindowSize {
  width: number;
  height: number;
}

/**
 * Хук для отслеживания размеров окна (аналог useWindowSize для веб)
 * Использует Dimensions API из React Native
 * @returns объект с width и height
 */
export function useDimensions(): WindowSize {
  const [dimensions, setDimensions] = useState<WindowSize>(() => {
    const { width, height } = Dimensions.get('window');
    return { width, height };
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }: { window: ScaledSize }) => {
      setDimensions({
        width: window.width,
        height: window.height,
      });
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  return dimensions;
}

/**
 * Хук для получения размеров экрана (не окна)
 * @returns объект с width и height экрана
 */
export function useScreenSize(): WindowSize {
  const [screenSize, setScreenSize] = useState<WindowSize>(() => {
    const { width, height } = Dimensions.get('screen');
    return { width, height };
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ screen }: { screen: ScaledSize }) => {
      setScreenSize({
        width: screen.width,
        height: screen.height,
      });
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  return screenSize;
}
