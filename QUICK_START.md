# Быстрый старт

## Установка

```bash
# В корне monorepo
npm install

# Или в конкретном пакете
cd packages/ui-native
npm install
```

## Базовое использование

```typescript
import React from 'react';
import { View } from 'react-native';
import {
  Button,
  Input,
  Card,
  Toast,
  ThemeProvider,
  useToast,
} from '@plainerV/ui-native';
import { lightColors, lightButtonTheme } from '@plainerV/ui-themes';

function App() {
  const { showToast } = useToast();
  const theme = {
    mode: 'LIGHT',
    colors: lightColors,
    buttons: lightButtonTheme,
  };

  return (
    <ThemeProvider initialTheme={theme}>
      <View style={{ padding: 20 }}>
        <Button
          variant="PRIMARY"
          onPress={() => showToast('Успех!', 'success')}
        >
          Нажми меня
        </Button>
        <Toast position="TOP" />
      </View>
    </ThemeProvider>
  );
}
```

## Доступные компоненты

### Формы
- `Button` - Кнопки
- `Input` - Поля ввода
- `Checkbox` - Чекбоксы
- `RadioButton` / `RadioGroup` - Радиокнопки
- `Switch` - Переключатели
- `Dropdown` - Выпадающие списки

### Отображение
- `Typography` - Текст и заголовки
- `Card` - Карточки
- `Badge` - Бейджи
- `Divider` - Разделители
- `Avatar` - Аватары

### Индикаторы
- `Spinner` - Спиннеры
- `Skeleton` - Скелетоны
- `Progress` - Прогресс-бары

### Модальные окна
- `Modal` - Модальные окна
- `Tooltip` - Подсказки
- `Toast` - Уведомления

## Хуки

- `useModal` - Управление модальными окнами
- `useToast` - Управление уведомлениями
- `useAsyncStorage` - Работа с AsyncStorage
- `useDebounce` - Задержка выполнения
- `useDimensions` - Размеры экрана
- `useMediaQuery` - Медиа-запросы

## Документация

- [README.md](./README.md) - Полная документация
- [EXAMPLES.md](./EXAMPLES.md) - Примеры использования
- [COMPONENTS_LIST.md](./COMPONENTS_LIST.md) - Список компонентов
- [INSTALLATION.md](./INSTALLATION.md) - Инструкции по установке

## Структура проекта

```
mobile/
├── packages/
│   ├── ui-themes/  - Темы (light/dark)
│   ├── ui-core/    - Типы и обработчики
│   └── ui-native/  - React Native компоненты
└── README.md
```

## Поддержка

Все компоненты полностью функциональны и готовы к использованию!
