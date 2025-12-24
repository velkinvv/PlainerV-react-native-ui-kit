import React, { useState, useMemo } from 'react';
import { FlatList, View, Text, Pressable } from 'react-native';
import { Modal } from '../Modal';
import { Button } from '../Button';
import { Input } from '../Input';
import { Typography } from '../Typography';
import { useModal } from '../../../hooks/useModal';
import {
  DropdownContainer,
  DropdownItem,
  DropdownItemText,
  DropdownItemIcon,
  DropdownSearchContainer,
} from './Dropdown.style';
import type { DropdownProps, DropdownOption } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';
import { ModalSize } from '@plainerV/ui-core';
import { ButtonVariant } from '@plainerV/ui-core';

/**
 * Компонент выпадающего списка для React Native
 * @param options - опции для выбора
 * @param value - выбранное значение
 * @param onChange - обработчик изменения
 * @param placeholder - плейсхолдер
 * @param disabled - отключен ли dropdown
 * @param size - размер
 * @param multiSelect - множественный выбор
 * @param searchable - поиск
 * @param searchPlaceholder - плейсхолдер поиска
 * @param title - заголовок
 * @param trigger - кастомный триггер
 * @param buttonProps - пропсы кнопки триггера
 */
export const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Выберите опцию',
  disabled = false,
  size = Size.MD,
  multiSelect = false,
  searchable = false,
  searchPlaceholder = 'Поиск...',
  title,
  trigger,
  buttonProps,
  style,
}) => {
  const { isOpen, open, close } = useModal();
  const [searchValue, setSearchValue] = useState('');

  // Фильтрация опций по поиску
  const filteredOptions = useMemo(() => {
    if (!searchable || !searchValue) {
      return options;
    }
    return options.filter(option =>
      option.label.toLowerCase().includes(searchValue.toLowerCase()),
    );
  }, [options, searchValue, searchable]);

  // Получение выбранных опций
  const selectedOptions = useMemo(() => {
    if (multiSelect && Array.isArray(value)) {
      return options.filter(option => value.includes(option.value));
    }
    if (!multiSelect && value !== undefined) {
      return options.filter(option => option.value === value);
    }
    return [];
  }, [options, value, multiSelect]);

  // Текст для отображения на триггере
  const triggerText = useMemo(() => {
    if (selectedOptions.length === 0) {
      return placeholder;
    }
    if (multiSelect) {
      if (selectedOptions.length === 1) {
        return selectedOptions[0].label;
      }
      return `Выбрано: ${selectedOptions.length}`;
    }
    return selectedOptions[0].label;
  }, [selectedOptions, placeholder, multiSelect]);

  // Обработка выбора опции
  const handleSelect = (option: DropdownOption) => {
    if (option.disabled) {
      return;
    }

    if (multiSelect) {
      const currentValue = Array.isArray(value) ? value : [];
      const newValue = currentValue.includes(option.value)
        ? currentValue.filter(v => v !== option.value)
        : [...currentValue, option.value];
      onChange?.(newValue);
    } else {
      onChange?.(option.value);
      close();
    }
  };

  // Проверка, выбрана ли опция
  const isSelected = (option: DropdownOption) => {
    if (multiSelect && Array.isArray(value)) {
      return value.includes(option.value);
    }
    return value === option.value;
  };

  // Рендер элемента списка
  const renderItem = ({ item }: { item: DropdownOption }) => {
    const selected = isSelected(item);

    return (
      <DropdownItem
        onPress={() => handleSelect(item)}
        disabled={item.disabled}
        selected={selected}
        size={size}
      >
        {item.icon && <DropdownItemIcon>{item.icon}</DropdownItemIcon>}
        <DropdownItemText selected={selected} disabled={item.disabled}>
          {item.label}
        </DropdownItemText>
        {selected && multiSelect && (
          <Text style={{ fontSize: 16, color: '#3B82F6' }}>✓</Text>
        )}
      </DropdownItem>
    );
  };

  return (
    <DropdownContainer style={style}>
      {trigger ? (
        <Pressable onPress={disabled ? undefined : open} disabled={disabled}>
          {trigger}
        </Pressable>
      ) : (
        <Button
          variant={buttonProps?.variant || ButtonVariant.OUTLINE}
          size={size}
          fullWidth={buttonProps?.fullWidth}
          disabled={disabled}
          onPress={open}
          iconEnd={
            <Text style={{ fontSize: 12, color: '#6B7280' }}>
              {isOpen ? '▲' : '▼'}
            </Text>
          }
        >
          {triggerText}
        </Button>
      )}

      <Modal
        isOpen={isOpen}
        onClose={close}
        title={title || 'Выберите опцию'}
        size={ModalSize.MD}
        closeOnOverlayClick
        showCloseButton
      >
        {searchable && (
          <DropdownSearchContainer>
            <Input
              placeholder={searchPlaceholder}
              value={searchValue}
              onChangeText={setSearchValue}
              size={size}
            />
          </DropdownSearchContainer>
        )}

        {filteredOptions.length === 0 ? (
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Typography variant="body" color="#6B7280">
              Нет данных
            </Typography>
          </View>
        ) : (
          <FlatList
            data={filteredOptions}
            renderItem={renderItem}
            keyExtractor={item => String(item.value)}
            style={{ maxHeight: 300 }}
            showsVerticalScrollIndicator={true}
          />
        )}

        {multiSelect && selectedOptions.length > 0 && (
          <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: '#E5E7EB' }}>
            <Typography variant="caption" color="#6B7280">
              Выбрано: {selectedOptions.length}
            </Typography>
          </View>
        )}
      </Modal>
    </DropdownContainer>
  );
};

Dropdown.displayName = 'Dropdown';
