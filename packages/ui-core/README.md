# @plainerV/ui-core

Общая бизнес-логика для @plainerV/ui, используемая как web, так и native версиями.

## 📦 Установка

```bash
npm install @plainerV/ui-core
```

## 🎯 Использование

### Обработчики

```typescript
import { parseDate, parseDateRange, isValidDate } from '@plainerV/ui-core';

// Парсинг даты
const result = parseDate('06.08.2025');
if (result.isValid) {
  console.log(result.date);
}

// Парсинг диапазона дат
const range = parseDateRange('06.08.2025 — 14.08.2025');
console.log(range.start, range.end);
```

### Типы

```typescript
import { Size, ModalSize, IconSize } from '@plainerV/ui-core';
```

## 📚 Структура

- `handlers/` - Обработчики (dateHandlers, timeHandlers и др.)
- `types/` - TypeScript типы

## 🔧 Разработка

```bash
# Сборка
npm run build

# Разработка с watch
npm run dev

# Проверка типов
npm run type-check

# Тесты
npm run test
```

## 👤 Автор

**VelkinVV**

- Email: velkinvv@mail.ru
- GitHub: [@velkinvv](https://github.com/velkinvv)

## 📄 Лицензия

MIT
