import React, { useState, createContext, useContext } from 'react';
import { View, Pressable, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import {
  AccordionContainer,
  AccordionItemContainer,
  AccordionTrigger,
  AccordionContent,
  AccordionHeader,
  AccordionTitle,
  AccordionSubtitle,
} from './Accordion.style';
import type { AccordionProps } from '@plainerV/ui-core';

/**
 * Контекст для управления состоянием аккордеона
 */
interface AccordionContextType {
  openItems: Set<string>;
  toggleItem: (itemId: string) => void;
  allowMultiple?: boolean;
  autoClose?: boolean;
}

const AccordionContext = createContext<AccordionContextType | undefined>(undefined);

export const useAccordionContext = () => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion components must be used within an Accordion');
  }
  return context;
};

/**
 * Контекст для передачи itemId
 */
const AccordionItemContext = createContext<string>('default');

export const useAccordionItemContext = () => {
  return useContext(AccordionItemContext);
};

/**
 * Компонент Accordion для React Native
 * @param defaultOpen - открыт ли по умолчанию
 * @param allowMultiple - позволяет открывать несколько элементов одновременно
 * @param autoClose - автоматически закрывать другие элементы при открытии нового
 * @param onChange - обработчик изменения состояния
 * @param children - дочерние элементы
 * @param style - дополнительные стили
 */
export const Accordion: React.FC<AccordionProps> & {
  Item: React.FC<AccordionItemProps>;
  Trigger: React.FC<AccordionTriggerProps>;
  Content: React.FC<AccordionContentProps>;
} = ({
  defaultOpen = false,
  allowMultiple = false,
  autoClose = false,
  onChange,
  children,
  style,
}) => {
  const [openItems, setOpenItems] = useState<Set<string>>(
    defaultOpen ? new Set(['default']) : new Set(),
  );

  const toggleItem = (itemId: string) => {
    const newOpenItems = new Set(openItems);

    if (newOpenItems.has(itemId)) {
      newOpenItems.delete(itemId);
    } else {
      if (!allowMultiple || autoClose) {
        newOpenItems.clear();
      }
      newOpenItems.add(itemId);
    }

    setOpenItems(newOpenItems);
    onChange?.(newOpenItems.has(itemId));
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem, allowMultiple, autoClose }}>
      <AccordionContainer style={style}>{children}</AccordionContainer>
    </AccordionContext.Provider>
  );
};

/**
 * Пропсы для Accordion.Item
 */
export interface AccordionItemProps {
  /**
   * Значение элемента
   */
  value?: string;

  /**
   * Позиция элемента
   */
  position?: 'start' | 'center' | 'last';

  /**
   * Дочерние элементы
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Компонент элемента аккордеона
 */
const AccordionItem: React.FC<AccordionItemProps> = ({
  children,
  value = 'default',
  position = 'center',
  style,
}) => {
  return (
    <AccordionItemContext.Provider value={value}>
      <AccordionItemContainer position={position} style={style}>
        {children}
      </AccordionItemContainer>
    </AccordionItemContext.Provider>
  );
};

/**
 * Пропсы для Accordion.Trigger
 */
export interface AccordionTriggerProps {
  /**
   * Заголовок
   */
  title?: React.ReactNode;

  /**
   * Подзаголовок
   */
  subtitle?: React.ReactNode;

  /**
   * Выравнивание заголовка
   */
  align?: 'left' | 'center' | 'right';

  /**
   * Дочерние элементы
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Компонент триггера аккордеона
 */
const AccordionTriggerComponent: React.FC<AccordionTriggerProps> = ({
  title,
  subtitle,
  align = 'left',
  children,
  style,
}) => {
  const { openItems, toggleItem } = useAccordionContext();
  const itemId = useAccordionItemContext();
  const isOpen = openItems.has(itemId);

  const handlePress = () => {
    toggleItem(itemId);
  };

  return (
    <AccordionTrigger isOpen={isOpen} onPress={handlePress} style={style}>
      <AccordionHeader align={align}>
        {title && (
          <AccordionTitle align={align}>
            {typeof title === 'string' ? <Text>{title}</Text> : title}
          </AccordionTitle>
        )}
        {subtitle && (
          <AccordionSubtitle align={align}>
            {typeof subtitle === 'string' ? <Text>{subtitle}</Text> : subtitle}
          </AccordionSubtitle>
        )}
        {children && !title && (
          <AccordionTitle align={align}>
            {typeof children === 'string' ? <Text>{children}</Text> : children}
          </AccordionTitle>
        )}
      </AccordionHeader>
      <Text style={{ fontSize: 18, transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }}>
        ›
      </Text>
    </AccordionTrigger>
  );
};

/**
 * Пропсы для Accordion.Content
 */
export interface AccordionContentProps {
  /**
   * Выравнивание содержимого
   */
  align?: 'left' | 'center' | 'right';

  /**
   * Содержимое
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Компонент содержимого аккордеона
 */
const AccordionContentComponent: React.FC<AccordionContentProps> = ({
  children,
  align = 'left',
  style,
}) => {
  const { openItems } = useAccordionContext();
  const itemId = useAccordionItemContext();
  const isOpen = openItems.has(itemId);

  const height = useSharedValue(isOpen ? 1 : 0);
  const opacity = useSharedValue(isOpen ? 1 : 0);

  React.useEffect(() => {
    height.value = withTiming(isOpen ? 1 : 0, { duration: 200 });
    opacity.value = withTiming(isOpen ? 1 : 0, { duration: 200 });
  }, [isOpen]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      maxHeight: height.value === 1 ? 1000 : 0,
      overflow: 'hidden',
    };
  });

  if (!isOpen) {
    return null;
  }

  return (
    <Animated.View style={animatedStyle}>
      <AccordionContent align={align} style={style}>
        {children}
      </AccordionContent>
    </Animated.View>
  );
};

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTriggerComponent;
Accordion.Content = AccordionContentComponent;

Accordion.displayName = 'Accordion';
