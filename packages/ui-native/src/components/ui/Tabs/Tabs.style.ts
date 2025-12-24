import styled from 'styled-components/native';
import { View, Pressable } from 'react-native';
import type { TabsDirection, TabsVerticalPosition } from '@plainerV/ui-core';

/**
 * Контейнер табов
 */
export const TabsContainer = styled(View).attrs<{
  direction: TabsDirection;
  tabsPosition?: TabsVerticalPosition;
}>(({ direction, tabsPosition }) => {
  const isVertical = direction === TabsDirection.VERTICAL;
  const isReverse = tabsPosition === TabsVerticalPosition.END;

  return {
    style: {
      flexDirection: isVertical ? (isReverse ? 'row-reverse' : 'row') : 'column',
      width: '100%',
    },
  };
})<{ direction: TabsDirection; tabsPosition?: TabsVerticalPosition }>`
  /* Стили применяются через attrs */
`;

/**
 * Список табов
 */
export const TabsList = styled(View).attrs<{ direction: TabsDirection }>(({ direction }) => {
  const isVertical = direction === TabsDirection.VERTICAL;

  return {
    style: {
      flexDirection: isVertical ? 'column' : 'row',
      borderBottomWidth: isVertical ? 0 : 1,
      borderBottomColor: '#E5E7EB',
      borderRightWidth: isVertical ? 1 : 0,
      borderRightColor: '#E5E7EB',
      backgroundColor: '#F9FAFB',
      width: isVertical ? undefined : '100%',
    },
  };
})<{ direction: TabsDirection }>`
  /* Стили применяются через attrs */
`;

/**
 * Триггер вкладки
 */
export const TabsTrigger = styled(Pressable).attrs<{
  isActive: boolean;
  direction: TabsDirection;
}>(({ isActive, direction }) => {
  const isVertical = direction === TabsDirection.VERTICAL;

  return {
    style: {
      paddingVertical: 12,
      paddingHorizontal: 24,
      backgroundColor: isActive ? '#3B82F6' : 'transparent',
      borderBottomWidth: !isVertical && isActive ? 2 : 0,
      borderBottomColor: '#3B82F6',
      borderRightWidth: isVertical && isActive ? 2 : 0,
      borderRightColor: '#3B82F6',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      minHeight: 48,
    },
  };
})<{ isActive: boolean; direction: TabsDirection }>`
  /* Стили применяются через attrs */
`;

/**
 * Индикатор активной вкладки (опционально)
 */
export const TabsIndicator = styled(View).attrs<{ isActive: boolean }>(({ isActive }) => {
  return {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: '#3B82F6',
      opacity: isActive ? 1 : 0,
    },
  };
})<{ isActive: boolean }>`
  /* Стили применяются через attrs */
`;

/**
 * Содержимое вкладки
 */
export const TabsContent = styled(View).attrs<{ direction: TabsDirection }>(
  ({ direction }) => {
    const isVertical = direction === TabsDirection.VERTICAL;

    return {
      style: {
        flex: 1,
        padding: 16,
        backgroundColor: '#FFFFFF',
        minWidth: isVertical ? 0 : undefined,
      },
    };
  },
)<{ direction: TabsDirection }>`
  /* Стили применяются через attrs */
`;
