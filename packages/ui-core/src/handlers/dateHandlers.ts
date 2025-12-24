import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
import localeData from 'dayjs/plugin/localeData.js';
import isBetween from 'dayjs/plugin/isBetween.js';
import 'dayjs/locale/ru.js';

// Расширяем dayjs плагинами
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(localeData);
dayjs.extend(isBetween);

// Устанавливаем русскую локаль
dayjs.locale('ru');

/**
 * Хендлеры для работы с датами
 * Платформо-независимая версия
 */

export interface DateParseResult {
  date: Date | null;
  isValid: boolean;
  error?: string;
}

/**
 * Проверяет, является ли дата валидной
 */
export const isValidDate = (date: Date): boolean => {
  return !isNaN(date.getTime()) && date.getFullYear() >= 1900 && date.getFullYear() <= 2100;
};

/**
 * Парсит дату из различных форматов
 * Поддерживаемые форматы:
 * - DD.MM.YYYY, DD-MM-YYYY, DD/MM/YYYY
 * - YYYY-MM-DD, YYYY.MM.DD, YYYY/MM/DD
 * - ISO строки (с временем и часовым поясом)
 * - Timestamp (число или строка)
 * - UTC строки
 * - Объект Date
 */
export const parseDate = (input: string | number | Date | null | undefined): DateParseResult => {
  // Обработка null/undefined
  if (input === null || input === undefined) {
    return { date: null, isValid: false, error: 'Пустое значение' };
  }

  // Если уже объект Date
  if (input instanceof Date) {
    return isValidDate(input)
      ? { date: input, isValid: true }
      : { date: null, isValid: false, error: 'Невалидная дата' };
  }

  // Если число (timestamp)
  if (typeof input === 'number') {
    const date = new Date(input);
    return isValidDate(date)
      ? { date, isValid: true }
      : { date: null, isValid: false, error: 'Невалидный timestamp' };
  }

  // Если строка
  if (typeof input === 'string') {
    // Пробуем различные форматы
    const formats = [
      'DD.MM.YYYY',
      'DD-MM-YYYY',
      'DD/MM/YYYY',
      'YYYY-MM-DD',
      'YYYY.MM.DD',
      'YYYY/MM/DD',
    ];

    // Пробуем парсить с форматами
    for (const format of formats) {
      const parsed = dayjs(input, format, true);
      if (parsed.isValid()) {
        const date = parsed.toDate();
        return isValidDate(date) ? { date, isValid: true } : { date: null, isValid: false };
      }
    }

    // Пробуем ISO формат
    const isoParsed = dayjs(input);
    if (isoParsed.isValid()) {
      const date = isoParsed.toDate();
      return isValidDate(date) ? { date, isValid: true } : { date: null, isValid: false };
    }

    return { date: null, isValid: false, error: 'Не удалось распарсить дату' };
  }

  return { date: null, isValid: false, error: 'Неподдерживаемый тип данных' };
};

/**
 * Парсит диапазон дат из строки
 * Формат: "DD.MM.YYYY — DD.MM.YYYY" или "DD.MM.YYYY - DD.MM.YYYY"
 */
export const parseDateRange = (
  input: string,
): { start: Date | null; end: Date | null } => {
  if (!input || typeof input !== 'string') {
    return { start: null, end: null };
  }

  // Разделяем по разделителю (— или -)
  const separators = [' — ', ' - ', '—', '-'];
  let parts: string[] = [];

  for (const sep of separators) {
    if (input.includes(sep)) {
      parts = input.split(sep).map(p => p.trim());
      break;
    }
  }

  if (parts.length !== 2) {
    return { start: null, end: null };
  }

  const startResult = parseDate(parts[0]);
  const endResult = parseDate(parts[1]);

  return {
    start: startResult.isValid ? startResult.date : null,
    end: endResult.isValid ? endResult.date : null,
  };
};
