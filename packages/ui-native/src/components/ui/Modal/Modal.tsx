import React, { useCallback, useMemo, useState } from 'react';
import { Modal as RNModal, View, Text, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { Button } from '../Button';
import { Typography } from '../Typography';
import {
  Overlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  CloseButton,
  ModalContent,
  ModalButtonContainer,
  ModalHeaderTitleWrapper,
  ModalHeaderIcon,
  ModalContentIcon,
} from './Modal.style';
import type { ModalProps, ModalButtonProps } from '@plainerV/ui-core';
import { ModalSize } from '@plainerV/ui-core';
import { ButtonVariant } from '@plainerV/ui-core';

/**
 * Компонент модального окна для React Native
 * @param isOpen - открыто ли модальное окно
 * @param onClose - обработчик закрытия
 * @param title - заголовок
 * @param description - описание
 * @param content - кастомный контент
 * @param buttons - кнопки
 * @param size - размер модального окна
 * @param modalVariant - вариант модального окна
 * @param closeOnOverlayClick - закрывать при клике на оверлей
 * @param showCloseButton - показывать кнопку закрытия
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  content,
  buttons,
  size = ModalSize.MD,
  modalVariant = 'default',
  closeOnOverlayClick = true,
  showCloseButton = true,
  headerIcon,
  contentIcon,
  headerSlot,
  footerSlot,
  buttonsSlot,
  children,
  style,
}) => {
  const [asyncButtonsState, setAsyncButtonsState] = useState<Record<number, boolean>>({});

  const overlayOpacity = useSharedValue(0);
  const modalScale = useSharedValue(0.8);
  const modalOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (isOpen) {
      overlayOpacity.value = withTiming(1, { duration: 200 });
      modalScale.value = withSpring(1, { damping: 15, stiffness: 150 });
      modalOpacity.value = withTiming(1, { duration: 200 });
    } else {
      overlayOpacity.value = withTiming(0, { duration: 200 });
      modalScale.value = withTiming(0.8, { duration: 200 });
      modalOpacity.value = withTiming(0, { duration: 200 });
    }
  }, [isOpen]);

  const overlayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  const modalAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: modalScale.value }],
    opacity: modalOpacity.value,
  }));

  const handleOverlayPress = useCallback(() => {
    if (closeOnOverlayClick) {
      onClose();
    }
  }, [closeOnOverlayClick, onClose]);

  const handleButtonAction = useCallback(
    async (button: ModalButtonProps, index: number) => {
      if (button.asyncOnClick) {
        setAsyncButtonsState(prev => ({ ...prev, [index]: true }));
        try {
          await button.asyncOnClick();
        } finally {
          setAsyncButtonsState(prev => ({ ...prev, [index]: false }));
        }
      }
      button.onClick?.();
    },
    [],
  );

  const sortedButtons = useMemo(() => {
    if (!buttons) {
      return [];
    }
    const orderValue = (placement?: 'primary' | 'secondary') => (placement === 'secondary' ? 0 : 1);
    return [...buttons].sort((a, b) => orderValue(a.placement) - orderValue(b.placement));
  }, [buttons]);

  if (!isOpen) {
    return null;
  }

  return (
    <RNModal
      visible={isOpen}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[{ flex: 1 }, overlayAnimatedStyle]}>
        <Pressable style={{ flex: 1 }} onPress={handleOverlayPress}>
          <Overlay>
            <Pressable onPress={(e) => e.stopPropagation()}>
              <Animated.View style={[modalAnimatedStyle, style]}>
                <ModalContainer size={size} variant={modalVariant}>
                  {headerSlot ? (
                    <ModalHeader variant={modalVariant}>{headerSlot}</ModalHeader>
                  ) : (
                    (title || showCloseButton || headerIcon) && (
                      <ModalHeader variant={modalVariant}>
                        <ModalHeaderTitleWrapper>
                          {headerIcon && <ModalHeaderIcon>{headerIcon}</ModalHeaderIcon>}
                          {title && (
                            <ModalTitle variant={modalVariant}>
                              <Typography variant="h3">{title}</Typography>
                            </ModalTitle>
                          )}
                        </ModalHeaderTitleWrapper>
                        {showCloseButton && (
                          <CloseButton onPress={onClose}>
                            <Text style={{ fontSize: 24, color: '#9E9E9E' }}>×</Text>
                          </CloseButton>
                        )}
                      </ModalHeader>
                    )
                  )}

                  <ModalContent>
                    {contentIcon && <ModalContentIcon>{contentIcon}</ModalContentIcon>}
                    {description && (
                      <Typography variant="body" style={{ marginBottom: 16 }}>
                        {description}
                      </Typography>
                    )}
                    {content}
                    {children}
                  </ModalContent>

                  {footerSlot && <View style={{ padding: 16 }}>{footerSlot}</View>}

                  {(buttonsSlot || sortedButtons.length > 0) && (
                    <ModalButtonContainer>
                      {buttonsSlot
                        ? buttonsSlot
                        : sortedButtons.map((buttonProps, index) => (
                            <Button
                              key={index}
                              variant={buttonProps.variant || ButtonVariant.PRIMARY}
                              size={buttonProps.size}
                              disabled={buttonProps.disabled || asyncButtonsState[index]}
                              loading={buttonProps.loading || asyncButtonsState[index]}
                              onPress={() => handleButtonAction(buttonProps, index)}
                              style={{ flex: buttonProps.placement === 'secondary' ? 0 : 1 }}
                            >
                              {asyncButtonsState[index] && buttonProps.loadingLabel
                                ? buttonProps.loadingLabel
                                : buttonProps.label}
                            </Button>
                          ))}
                    </ModalButtonContainer>
                  )}
                </ModalContainer>
              </Animated.View>
            </Pressable>
          </Overlay>
        </Pressable>
      </Animated.View>
    </RNModal>
  );
};

Modal.displayName = 'Modal';
