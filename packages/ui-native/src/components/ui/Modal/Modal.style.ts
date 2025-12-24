import styled from 'styled-components/native';
import { View, Text, Pressable } from 'react-native';
import { Platform } from 'react-native';
import type { ModalVariant } from '@plainerV/ui-core';
import { ModalSize } from '@plainerV/ui-core';

/**
 * Оверлей модального окна
 */
export const Overlay = styled(View)`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

/**
 * Контейнер модального окна
 */
export const ModalContainer = styled(View).attrs<{ size: ModalSize; variant: ModalVariant }>(
  ({ theme, size, variant }) => {
    const getWidth = () => {
      switch (size) {
        case ModalSize.XS:
          return '80%';
        case ModalSize.SM:
          return '85%';
        case ModalSize.MD:
        default:
          return '90%';
        case ModalSize.LG:
          return '95%';
        case ModalSize.XL:
          return '98%';
      }
    };

    const getMaxWidth = () => {
      switch (size) {
        case ModalSize.XS:
          return 400;
        case ModalSize.SM:
          return 500;
        case ModalSize.MD:
        default:
          return 600;
        case ModalSize.LG:
          return 800;
        case ModalSize.XL:
          return 1200;
      }
    };

    const getBackgroundColor = () => {
      return theme?.colors?.background || '#FFFFFF';
    };

    return {
      style: {
        width: getWidth(),
        maxWidth: getMaxWidth(),
        backgroundColor: getBackgroundColor(),
        borderRadius: 12,
        ...Platform.select({
          ios: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
          },
          android: {
            elevation: 8,
          },
        }),
      },
    };
  },
)<{ size: ModalSize; variant: ModalVariant }>`
  /* Дополнительные стили применяются через attrs */
`;

/**
 * Заголовок модального окна
 */
export const ModalHeader = styled(View)<{ variant: ModalVariant }>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme?.colors?.border || '#E5E7EB'};
`;

/**
 * Обертка для заголовка и иконки
 */
export const ModalHeaderTitleWrapper = styled(View)`
  flex-direction: row;
  align-items: center;
  flex: 1;
  gap: 12px;
`;

/**
 * Иконка в заголовке
 */
export const ModalHeaderIcon = styled(View)`
  align-items: center;
  justify-content: center;
`;

/**
 * Заголовок модального окна
 */
export const ModalTitle = styled(View)<{ variant: ModalVariant }>`
  flex: 1;
`;

/**
 * Кнопка закрытия
 */
export const CloseButton = styled(Pressable)`
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background-color: ${({ theme }) => theme?.colors?.backgroundSecondary || '#F3F4F6'};
`;

/**
 * Контент модального окна
 */
export const ModalContent = styled(View)`
  padding: 20px;
  flex: 1;
`;

/**
 * Иконка в контенте
 */
export const ModalContentIcon = styled(View)`
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`;

/**
 * Контейнер для кнопок
 */
export const ModalButtonContainer = styled(View)`
  flex-direction: row;
  gap: 12px;
  padding: 20px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme?.colors?.border || '#E5E7EB'};
`;
