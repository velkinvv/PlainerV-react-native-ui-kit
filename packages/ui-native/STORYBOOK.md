# Storybook для React Native

## Установка

```bash
cd packages/ui-native
npm install
```

## Запуск Storybook

```bash
npm run storybook
```

Storybook будет доступен по адресу: http://localhost:6006

## Сборка Storybook

```bash
npm run build-storybook
```

## Структура

```
.storybook/
├── main.js      # Конфигурация Storybook
└── preview.js   # Глобальные настройки и декораторы

src/components/ui/
├── Button/
│   └── Button.stories.tsx
├── Tabs/
│   └── Tabs.stories.tsx
└── Accordion/
    └── Accordion.stories.tsx
```

## Создание новых stories

Создайте файл `ComponentName.stories.tsx` в папке компонента:

```typescript
import type { Meta, StoryObj } from '@storybook/react-native';
import { ComponentName } from './ComponentName';

const meta: Meta<typeof ComponentName> = {
  title: 'Components/ComponentName',
  component: ComponentName,
};

export default meta;

type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {
  args: {
    // пропсы компонента
  },
};
```

## Документация

- [Storybook для React Native](https://storybook.js.org/docs/react-native/get-started/introduction)
