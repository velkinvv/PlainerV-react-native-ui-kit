# Тестирование

## Настройка Jest

Jest настроен для тестирования React Native компонентов.

### Конфигурация

- `jest.config.js` - основная конфигурация Jest
- `jest.setup.js` - настройка моков для React Native

### Запуск тестов

```bash
# Все тесты
npm run test

# В режиме watch
npm run test:watch

# С покрытием
npm run test:coverage
```

### Структура тестов

Тесты находятся в папке `__tests__` рядом с компонентами:

```
src/components/ui/
├── Button/
│   ├── Button.tsx
│   └── __tests__/
│       └── Button.test.tsx
```

### Пример теста

```typescript
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';
import { ButtonVariant } from '@plainerV/ui-core';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = render(
      <Button variant={ButtonVariant.PRIMARY} onPress={() => {}}>
        Test Button
      </Button>
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <Button variant={ButtonVariant.PRIMARY} onPress={onPress}>
        Test Button
      </Button>
    );

    fireEvent.press(getByText('Test Button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
```

### Моки

В `jest.setup.js` настроены моки для:
- `react-native` - базовые компоненты
- `react-native-reanimated` - анимации
- `@react-native-async-storage/async-storage` - хранилище
- `Dimensions` - размеры экрана

### Покрытие

Для просмотра покрытия кода:

```bash
npm run test:coverage
```

Отчет будет доступен в папке `coverage/`.

## Рекомендации

1. Тестируйте основные сценарии использования компонентов
2. Проверяйте обработчики событий
3. Тестируйте различные пропсы и состояния
4. Используйте `@testing-library/react-native` для рендеринга компонентов
5. Стремитесь к покрытию > 60%
