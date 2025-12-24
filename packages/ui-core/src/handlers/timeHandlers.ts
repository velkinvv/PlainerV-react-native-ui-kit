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
 * Хендлеры для работы со временем
 * Платформо-независимая версия
 */

export interface TimeParseResult {
  time: Date | null;
  isValid: boolean;
  error?: string;
}

/**
 * Проверяет, является ли время валидным
 * @param time - время для проверки
 * @returns true если время валидно
 */
export const isValidTime = (time: Date): boolean => {
  return !isNaN(time.getTime());
};

/**
 * Парсит время из различных форматов
 * Поддерживаемые форматы:
 * - HH:mm, HH:mm:ss, HH:mm:ss.SSS
 * - HH.mm, HH.mm.ss, HH.mm.ss.SSS
 * - HH/mm, HH/mm/ss, HH/mm/ss/SSS
 * - ISO строки (с датой и временем)
 * - Timestamp (число или строка)
 * - Объект Date
 * @param input - входное значение
 * @returns результат парсинга
 */
export const parseTime = (input: string | number | Date | null | undefined): TimeParseResult => {
  // Обработка null/undefined
  if (input === null || input === undefined) {
    return { time: null, isValid: false, error: 'Пустое значение' };
  }

  // Если уже объект Date
  if (input instanceof Date) {
    return isValidTime(input)
      ? { time: input, isValid: true }
      : { time: null, isValid: false, error: 'Невалидное время' };
  }

  // Если число (timestamp)
  if (typeof input === 'number') {
    const time = new Date(input);
    return isValidTime(time)
      ? { time, isValid: true }
      : { time: null, isValid: false, error: 'Невалидный timestamp' };
  }

  // Если строка
  if (typeof input === 'string') {
    // Пробуем различные форматы времени
    const timeFormats = ['HH:mm', 'HH:mm:ss', 'HH:mm:ss.SSS', 'HH.mm', 'HH.mm.ss', 'HH/mm'];

    for (const format of timeFormats) {
      const parsed = dayjs(input, format, true);
      if (parsed.isValid()) {
        const time = parsed.toDate();
        return isValidTime(time) ? { time, isValid: true } : { time: null, isValid: false };
      }
    }

    // Пробуем ISO формат
    const isoParsed = dayjs(input);
    if (isoParsed.isValid()) {
      const time = isoParsed.toDate();
      return isValidTime(time) ? { time, isValid: true } : { time: null, isValid: false };
    }

    return { time: null, isValid: false, error: 'Не удалось распарсить время' };
  }

  return { time: null, isValid: false, error: 'Неподдерживаемый тип данных' };
};

/**
 * Форматирует время в строку
 * @param time - время для форматирования
 * @param format - формат (по умолчанию HH:mm)
 * @returns отформатированная строка
 */
export const formatTime = (time: Date | null, format: string = 'HH:mm'): string => {
  if (!time || !isValidTime(time)) {
    return '';
  }
  return dayjs(time).format(format);
};
