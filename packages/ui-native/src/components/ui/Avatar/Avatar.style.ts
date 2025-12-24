import styled from 'styled-components/native';
import { View, Image, Pressable } from 'react-native';
import type { Size, AvatarState, AvatarStatus } from '@plainerV/ui-core';

/**
 * Враппер для аватара и статуса
 */
export const AvatarWrapper = styled(View).attrs<{ size: Size }>(({ size }) => {
  const getSize = () => {
    switch (size) {
      case Size.XS:
        return 32;
      case Size.SM:
        return 40;
      case Size.MD:
      default:
        return 48;
      case Size.LG:
        return 64;
      case Size.XL:
        return 80;
    }
  };

  return {
    style: {
      width: getSize(),
      height: getSize(),
      position: 'relative',
    },
  };
})<{ size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Основной контейнер аватара
 */
export const AvatarContainer = styled(Pressable).attrs<{ size: Size; state: AvatarState }>(
  ({ size, state }) => {
    const getSize = () => {
      switch (size) {
        case Size.XS:
          return 32;
        case Size.SM:
          return 40;
        case Size.MD:
        default:
          return 48;
        case Size.LG:
          return 64;
        case Size.XL:
          return 80;
      }
    };

    const getBorderRadius = () => {
      switch (size) {
        case Size.XS:
          return 16;
        case Size.SM:
          return 20;
        case Size.MD:
        default:
          return 24;
        case Size.LG:
          return 28;
        case Size.XL:
          return 32;
      }
    };

    return {
      style: {
        width: getSize(),
        height: getSize(),
        borderRadius: getBorderRadius(),
        overflow: 'hidden',
        backgroundColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
      },
    };
  },
)<{ size: Size; state: AvatarState }>`
  /* Стили применяются через attrs */
`;

/**
 * Изображение аватара
 */
export const AvatarImage = styled(Image)`
  width: 100%;
  height: 100%;
`;

/**
 * Фолбэк контейнер для аватара
 */
export const AvatarFallback = styled(View).attrs<{ backgroundColor?: string }>(
  ({ backgroundColor }) => {
    return {
      style: {
        width: '100%',
        height: '100%',
        backgroundColor: backgroundColor || '#9CA3AF',
        alignItems: 'center',
        justifyContent: 'center',
      },
    };
  },
)<{ backgroundColor?: string }>`
  /* Стили применяются через attrs */
`;

/**
 * Текст аватара
 */
export const AvatarText = styled(View).attrs<{ size: Size }>(({ size }) => {
  const getFontSize = () => {
    switch (size) {
      case Size.XS:
        return 10;
      case Size.SM:
        return 12;
      case Size.MD:
      default:
        return 14;
      case Size.LG:
        return 18;
      case Size.XL:
        return 22;
    }
  };

  return {
    style: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      // transform будет применен через style prop
      zIndex: 10,
    },
  };
})<{ size: Size }>`
  /* Стили применяются через attrs */
`;

/**
 * Контейнер для иконки аватара (используется через inline стили в компоненте)
 */
export const AvatarIcon = styled(Pressable)`
  /* Стили применяются через inline стили */
`;

/**
 * Индикатор статуса аватара
 */
export const StatusIndicator = styled(View).attrs<{ size: Size; status?: AvatarStatus }>(
  ({ size, status }) => {
    const getStatusSize = () => {
      switch (size) {
        case Size.XS:
          return 8;
        case Size.SM:
          return 10;
        case Size.MD:
        default:
          return 12;
        case Size.LG:
          return 14;
        case Size.XL:
          return 16;
      }
    };

    const getStatusColor = () => {
      switch (status) {
        case AvatarStatus.ONLINE:
          return '#10B981';
        case AvatarStatus.OFFLINE:
          return '#9CA3AF';
        case AvatarStatus.DANGER:
          return '#EF4444';
        case AvatarStatus.WARNING:
          return '#F59E0B';
        default:
          return '#10B981';
      }
    };

    const statusSize = getStatusSize();
    const getPosition = () => {
      switch (size) {
        case Size.XS:
          return { top: 20, right: 0 };
        case Size.SM:
          return { top: 26, right: 0 };
        case Size.MD:
        default:
          return { top: 32, right: 0 };
        case Size.LG:
          return { top: 48, right: 0 };
        case Size.XL:
          return { top: 60, right: 0 };
      }
    };

    return {
      style: {
        position: 'absolute',
        width: statusSize,
        height: statusSize,
        borderRadius: statusSize / 2,
        backgroundColor: getStatusColor(),
        borderWidth: 2,
        borderColor: '#FFFFFF',
        ...getPosition(),
        zIndex: 20,
      },
    };
  },
)<{ size: Size; status?: AvatarStatus }>`
  /* Стили применяются через attrs */
`;

/**
 * Кнопка закрытия аватара (используется через inline стили в компоненте)
 */
export const CloseButton = styled(Pressable)`
  /* Стили применяются через inline стили */
`;
