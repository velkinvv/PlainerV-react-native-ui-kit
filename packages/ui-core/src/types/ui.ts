/**
 * Типы для UI компонентов
 * Базовые типы, используемые в компонентах
 */

import type { Size, ModalSize } from './sizes';

/**
 * Варианты кнопок
 */
export enum ButtonVariant {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  OUTLINE = 'OUTLINE',
  LINE = 'LINE',
  GHOST = 'GHOST',
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  SKELETON = 'SKELETON',
}

/**
 * Варианты карточек
 */
export enum CardVariant {
  ELEVATED = 'ELEVATED', // Карточка с тенью
  OUTLINED = 'OUTLINED', // Карточка с обводкой
  FILLED = 'FILLED', // Карточка с заливкой
}

/**
 * Варианты бейджей
 */
export enum BadgeVariant {
  DEFAULT = 'DEFAULT', // Красный бейдж (Danger/500)
  DEFAULT_MAIN = 'DEFAULT_MAIN', // Синий бейдж (Primary/500 main)
  DEFAULT_MAIN_INVERSION = 'DEFAULT_MAIN_INVERSION', // Белый фон с синим текстом
  DEFAULT_SUCCESS = 'DEFAULT_SUCCESS', // Зеленый бейдж (Success/500)
  DISABLE = 'DISABLE', // Серый бейдж (Gray/200)
  OUTLINE = 'OUTLINE', // Бейдж с обводкой
  OUTLINE_INVERSION = 'OUTLINE_INVERSION', // Бейдж с обводкой (инверсия)
  PRIMARY = 'PRIMARY', // Обратная совместимость
  SECONDARY = 'SECONDARY', // Обратная совместимость
  SUCCESS = 'SUCCESS', // Обратная совместимость
  WARNING = 'WARNING', // Обратная совместимость
  DANGER = 'DANGER', // Обратная совместимость
}

/**
 * Варианты модального окна
 */
export type ModalVariant = 'default' | 'danger' | 'success' | 'info';

/**
 * Варианты прогресса
 */
export enum ProgressVariant {
  LINEAR = 'LINEAR', // Линейный прогресс
  CIRCULAR = 'CIRCULAR', // Круговой прогресс
}

/**
 * Статусы прогресса
 */
export enum ProgressStatus {
  LOADING = 'LOADING', // Загрузка
  SUCCESS = 'SUCCESS', // Успех
  ERROR = 'ERROR', // Ошибка
  AWAIT = 'AWAIT', // Ожидание
}

/**
 * Пропсы кнопки модального окна
 */
export interface ModalButtonProps {
  /**
   * Текст кнопки
   */
  label: string;

  /**
   * Обработчик клика
   */
  onClick?: () => void;

  /**
   * Асинхронный обработчик клика
   */
  asyncOnClick?: () => Promise<void>;

  /**
   * Вариант кнопки
   */
  variant?: ButtonVariant;

  /**
   * Размер кнопки
   */
  size?: Size;

  /**
   * Отключена ли кнопка
   */
  disabled?: boolean;

  /**
   * Состояние загрузки
   */
  loading?: boolean;

  /**
   * Текст при загрузке
   */
  loadingLabel?: string;

  /**
   * Размещение (primary - справа, secondary - слева)
   */
  placement?: 'primary' | 'secondary';
}

/**
 * Пропсы модального окна
 */
export interface ModalProps {
  /**
   * Открыто ли модальное окно
   */
  isOpen: boolean;

  /**
   * Обработчик закрытия
   */
  onClose: () => void;

  /**
   * Заголовок
   */
  title?: string;

  /**
   * Описание
   */
  description?: string;

  /**
   * Кастомный контент
   */
  content?: React.ReactNode;

  /**
   * Кнопки
   */
  buttons?: ModalButtonProps[];

  /**
   * Размер модального окна
   */
  size?: ModalSize;

  /**
   * Вариант модального окна
   */
  modalVariant?: ModalVariant;

  /**
   * Закрывать при клике на оверлей
   */
  closeOnOverlayClick?: boolean;

  /**
   * Показывать кнопку закрытия
   */
  showCloseButton?: boolean;

  /**
   * Иконка в заголовке
   */
  headerIcon?: React.ReactNode;

  /**
   * Иконка в контенте
   */
  contentIcon?: React.ReactNode;

  /**
   * Кастомный слот для заголовка
   */
  headerSlot?: React.ReactNode;

  /**
   * Кастомный слот для футера
   */
  footerSlot?: React.ReactNode;

  /**
   * Кастомный слот для кнопок
   */
  buttonsSlot?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;

  /**
   * Дочерние элементы
   */
  children?: React.ReactNode;
}

/**
 * Опция для Dropdown
 */
export interface DropdownOption {
  /**
   * Значение опции
   */
  value: string | number;

  /**
   * Текст опции
   */
  label: string;

  /**
   * Отключена ли опция
   */
  disabled?: boolean;

  /**
   * Иконка опции
   */
  icon?: React.ReactNode;
}

/**
 * Пропсы Dropdown
 */
export interface DropdownProps {
  /**
   * Опции для выбора
   */
  options: DropdownOption[];

  /**
   * Выбранное значение
   */
  value?: string | number | (string | number)[];

  /**
   * Обработчик изменения
   */
  onChange?: (value: string | number | (string | number)[]) => void;

  /**
   * Плейсхолдер
   */
  placeholder?: string;

  /**
   * Отключен ли dropdown
   */
  disabled?: boolean;

  /**
   * Размер
   */
  size?: Size;

  /**
   * Множественный выбор
   */
  multiSelect?: boolean;

  /**
   * Поиск
   */
  searchable?: boolean;

  /**
   * Плейсхолдер поиска
   */
  searchPlaceholder?: string;

  /**
   * Заголовок
   */
  title?: string;

  /**
   * Кастомный триггер
   */
  trigger?: React.ReactNode;

  /**
   * Пропсы кнопки триггера
   */
  buttonProps?: {
    variant?: ButtonVariant;
    fullWidth?: boolean;
  };

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы Checkbox
 */
export interface CheckboxProps {
  /**
   * Отмечен ли чекбокс
   */
  checked?: boolean;

  /**
   * Обработчик изменения
   */
  onChange?: (checked: boolean) => void;

  /**
   * Текстовая метка
   */
  label?: string;

  /**
   * Отключить чекбокс
   */
  disabled?: boolean;

  /**
   * Размер чекбокса
   */
  size?: Size;

  /**
   * Сообщение об ошибке
   */
  error?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы RadioButton
 */
export interface RadioButtonProps {
  /**
   * Выбрана ли радиокнопка
   */
  checked?: boolean;

  /**
   * Обработчик изменения
   */
  onChange?: (value: string) => void;

  /**
   * Текстовая метка
   */
  label?: string;

  /**
   * Отключить радиокнопку
   */
  disabled?: boolean;

  /**
   * Размер радиокнопки
   */
  size?: Size;

  /**
   * Имя группы
   */
  name?: string;

  /**
   * Значение
   */
  value?: string;

  /**
   * Сообщение об ошибке
   */
  error?: string;

  /**
   * Вспомогательный текст
   */
  helperText?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Опция для RadioGroup
 */
export interface RadioGroupOption {
  /**
   * Значение опции
   */
  value: string;

  /**
   * Текст опции
   */
  label: string;

  /**
   * Отключена ли опция
   */
  disabled?: boolean;
}

/**
 * Пропсы RadioGroup
 */
export interface RadioGroupProps {
  /**
   * Опции для выбора
   */
  options: RadioGroupOption[];

  /**
   * Выбранное значение
   */
  value?: string;

  /**
   * Обработчик изменения
   */
  onChange?: (value: string) => void;

  /**
   * Имя группы
   */
  name?: string;

  /**
   * Отключить всю группу
   */
  disabled?: boolean;

  /**
   * Размер
   */
  size?: Size;

  /**
   * Сообщение об ошибке
   */
  error?: string;

  /**
   * Вспомогательный текст
   */
  helperText?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы Switch
 */
export interface SwitchProps {
  /**
   * Включен ли переключатель
   */
  checked?: boolean;

  /**
   * Обработчик изменения
   */
  onChange?: (checked: boolean) => void;

  /**
   * Текстовая метка
   */
  label?: string;

  /**
   * Отключить переключатель
   */
  disabled?: boolean;

  /**
   * Размер переключателя
   */
  size?: Size;

  /**
   * Сообщение об ошибке
   */
  error?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Состояния аватара
 */
export enum AvatarState {
  OFFLINE = 'OFFLINE', // Офлайн состояние (обычный аватар)
  AVATAR = 'AVATAR', // Состояние с текстом (например, +4)
  CLOSE = 'CLOSE', // Состояние с кнопкой закрытия
  PIN = 'PIN', // Состояние с иконкой закрепления
  SUB = 'SUB', // Состояние с иконкой подписки
  CONTACT = 'CONTACT', // Состояние с иконкой контакта
  LIKE = 'LIKE', // Состояние с иконкой лайка
  UNPIN = 'UNPIN', // Состояние с иконкой открепления
}

/**
 * Статусы аватара
 */
export enum AvatarStatus {
  ONLINE = 'ONLINE', // Онлайн статус (зеленая точка)
  OFFLINE = 'OFFLINE', // Офлайн статус (серая точка)
  DANGER = 'DANGER', // Опасный статус (красная точка)
  WARNING = 'WARNING', // Предупреждающий статус (желтая точка)
}

/**
 * Позиции тултипа
 */
export enum TooltipPosition {
  TOP = 'TOP', // Сверху
  BOTTOM = 'BOTTOM', // Снизу
  LEFT = 'LEFT', // Слева
  RIGHT = 'RIGHT', // Справа
}

/**
 * Пропсы Avatar
 */
export interface AvatarProps {
  /**
   * Уникальный идентификатор аватара
   */
  id?: string;

  /**
   * URL изображения
   */
  src?: string;

  /**
   * Альтернативный текст
   */
  alt?: string;

  /**
   * Размер аватара
   */
  size?: Size;

  /**
   * Кастомный fallback
   */
  fallback?: React.ReactNode;

  /**
   * Обработчик клика
   */
  onClick?: (id?: string) => void;

  /**
   * Состояние аватара
   */
  state?: AvatarState;

  /**
   * Текст для состояния AVATAR
   */
  text?: string;

  /**
   * Кастомная иконка
   */
  icon?: React.ReactNode;

  /**
   * Статус пользователя
   */
  status?: AvatarStatus;

  /**
   * Количество сообщений для отображения в Badge
   */
  messageCount?: number;

  /**
   * Обработчик клика по иконке
   */
  onIconClick?: () => void;

  /**
   * Имя пользователя для генерации инициалов и цвета
   */
  userName?: string;

  /**
   * Отображение тултипа
   */
  showTooltip?: boolean;

  /**
   * Кастомный текст для тултипа
   */
  tooltipText?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Типы уведомлений
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Позиции Toast
 */
export enum ToastPosition {
  TOP = 'TOP', // Сверху
  TOP_LEFT = 'TOP_LEFT', // Сверху слева
  TOP_RIGHT = 'TOP_RIGHT', // Сверху справа
  BOTTOM = 'BOTTOM', // Снизу
  BOTTOM_LEFT = 'BOTTOM_LEFT', // Снизу слева
  BOTTOM_RIGHT = 'BOTTOM_RIGHT', // Снизу справа
}

/**
 * Пропсы Toast
 */
export interface ToastProps {
  /**
   * Массив уведомлений (из useToast)
   */
  toasts?: Array<{
    id: string;
    type: ToastType;
    message: string;
    title?: string;
    duration?: number;
    isVisible: boolean;
  }>;

  /**
   * Позиция отображения
   */
  position?: ToastPosition;

  /**
   * Обработчик закрытия уведомления
   */
  onHide?: (id: string) => void;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Направление табов
 */
export enum TabsDirection {
  HORIZONTAL = 'HORIZONTAL', // Горизонтальное
  VERTICAL = 'VERTICAL', // Вертикальное
}

/**
 * Позиция табов в вертикальном режиме
 */
export enum TabsVerticalPosition {
  START = 'START', // Табы слева от контента
  END = 'END', // Табы справа от контента
}

/**
 * Пропсы Tabs
 */
export interface TabsProps {
  /**
   * Активная вкладка по умолчанию
   */
  defaultActiveTab?: string;

  /**
   * Обработчик изменения активной вкладки
   */
  onChange?: (activeTab: string) => void;

  /**
   * Направление отображения табов
   */
  direction?: TabsDirection;

  /**
   * Позиция табов в вертикальном режиме
   */
  tabsPosition?: TabsVerticalPosition;

  /**
   * Дочерние элементы
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы Accordion
 */
export interface AccordionProps {
  /**
   * Открыт ли по умолчанию
   */
  defaultOpen?: boolean;

  /**
   * Позволяет открывать несколько элементов одновременно
   */
  allowMultiple?: boolean;

  /**
   * Автоматически закрывать другие элементы при открытии нового
   */
  autoClose?: boolean;

  /**
   * Обработчик изменения состояния
   */
  onChange?: (isOpen: boolean) => void;

  /**
   * Дочерние элементы
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы Tooltip
 */
export interface TooltipProps {
  /**
   * Содержимое тултипа
   */
  content: React.ReactNode;

  /**
   * Позиция тултипа
   */
  position?: TooltipPosition;

  /**
   * Размер тултипа
   */
  size?: Size;

  /**
   * Задержка показа (мс)
   */
  delay?: number;

  /**
   * Отключить тултип
   */
  disabled?: boolean;

  /**
   * Дочерние элементы (триггер)
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы Progress
 */
export interface ProgressProps {
  /**
   * Текущее значение прогресса (0-100)
   */
  value?: number;

  /**
   * Максимальное значение (по умолчанию 100)
   */
  max?: number;

  /**
   * Размер компонента
   */
  size?: Size;

  /**
   * Вариант отображения
   */
  variant?: ProgressVariant | 'linear' | 'circular';

  /**
   * Статус прогресса
   */
  status?: ProgressStatus | 'loading' | 'success' | 'error' | 'await';

  /**
   * Неопределенный режим (анимация загрузки)
   */
  indeterminate?: boolean;

  /**
   * Показывать значение
   */
  showValue?: boolean;

  /**
   * Метка
   */
  label?: string;

  /**
   * Цвет трека
   */
  trackColor?: string;

  /**
   * Цвет прогресса
   */
  progressColor?: string;

  /**
   * Анимированный
   */
  animated?: boolean;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Базовые пропсы для кнопки
 */
export interface ButtonProps {
  /**
   * Содержимое кнопки
   */
  children?: React.ReactNode;

  /**
   * Вариант кнопки
   */
  variant?: ButtonVariant;

  /**
   * Размер кнопки
   */
  size?: Size;

  /**
   * Отключена ли кнопка
   */
  disabled?: boolean;

  /**
   * Состояние загрузки
   */
  loading?: boolean;

  /**
   * Полная ширина
   */
  fullWidth?: boolean;

  /**
   * Скругленные углы
   */
  rounded?: boolean;

  /**
   * Иконка в начале
   */
  iconStart?: React.ReactNode;

  /**
   * Иконка в конце
   */
  iconEnd?: React.ReactNode;

  /**
   * Обработчик клика
   */
  onPress?: () => void;

  /**
   * Дополнительный класс
   */
  className?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы для поля ввода
 */
export interface InputProps {
  /**
   * Метка поля
   */
  label?: string;

  /**
   * Плейсхолдер
   */
  placeholder?: string;

  /**
   * Значение поля
   */
  value?: string;

  /**
   * Обработчик изменения текста
   */
  onChangeText?: (text: string) => void;

  /**
   * Текст ошибки
   */
  error?: string;

  /**
   * Вспомогательный текст
   */
  helperText?: string;

  /**
   * Отключено ли поле
   */
  disabled?: boolean;

  /**
   * Обязательное ли поле
   */
  required?: boolean;

  /**
   * Размер поля
   */
  size?: Size;

  /**
   * Многострочное поле
   */
  multiline?: boolean;

  /**
   * Количество строк (для multiline)
   */
  numberOfLines?: number;

  /**
   * Обработчик фокуса
   */
  onFocus?: () => void;

  /**
   * Обработчик потери фокуса
   */
  onBlur?: () => void;

  /**
   * Дополнительные стили
   */
  style?: any;

  /**
   * Другие пропсы TextInput
   */
  [key: string]: any;
}

/**
 * Варианты типографики
 */
export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'body'
  | 'caption'
  | 'overline';

/**
 * Пропсы для типографики
 */
export interface TypographyProps {
  /**
   * Вариант типографики
   */
  variant?: TypographyVariant;

  /**
   * Цвет текста
   */
  color?: string;

  /**
   * Выравнивание текста
   */
  align?: 'left' | 'center' | 'right' | 'justify';

  /**
   * Вес шрифта
   */
  fontWeight?: string | number;

  /**
   * Размер шрифта
   */
  fontSize?: string;

  /**
   * Содержимое
   */
  children?: React.ReactNode;

  /**
   * Дополнительные стили
   */
  style?: any;

  /**
   * Другие пропсы Text
   */
  [key: string]: any;
}

/**
 * Пропсы для карточки
 */
export interface CardProps {
  /**
   * Содержимое карточки
   */
  children?: React.ReactNode;

  /**
   * Вариант карточки
   */
  variant?: CardVariant;

  /**
   * Размер карточки
   */
  size?: Size;

  /**
   * Внутренние отступы
   */
  padding?: Size;

  /**
   * Эффект при наведении
   */
  hoverable?: boolean;

  /**
   * Кликабельность
   */
  clickable?: boolean;

  /**
   * Полная ширина
   */
  fullWidth?: boolean;

  /**
   * Обработчик клика
   */
  onPress?: () => void;

  /**
   * Дополнительный класс
   */
  className?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Пропсы для бейджа
 */
export interface BadgeProps {
  /**
   * Содержимое бейджа
   */
  children?: React.ReactNode;

  /**
   * Вариант бейджа
   */
  variant?: BadgeVariant;

  /**
   * Размер бейджа
   */
  size?: Size;

  /**
   * Специальный dot размер (8x8px без текста)
   */
  isDot?: boolean;

  /**
   * Скругленные углы (по умолчанию true)
   */
  rounded?: boolean;

  /**
   * Обработчик клика
   */
  onPress?: () => void;

  /**
   * Дополнительный класс
   */
  className?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Варианты спиннера
 */
export enum SpinnerVariant {
  CIRCLE = 'CIRCLE', // Классический круглый спиннер (по умолчанию)
  DOTS = 'DOTS', // Точки
  BARS = 'BARS', // Полосы
  PULSE = 'PULSE', // Пульсирующий круг
}

/**
 * Пропсы спиннера
 */
export interface SpinnerProps {
  /**
   * Размер спиннера
   */
  size?: Size;

  /**
   * Цвет спиннера
   */
  color?: string;

  /**
   * Вариант спиннера
   */
  variant?: SpinnerVariant;

  /**
   * Скорость анимации
   */
  speed?: number;

  /**
   * Толщина границы (для CIRCLE)
   */
  thickness?: number;

  /**
   * Текст рядом со спиннером
   */
  label?: string;

  /**
   * Позиция текста
   */
  labelPosition?: 'top' | 'bottom' | 'left' | 'right';

  /**
   * Центрировать спиннер
   */
  centered?: boolean;

  /**
   * ARIA метка
   */
  ariaLabel?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Варианты скелетона
 */
export enum SkeletonVariant {
  TEXT = 'TEXT',
  AVATAR = 'AVATAR',
  BUTTON = 'BUTTON',
  CUSTOM = 'CUSTOM',
}

/**
 * Направление группы скелетонов
 */
export enum SkeletonGroupDirection {
  ROW = 'ROW',
  COLUMN = 'COLUMN',
}

/**
 * Пропсы скелетона
 */
export interface SkeletonProps {
  /**
   * Ширина
   */
  width?: number | string;

  /**
   * Высота
   */
  height?: number | string;

  /**
   * Форма (rect или circle)
   */
  shape?: 'rect' | 'circle';

  /**
   * Анимированный
   */
  animated?: boolean;

  /**
   * Скорость анимации
   */
  animationSpeed?: number;

  /**
   * Количество элементов
   */
  count?: number;

  /**
   * Инлайн режим
   */
  inline?: boolean;

  /**
   * Отступ между элементами
   */
  gap?: number;

  /**
   * Направление группы
   */
  direction?: SkeletonGroupDirection;

  /**
   * Вариант скелетона
   */
  variant?: SkeletonVariant;

  /**
   * Радиус скругления
   */
  borderRadius?: number | string;

  /**
   * ARIA метка
   */
  ariaLabel?: string;

  /**
   * Дополнительные стили
   */
  style?: any;
}

/**
 * Ориентация разделителя
 */
export enum DividerOrientation {
  HORIZONTAL = 'HORIZONTAL', // Горизонтальный
  VERTICAL = 'VERTICAL', // Вертикальный
}

/**
 * Пропсы разделителя
 */
export interface DividerProps {
  /**
   * Ориентация разделителя
   */
  orientation?: DividerOrientation;

  /**
   * Размер разделителя
   */
  size?: Size;

  /**
   * Дополнительные стили
   */
  style?: any;
}
