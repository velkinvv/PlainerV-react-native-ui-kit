import styled from 'styled-components/native';
import { View, Pressable, Text } from 'react-native';

/**
 * Контейнер аккордеона
 */
export const AccordionContainer = styled(View)`
  flex-direction: column;
  width: 100%;
`;

/**
 * Контейнер элемента аккордеона
 */
export const AccordionItemContainer = styled(View).attrs<{
  position?: 'start' | 'center' | 'last';
}>(({ position }) => {
  const getBorderRadius = () => {
    switch (position) {
      case 'start':
        return { borderTopLeftRadius: 8, borderTopRightRadius: 8 };
      case 'last':
        return { borderBottomLeftRadius: 8, borderBottomRightRadius: 8 };
      default:
        return {};
    }
  };

  return {
    style: {
      overflow: 'hidden',
      backgroundColor: '#FFFFFF',
      ...getBorderRadius(),
    },
  };
})<{ position?: 'start' | 'center' | 'last' }>`
  /* Стили применяются через attrs */
`;

/**
 * Триггер аккордеона
 */
export const AccordionTrigger = styled(Pressable).attrs<{ isOpen: boolean }>(({ isOpen }) => {
  return {
    style: {
      width: '100%',
      paddingVertical: 16,
      paddingHorizontal: 20,
      backgroundColor: '#FFFFFF',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomWidth: isOpen ? 1 : 0,
      borderBottomColor: '#E5E7EB',
    },
  };
})<{ isOpen: boolean }>`
  /* Стили применяются через attrs */
`;

/**
 * Заголовок аккордеона
 */
export const AccordionHeader = styled(View).attrs<{ align?: 'left' | 'center' | 'right' }>(
  ({ align }) => {
    const getTextAlign = () => {
      switch (align) {
        case 'center':
          return 'center';
        case 'right':
          return 'right';
        default:
          return 'left';
      }
    };

    return {
      style: {
        flex: 1,
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
      },
    };
  },
)<{ align?: 'left' | 'center' | 'right' }>`
  /* Стили применяются через attrs */
`;

/**
 * Заголовок аккордеона
 */
export const AccordionTitle = styled(View).attrs<{ align?: 'left' | 'center' | 'right' }>(
  ({ align }) => {
    return {
      style: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
      },
    };
  },
)<{ align?: 'left' | 'center' | 'right' }>`
  /* Стили применяются через attrs */
`;

/**
 * Подзаголовок аккордеона
 */
export const AccordionSubtitle = styled(View).attrs<{ align?: 'left' | 'center' | 'right' }>(
  ({ align }) => {
    return {
      style: {
        fontSize: 14,
        fontWeight: '400',
        color: '#6B7280',
        marginTop: 4,
      },
    };
  },
)<{ align?: 'left' | 'center' | 'right' }>`
  /* Стили применяются через attrs */
`;

/**
 * Содержимое аккордеона
 */
export const AccordionContent = styled(View).attrs<{ align?: 'left' | 'center' | 'right' }>(
  ({ align }) => {
    const getTextAlign = () => {
      switch (align) {
        case 'center':
          return 'center';
        case 'right':
          return 'right';
        default:
          return 'left';
      }
    };

    return {
      style: {
        padding: 20,
        backgroundColor: '#FFFFFF',
      },
    };
  },
)<{ align?: 'left' | 'center' | 'right' }>`
  /* Стили применяются через attrs */
`;
