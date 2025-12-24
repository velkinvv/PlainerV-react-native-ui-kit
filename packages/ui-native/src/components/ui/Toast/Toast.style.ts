import styled from 'styled-components/native';
import { View, Pressable } from 'react-native';
import type { ToastType } from '@plainerV/ui-core';

/**
 * Контейнер для всех уведомлений
 */
export const ToastContainer = styled(View)`
  position: absolute;
  z-index: 9999;
  width: 100%;
  max-width: 400px;
  pointer-events: box-none;
`;

/**
 * Отдельное уведомление
 */
export const ToastItem = styled(View).attrs<{ type: ToastType; color: string }>(
  ({ color }) => {
    return {
      style: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        minHeight: 56,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        borderLeftWidth: 4,
        borderLeftColor: color,
      },
    };
  },
)<{ type: ToastType; color: string }>`
  /* Стили применяются через attrs */
`;

/**
 * Иконка уведомления
 */
export const ToastIcon = styled(View).attrs<{ color: string }>(({ color }) => {
  return {
    style: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: color,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
  };
})<{ color: string }>`
  /* Стили применяются через attrs */
`;

/**
 * Контент уведомления
 */
export const ToastContent = styled(View)`
  flex: 1;
  flex-direction: column;
`;

/**
 * Заголовок уведомления
 */
export const ToastTitle = styled(View)`
  margin-bottom: 4px;
`;

/**
 * Сообщение уведомления
 */
export const ToastMessage = styled(View)`
  /* Стили применяются через Text внутри */
`;

/**
 * Кнопка закрытия
 */
export const ToastCloseButton = styled(Pressable).attrs(() => {
  return {
    style: {
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 8,
    },
  };
})`
  /* Стили применяются через attrs */
`;
