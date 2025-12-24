import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import {
  AvatarWrapper,
  AvatarContainer,
  AvatarImage,
  AvatarFallback,
  StatusIndicator,
} from './Avatar.style';
import { Badge } from '../Badge';
import { Tooltip } from '../Tooltip';
import type { AvatarProps } from '@plainerV/ui-core';
import { AvatarState, AvatarStatus, BadgeVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

/**
 * Генерирует цвет фона на основе userName
 */
const generateBackgroundColor = (userName: string): string => {
  let hash = 0;
  for (let i = 0; i < userName.length; i++) {
    hash = userName.charCodeAt(i) + ((hash << 5) - hash);
  }

  const hue = Math.abs(hash) % 360;
  const saturation = 60 + (Math.abs(hash) % 20);
  const lightness = 45 + (Math.abs(hash >> 8) % 15);

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

/**
 * Генерирует инициалы из userName
 */
const generateInitials = (userName: string): string => {
  const words = userName.trim().split(/\s+/);

  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  } else {
    return words
      .slice(0, 2)
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase();
  }
};

/**
 * Определяет цвет Badge на основе статуса
 */
const getBadgeVariantByStatus = (status?: AvatarStatus): BadgeVariant => {
  switch (status) {
    case AvatarStatus.ONLINE:
      return BadgeVariant.DEFAULT_SUCCESS;
    case AvatarStatus.OFFLINE:
      return BadgeVariant.DISABLE;
    case AvatarStatus.DANGER:
      return BadgeVariant.DEFAULT;
    case AvatarStatus.WARNING:
      return BadgeVariant.DEFAULT;
    default:
      return BadgeVariant.DEFAULT;
  }
};

/**
 * Компонент аватара для React Native
 * @param id - уникальный идентификатор
 * @param src - URL изображения
 * @param alt - альтернативный текст
 * @param size - размер аватара
 * @param fallback - кастомный fallback
 * @param onClick - обработчик клика
 * @param state - состояние аватара
 * @param text - текст для состояния AVATAR
 * @param icon - кастомная иконка
 * @param status - статус пользователя
 * @param messageCount - количество сообщений
 * @param onIconClick - обработчик клика по иконке
 * @param userName - имя пользователя
 * @param showTooltip - отображение тултипа
 * @param tooltipText - кастомный текст тултипа
 * @param style - дополнительные стили
 */
export const Avatar: React.FC<AvatarProps> = ({
  id,
  src,
  alt,
  size = Size.MD,
  fallback,
  onClick,
  state = AvatarState.OFFLINE,
  text,
  icon,
  status,
  messageCount,
  onIconClick,
  userName,
  showTooltip = false,
  tooltipText,
  style,
}) => {
  const [imageError, setImageError] = useState(false);
  const scale = useSharedValue(1);

  const handleImageError = () => {
    setImageError(true);
  };

  const handlePress = () => {
    if (onClick) {
      onClick(id);
    }
  };

  const handlePressIn = () => {
    if (onClick) {
      scale.value = withSpring(0.95);
    }
  };

  const handlePressOut = () => {
    if (onClick) {
      scale.value = withSpring(1);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const getFallbackContent = () => {
    if (fallback) return fallback;
    if (userName) return generateInitials(userName);
    if (alt) return alt.charAt(0).toUpperCase();
    return 'U';
  };

  const getFallbackBackgroundColor = () => {
    if (userName) return generateBackgroundColor(userName);
    return undefined;
  };

  const hasOverlay =
    state === AvatarState.CLOSE ||
    state === AvatarState.PIN ||
    state === AvatarState.SUB ||
    state === AvatarState.CONTACT ||
    state === AvatarState.LIKE ||
    state === AvatarState.UNPIN;

  const renderContent = () => {
    const mainContent =
      src && !imageError ? (
        <AvatarImage
          source={{ uri: src }}
          resizeMode="cover"
          onError={handleImageError}
        />
      ) : (
        <AvatarFallback backgroundColor={getFallbackBackgroundColor()}>
          <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>
            {getFallbackContent()}
          </Text>
        </AvatarFallback>
      );

    return (
      <>
        {mainContent}
        {hasOverlay && (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              borderRadius: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
            }}
          />
        )}
        {state === AvatarState.AVATAR && text && (
          <View
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: [{ translateX: -20 }, { translateY: -10 }],
              zIndex: 10,
            }}
          >
            <Text
              style={{
                color: '#FFFFFF',
                fontWeight: '600',
                fontSize: size === Size.XS ? 10 : size === Size.SM ? 12 : size === Size.MD ? 14 : size === Size.LG ? 18 : 22,
              }}
            >
              {text}
            </Text>
          </View>
        )}
        {state === AvatarState.CLOSE && (
          <View
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
              height: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
              borderRadius: (size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32) / 2,
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              alignItems: 'center',
              justifyContent: 'center',
              transform: [
                { translateX: -(size === Size.XS ? 8 : size === Size.SM ? 10 : size === Size.MD ? 12 : size === Size.LG ? 14 : 16) },
                { translateY: -(size === Size.XS ? 8 : size === Size.SM ? 10 : size === Size.MD ? 12 : size === Size.LG ? 14 : 16) },
              ],
              zIndex: 10,
            }}
          >
            <Pressable onPress={onIconClick}>
              <Text style={{ color: '#FFFFFF', fontSize: size === Size.LG ? 18 : 16, fontWeight: '600' }}>×</Text>
            </Pressable>
          </View>
        )}
        {(state === AvatarState.PIN ||
          state === AvatarState.SUB ||
          state === AvatarState.CONTACT ||
          state === AvatarState.LIKE ||
          state === AvatarState.UNPIN) && (
          <View
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
              height: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
              transform: [
                { translateX: -(size === Size.XS ? 8 : size === Size.SM ? 10 : size === Size.MD ? 12 : size === Size.LG ? 14 : 16) },
                { translateY: -(size === Size.XS ? 8 : size === Size.SM ? 10 : size === Size.MD ? 12 : size === Size.LG ? 14 : 16) },
              ],
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            <Pressable onPress={onIconClick}>
              {icon || <Text style={{ color: '#FFFFFF', fontSize: size === Size.LG ? 18 : 16 }}>⚙</Text>}
            </Pressable>
          </View>
        )}
        {icon && state === AvatarState.OFFLINE && (
          <View
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
              height: size === Size.XS ? 16 : size === Size.SM ? 20 : size === Size.MD ? 24 : size === Size.LG ? 28 : 32,
              transform: [
                { translateX: -(size === Size.XS ? 8 : size === Size.SM ? 10 : size === Size.MD ? 12 : size === Size.LG ? 14 : 16) },
                { translateY: -(size === Size.XS ? 8 : size === Size.SM ? 10 : size === Size.MD ? 12 : size === Size.LG ? 14 : 16) },
              ],
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            <Pressable onPress={onIconClick}>{icon}</Pressable>
          </View>
        )}
      </>
    );
  };

  const avatarContent = (
    <AvatarWrapper size={size} style={style}>
      <Animated.View style={animatedStyle}>
        <AvatarContainer
          size={size}
          state={state}
          onPress={onClick ? handlePress : undefined}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={!onClick}
        >
          {renderContent()}
        </AvatarContainer>
      </Animated.View>
      {status && (
        <StatusIndicator size={size} status={status} />
      )}
      {messageCount && messageCount > 0 && (
        <View
          style={{
            position: 'absolute',
            top: -6,
            right: -6,
            zIndex: 100,
          }}
        >
          <Badge
            variant={getBadgeVariantByStatus(status)}
            size={size === Size.LG ? Size.MD : Size.SM}
            rounded
          >
            {messageCount > 99 ? '99+' : messageCount.toString()}
          </Badge>
        </View>
      )}
    </AvatarWrapper>
  );

  // Обернуть в Tooltip если showTooltip === true
  if (showTooltip) {
    const tooltipContent = tooltipText || userName || alt || 'Пользователь';
    return (
      <Tooltip content={tooltipContent} position="top">
        {avatarContent}
      </Tooltip>
    );
  }

  return avatarContent;
};

Avatar.displayName = 'Avatar';
