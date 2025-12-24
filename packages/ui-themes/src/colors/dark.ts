/**
 * Цвета для темной темы
 */
import { primary, success, warning, danger, neutral, grey, blue, dark, red, green, orange } from './index';

export const darkColors = {
  // Основные фоновые цвета
  background: dark[700],
  backgroundSecondary: blue.A700,
  backgroundTertiary: blue[700],
  backgroundQuaternary: blue[600],
  backgroundQuinary: blue[800],

  // Специальные фоновые цвета
  card: blue.A700,
  input: blue[700],
  avatarBackground: dark[800],
  progressBackground: dark[800],
  progressTrack: grey[600],
  progressFill: success[500],
  progressValue: 'rgba(255, 255, 255, 0.8)',
  progressStatusAwait: grey[500],
  progressStatusLoading: success[400],
  progressStatusSuccess: success[500],
  progressStatusError: red[400],
  imageBackground: dark[900],

  // Текстовые цвета
  text: neutral[10],
  textSecondary: grey[300],
  textTertiary: grey[500],

  // Основные цвета
  primary: blue[400],
  primaryHover: blue[300],
  primaryActive: blue[200],
  secondary: grey[400],
  secondaryHover: grey[300],

  // Граничные цвета
  border: blue[600],
  borderSecondary: blue[700],
  borderTertiary: blue[800],

  // Состояния
  success: green[400],
  warning: orange[400],
  danger: red[400],
  info: blue[400],

  // Специальные цвета
  overlay: 'rgba(0, 0, 0, 0.7)',
  shadow: 'rgba(0, 0, 0, 0.3)',
  transparent: 'transparent',
};
