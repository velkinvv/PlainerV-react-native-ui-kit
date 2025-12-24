import React, { useState, createContext, useContext } from 'react';
import { View, Pressable, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import {
  TabsContainer,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsIndicator,
} from './Tabs.style';
import type { TabsProps } from '@plainerV/ui-core';
import { TabsDirection, TabsVerticalPosition } from '@plainerV/ui-core';

/**
 * Контекст для управления состоянием табов
 */
interface TabsContextType {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
  direction: TabsDirection;
  tabsPosition?: TabsVerticalPosition;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

export const useTabsContext = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs');
  }
  return context;
};

/**
 * Компонент Tabs для React Native
 * @param defaultActiveTab - активная вкладка по умолчанию
 * @param onChange - обработчик изменения активной вкладки
 * @param direction - направление отображения табов
 * @param tabsPosition - позиция табов в вертикальном режиме
 * @param children - дочерние элементы
 * @param style - дополнительные стили
 */
export const Tabs: React.FC<TabsProps> & {
  List: React.FC<TabsListProps>;
  Trigger: React.FC<TabsTriggerProps>;
  Content: React.FC<TabsContentProps>;
} = ({
  defaultActiveTab,
  onChange,
  direction = TabsDirection.HORIZONTAL,
  tabsPosition = TabsVerticalPosition.START,
  children,
  style,
}) => {
  const [activeTab, setActiveTab] = useState<string>(defaultActiveTab || '');

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  return (
    <TabsContext.Provider
      value={{
        activeTab,
        setActiveTab: handleTabChange,
        direction,
        tabsPosition,
      }}
    >
      <TabsContainer direction={direction} tabsPosition={tabsPosition} style={style}>
        {children}
      </TabsContainer>
    </TabsContext.Provider>
  );
};

/**
 * Пропсы для Tabs.List
 */
export interface TabsListProps {
  /**
   * Дочерние элементы (Tabs.Trigger)
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Компонент списка табов
 */
const TabsListComponent: React.FC<TabsListProps> = ({ children, style }) => {
  const { direction } = useTabsContext();

  return (
    <TabsList direction={direction} style={style}>
      {children}
    </TabsList>
  );
};

/**
 * Пропсы для Tabs.Trigger
 */
export interface TabsTriggerProps {
  /**
   * Значение вкладки
   */
  value: string;

  /**
   * Текст вкладки
   */
  label?: string;

  /**
   * Иконка в начале
   */
  iconStart?: React.ReactNode;

  /**
   * Иконка в конце
   */
  iconEnd?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Компонент триггера вкладки
 */
const TabsTriggerComponent: React.FC<TabsTriggerProps> = ({
  value,
  label,
  iconStart,
  iconEnd,
  style,
}) => {
  const { activeTab, setActiveTab, direction } = useTabsContext();
  const isActive = activeTab === value;

  const handlePress = () => {
    setActiveTab(value);
  };

  return (
    <TabsTrigger
      isActive={isActive}
      direction={direction}
      onPress={handlePress}
      style={style}
    >
      {iconStart && <View style={{ marginRight: 8 }}>{iconStart}</View>}
      {label && <Text style={{ color: isActive ? '#FFFFFF' : '#6B7280' }}>{label}</Text>}
      {iconEnd && <View style={{ marginLeft: 8 }}>{iconEnd}</View>}
    </TabsTrigger>
  );
};

/**
 * Пропсы для Tabs.Content
 */
export interface TabsContentProps {
  /**
   * Значение вкладки
   */
  value: string;

  /**
   * Содержимое вкладки
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Компонент содержимого вкладки
 */
const TabsContentComponent: React.FC<TabsContentProps> = ({ value, children, style }) => {
  const { activeTab, direction } = useTabsContext();
  const isActive = activeTab === value;
  const opacity = useSharedValue(isActive ? 1 : 0);
  const scale = useSharedValue(isActive ? 1 : 0.95);

  React.useEffect(() => {
    opacity.value = withTiming(isActive ? 1 : 0, { duration: 200 });
    scale.value = withTiming(isActive ? 1 : 0.95, { duration: 200 });
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  if (!isActive) {
    return null;
  }

  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      <TabsContent direction={direction} style={style}>
        {children}
      </TabsContent>
    </Animated.View>
  );
};

Tabs.List = TabsListComponent;
Tabs.Trigger = TabsTriggerComponent;
Tabs.Content = TabsContentComponent;

Tabs.displayName = 'Tabs';
