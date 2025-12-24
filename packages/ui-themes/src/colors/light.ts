/**
 * Цвета для светлой темы
 */
import { primary, success, warning, danger, neutral, grey, blue, red, green, orange } from './index';

export const lightColors = {
  // Основные фоновые цвета
  background: grey[50],
  backgroundSecondary: neutral[10],
  backgroundTertiary: grey[100],
  backgroundQuaternary: grey[200],
  backgroundQuinary: grey[50],

  // Специальные фоновые цвета
  card: neutral[10],
  input: neutral[10],
  avatarBackground: grey[100],
  progressBackground: grey[200],
  progressTrack: grey[200],
  progressFill: success[500],
  progressValue: grey[600],
  progressStatusAwait: grey[400],
  progressStatusLoading: success[400],
  progressStatusSuccess: success[500],
  progressStatusError: red[600],
  imageBackground: neutral[100],

  // Текстовые цвета
  text: grey[900],
  textSecondary: grey[600],
  textTertiary: grey[400],

  // Основные цвета
  primary: blue[600],
  primaryHover: blue[700],
  primaryActive: blue[800],
  secondary: grey[600],
  secondaryHover: grey[700],

  // Граничные цвета
  border: grey[200],
  borderSecondary: grey[300],
  borderTertiary: grey[400],

  // Состояния
  success: green[600],
  warning: orange[500],
  danger: red[600],
  info: blue[500],

  // Специальные цвета
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadow: 'rgba(0, 0, 0, 0.1)',
  transparent: 'transparent',
};
