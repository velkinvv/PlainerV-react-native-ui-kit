# @plainerV/ui-native

React Native версия UI компонентов @plainerV/ui с сохранением всех стилей и функционала.

## 📦 Установка

```bash
npm install @plainerV/ui-native
```

## 🚀 Использование

### Базовый пример

```typescript
import React from 'react';
import { View } from 'react-native';
import { Button, ThemeProvider } from '@plainerV/ui-native';
import { lightTheme } from '@plainerV/ui-themes';

function App() {
  return (
    <ThemeProvider theme={lightTheme}>
      <View style={{ padding: 20 }}>
        <Button variant="primary" onPress={() => console.log('Pressed')}>
          Нажми меня
        </Button>
      </View>
    </ThemeProvider>
  );
}
```

### Button

```typescript
import { Button, ButtonVariant, Size } from '@plainerV/ui-native';

// Различные варианты
<Button variant={ButtonVariant.PRIMARY}>Primary</Button>
<Button variant={ButtonVariant.SECONDARY}>Secondary</Button>
<Button variant={ButtonVariant.OUTLINE}>Outline</Button>
<Button variant={ButtonVariant.DANGER}>Danger</Button>

// Размеры
<Button size={Size.SM}>Small</Button>
<Button size={Size.MD}>Medium</Button>
<Button size={Size.LG}>Large</Button>

// Состояния
<Button loading>Загрузка...</Button>
<Button disabled>Отключена</Button>
<Button fullWidth>Полная ширина</Button>
<Button rounded>Скругленная</Button>

// С иконками
<Button iconStart={<Icon name="plus" />}>Добавить</Button>
<Button iconEnd={<Icon name="arrow-right" />}>Далее</Button>
```

### Input

```typescript
import { Input, Size } from '@plainerV/ui-native';

// Базовое использование
<Input
  label="Email"
  placeholder="Введите email"
  value={email}
  onChangeText={setEmail}
/>

// С валидацией
<Input
  label="Пароль"
  placeholder="Введите пароль"
  value={password}
  onChangeText={setPassword}
  error={passwordError}
  helperText="Минимум 8 символов"
  required
/>

// Размеры
<Input size={Size.SM} label="Маленькое поле" />
<Input size={Size.MD} label="Среднее поле" />
<Input size={Size.LG} label="Большое поле" />

// Многострочное поле
<Input
  label="Описание"
  multiline
  numberOfLines={4}
  value={description}
  onChangeText={setDescription}
/>
```

### Typography

```typescript
import { Typography } from '@plainerV/ui-native';

// Заголовки
<Typography variant="h1">Заголовок 1</Typography>
<Typography variant="h2">Заголовок 2</Typography>
<Typography variant="h3">Заголовок 3</Typography>

// Текст
<Typography variant="body">Основной текст</Typography>
<Typography variant="caption">Подпись</Typography>

// Кастомизация
<Typography
  variant="h1"
  color="#3B82F6"
  align="center"
  fontWeight="700"
>
  Кастомный заголовок
</Typography>
```

### Card

```typescript
import { Card, CardVariant, Size } from '@plainerV/ui-native';

// Различные варианты
<Card variant={CardVariant.ELEVATED}>
  <Typography variant="h3">Заголовок</Typography>
  <Typography variant="body">Содержимое карточки</Typography>
</Card>

<Card variant={CardVariant.OUTLINED}>
  Карточка с обводкой
</Card>

<Card variant={CardVariant.FILLED}>
  Карточка с заливкой
</Card>

// Размеры и отступы
<Card size={Size.SM} padding={Size.XS}>
  Маленькая карточка
</Card>

<Card size={Size.LG} padding={Size.XL}>
  Большая карточка
</Card>

// Интерактивные карточки
<Card hoverable clickable onPress={() => console.log('Clicked')}>
  Кликабельная карточка
</Card>

<Card fullWidth>
  Карточка на всю ширину
</Card>
```

### Badge

```typescript
import { Badge, BadgeVariant, Size } from '@plainerV/ui-native';

// Различные варианты
<Badge variant={BadgeVariant.DEFAULT}>5</Badge>
<Badge variant={BadgeVariant.DEFAULT_MAIN}>Новое</Badge>
<Badge variant={BadgeVariant.DEFAULT_SUCCESS}>Успех</Badge>
<Badge variant={BadgeVariant.OUTLINE}>Обводка</Badge>

// Размеры
<Badge size={Size.SM}>SM</Badge>
<Badge size={Size.MD}>MD</Badge>
<Badge size={Size.LG}>LG</Badge>

// Dot бейдж (без текста)
<Badge isDot variant={BadgeVariant.DEFAULT} />

// Автоматическое форматирование (>9 → 9+)
<Badge>15</Badge> {/* Покажет "9+" */}

// Кликабельный бейдж
<Badge onPress={() => console.log('Badge clicked')}>
  Кликни меня
</Badge>
```

### Spinner

```typescript
import { Spinner, SpinnerVariant, Size } from '@plainerV/ui-native';

// Различные варианты
<Spinner variant={SpinnerVariant.CIRCLE} />
<Spinner variant={SpinnerVariant.DOTS} />
<Spinner variant={SpinnerVariant.BARS} />
<Spinner variant={SpinnerVariant.PULSE} />

// Размеры
<Spinner size={Size.SM} />
<Spinner size={Size.MD} />
<Spinner size={Size.LG} />

// С меткой
<Spinner label="Загрузка..." labelPosition="bottom" />
<Spinner label="Загрузка..." labelPosition="right" />

// Кастомизация
<Spinner color="#3B82F6" speed={2} />
<Spinner variant={SpinnerVariant.CIRCLE} thickness={3} />

// Центрированный
<Spinner centered />
```

### Skeleton

```typescript
import { Skeleton, SkeletonVariant, SkeletonGroupDirection } from '@plainerV/ui-native';

// Базовое использование
<Skeleton width={200} height={20} />

// Варианты
<Skeleton variant={SkeletonVariant.TEXT} />
<Skeleton variant={SkeletonVariant.AVATAR} />
<Skeleton variant={SkeletonVariant.BUTTON} />

// Формы
<Skeleton width={50} height={50} shape="circle" />
<Skeleton width={200} height={20} shape="rect" />

// Группы
<Skeleton count={3} gap={8} direction={SkeletonGroupDirection.COLUMN} />
<Skeleton count={5} gap={4} direction={SkeletonGroupDirection.ROW} />

// Кастомизация
<Skeleton width={300} height={40} borderRadius={8} animated={true} animationSpeed={2} />
```

### Divider

```typescript
import { Divider, DividerOrientation, Size } from '@plainerV/ui-native';

// Горизонтальный разделитель
<Divider />

// Вертикальный разделитель
<Divider orientation={DividerOrientation.VERTICAL} />

// Размеры
<Divider size={Size.SM} />
<Divider size={Size.MD} />
<Divider size={Size.LG} />
```

### Modal

```typescript
import { Modal, useModal, ModalSize } from '@plainerV/ui-native';
import { ButtonVariant } from '@plainerV/ui-core';

function MyComponent() {
  const { isOpen, open, close } = useModal();

  return (
    <>
      <Button onPress={open}>Открыть модальное окно</Button>
      <Modal
        isOpen={isOpen}
        onClose={close}
        title="Заголовок"
        description="Описание модального окна"
        size={ModalSize.MD}
        buttons={[
          {
            label: 'Отмена',
            variant: ButtonVariant.SECONDARY,
            onClick: close,
            placement: 'secondary',
          },
          {
            label: 'Подтвердить',
            variant: ButtonVariant.PRIMARY,
            onClick: () => {
              console.log('Подтверждено');
              close();
            },
            placement: 'primary',
          },
        ]}
      >
        <Text>Содержимое модального окна</Text>
      </Modal>
    </>
  );
}
```

### Dropdown

```typescript
import { Dropdown } from '@plainerV/ui-native';
import { Size } from '@plainerV/ui-core';

function MyComponent() {
  const [value, setValue] = useState<string | number>();

  const options = [
    { value: '1', label: 'Опция 1' },
    { value: '2', label: 'Опция 2' },
    { value: '3', label: 'Опция 3', disabled: true },
    { value: '4', label: 'Опция 4' },
  ];

  return (
    <Dropdown
      options={options}
      value={value}
      onChange={setValue}
      placeholder="Выберите опцию"
      size={Size.MD}
    />
  );
}

// Множественный выбор
function MultiSelectExample() {
  const [values, setValues] = useState<(string | number)[]>([]);

  return (
    <Dropdown
      options={options}
      value={values}
      onChange={setValues}
      multiSelect
      searchable
      searchPlaceholder="Поиск..."
    />
  );
}

// С кастомным триггером
function CustomTriggerExample() {
  return (
    <Dropdown
      options={options}
      trigger={<Button>Открыть меню</Button>}
      title="Выберите опцию"
    />
  );
}
```

### Checkbox

```typescript
import { Checkbox } from '@plainerV/ui-native';
import { Size } from '@plainerV/ui-core';

function MyComponent() {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      checked={checked}
      onChange={setChecked}
      label="Согласен с условиями"
      size={Size.MD}
    />
  );
}

// С ошибкой
<Checkbox
  checked={checked}
  onChange={setChecked}
  label="Обязательное поле"
  error="Это поле обязательно"
/>
```

### RadioButton и RadioGroup

```typescript
import { RadioButton, RadioGroup } from '@plainerV/ui-native';
import { Size } from '@plainerV/ui-core';

// Одиночная радиокнопка
function SingleRadioExample() {
  const [value, setValue] = useState('option1');

  return (
    <>
      <RadioButton
        checked={value === 'option1'}
        onChange={setValue}
        label="Опция 1"
        value="option1"
        size={Size.MD}
      />
      <RadioButton
        checked={value === 'option2'}
        onChange={setValue}
        label="Опция 2"
        value="option2"
        size={Size.MD}
      />
    </>
  );
}

// Группа радиокнопок
function RadioGroupExample() {
  const [value, setValue] = useState('option1');

  const options = [
    { value: 'option1', label: 'Опция 1' },
    { value: 'option2', label: 'Опция 2' },
    { value: 'option3', label: 'Опция 3', disabled: true },
    { value: 'option4', label: 'Опция 4' },
  ];

  return (
    <RadioGroup
      options={options}
      value={value}
      onChange={setValue}
      name="my-radio-group"
      size={Size.MD}
      helperText="Выберите одну опцию"
    />
  );
}
```

## Хуки

### useModal

```typescript
import { useModal } from '@plainerV/ui-native';

function MyComponent() {
  const { isOpen, open, close, toggle } = useModal();

  return (
    <>
      <Button onPress={open}>Открыть</Button>
      {isOpen && <Modal onClose={close}>Содержимое</Modal>}
    </>
  );
}
```

### useToast и Toast

```typescript
import { useToast, Toast, ToastPosition } from '@plainerV/ui-native';

function MyComponent() {
  const { showToast, hideToast, clearToasts } = useToast();

  return (
    <>
      {/* Добавьте Toast компонент в корень приложения */}
      <Toast position={ToastPosition.TOP} />

      <Button
        onPress={() => {
          showToast('Операция выполнена успешно', 'success', 'Успех');
        }}
      >
        Показать успех
      </Button>

      <Button
        onPress={() => {
          showToast('Произошла ошибка', 'error', 'Ошибка', 3000);
        }}
      >
        Показать ошибку
      </Button>

      <Button
        onPress={() => {
          showToast('Предупреждение', 'warning', 'Внимание');
        }}
      >
        Показать предупреждение
      </Button>

      <Button
        onPress={() => {
          showToast('Информационное сообщение', 'info');
        }}
      >
        Показать информацию
      </Button>

      <Button onPress={clearToasts}>Очистить все</Button>
    </>
  );
}
```

### useAsyncStorage

```typescript
import { useAsyncStorage } from '@plainerV/ui-native';

function MyComponent() {
  const [value, setValue, removeValue] = useAsyncStorage('myKey', 'defaultValue');

  return (
    <>
      <Input value={value} onChangeText={setValue} />
      <Button onPress={removeValue}>Очистить</Button>
    </>
  );
}
```

### useDebounce

```typescript
import { useDebounce, useDebounceCallback } from '@plainerV/ui-native';

function MyComponent() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    // Выполняется только после 500ms без изменений
    console.log('Search:', debouncedSearch);
  }, [debouncedSearch]);
}
```

### useDimensions

```typescript
import { useDimensions, useScreenSize } from '@plainerV/ui-native';

function MyComponent() {
  const { width, height } = useDimensions();
  const screenSize = useScreenSize();

  return (
    <Text>
      Окно: {width}x{height}, Экран: {screenSize.width}x{screenSize.height}
    </Text>
  );
}
```

### useMediaQuery

```typescript
import { useMediaQuery, useIsMobile, useIsTablet, useIsDesktop } from '@plainerV/ui-native';

function MyComponent() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();
  const isPortrait = useMediaQuery('(orientation: portrait)');

  return (
    <Text>
      {isMobile && 'Мобильное устройство'}
      {isTablet && 'Планшет'}
      {isDesktop && 'Десктоп'}
      {isPortrait && 'Портретная ориентация'}
    </Text>
  );
}
```

### Tabs

```typescript
import { Tabs, TabsDirection } from '@plainerV/ui-native';

function TabsExample() {
  return (
    <Tabs defaultActiveTab="tab1">
      <Tabs.List>
        <Tabs.Trigger value="tab1" label="Tab 1" />
        <Tabs.Trigger value="tab2" label="Tab 2" />
        <Tabs.Trigger value="tab3" label="Tab 3" />
      </Tabs.List>
      <Tabs.Content value="tab1">
        <Text>Content for Tab 1</Text>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <Text>Content for Tab 2</Text>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <Text>Content for Tab 3</Text>
      </Tabs.Content>
    </Tabs>
  );
}

// Вертикальные табы
<Tabs defaultActiveTab="tab1" direction={TabsDirection.VERTICAL}>
  {/* ... */}
</Tabs>
```

### Accordion

```typescript
import { Accordion } from '@plainerV/ui-native';

function AccordionExample() {
  return (
    <Accordion>
      <Accordion.Item value="item1">
        <Accordion.Trigger title="Item 1" subtitle="Subtitle" />
        <Accordion.Content>
          <Text>Content for Item 1</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item2">
        <Accordion.Trigger title="Item 2" />
        <Accordion.Content>
          <Text>Content for Item 2</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}

// С множественным открытием
<Accordion allowMultiple>
  {/* ... */}
</Accordion>
```

## 📚 Компоненты

### Доступные компоненты

- ✅ **Button** - Кнопки с различными вариантами и состояниями
- ✅ **Input** - Поля ввода с валидацией
- ✅ **Typography** - Текст и заголовки
- ✅ **Card** - Карточки для контента
- ✅ **Badge** - Бейджи и метки
- ✅ **Spinner** - Спиннеры загрузки
- ✅ **Skeleton** - Скелетоны загрузки
- ✅ **Divider** - Разделители
- ✅ **Modal** - Модальные окна
- ✅ **Dropdown** - Выпадающие списки
- ✅ **Checkbox** - Чекбоксы
- ✅ **RadioButton** - Радиокнопки
- ✅ **RadioGroup** - Группы радиокнопок
- ✅ **Switch** - Переключатели
- ✅ **Progress** - Индикаторы прогресса
- ✅ **Avatar** - Аватары пользователей
- ✅ **Tooltip** - Всплывающие подсказки
- ✅ **Toast** - Уведомления
- ✅ **Tabs** - Вкладки
- ✅ **Accordion** - Аккордеон
- ✅ **Tabs** - Вкладки
- ✅ **Accordion** - Аккордеон

### Доступные хуки

- ✅ **useModal** - Управление модальными окнами
- ✅ **useToast** - Управление уведомлениями
- ✅ **useAsyncStorage** - Работа с AsyncStorage
- ✅ **useDebounce** - Задержка выполнения операций
- ✅ **useDimensions** - Отслеживание размеров экрана
- ✅ **useMediaQuery** - Отслеживание медиа-запросов

## 🎨 Темизация

Библиотека поддерживает темизацию через `ThemeProvider`:

```typescript
import { ThemeProvider } from '@plainerV/ui-native';
import { lightTheme, darkTheme } from '@plainerV/ui-themes';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      {/* Ваши компоненты */}
    </ThemeProvider>
  );
}
```

## 🔧 Разработка

```bash
# Сборка
npm run build

# Разработка с watch
npm run dev

# Проверка типов
npm run type-check

# Линтинг
npm run lint

# Тесты
npm run test
npm run test:watch
npm run test:coverage

# Storybook
npm run storybook
npm run build-storybook
```

## 📦 Зависимости

- `react-native` >= 0.72.0
- `react-native-reanimated` >= 3.5.0
- `react-native-gesture-handler` >= 2.13.0
- `@react-native-async-storage/async-storage` >= 1.19.0
- `styled-components` >= 6.1.0
- `@plainerV/ui-themes` - общие темы
- `@plainerV/ui-core` - общая бизнес-логика

## 👤 Автор

**VelkinVV**

- Email: velkinvv@mail.ru
- GitHub: [@velkinvv](https://github.com/velkinvv)

## 📄 Лицензия

MIT
