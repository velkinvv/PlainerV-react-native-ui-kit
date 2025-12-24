import styled from 'styled-components/native';
import { View } from 'react-native';
import type { SkeletonGroupDirection } from '@plainerV/ui-core';

/**
 * Группа скелетонов
 */
export const SkeletonGroup = styled(View)<{ gap: number; direction: SkeletonGroupDirection }>`
  flex-direction: ${({ direction }) => (direction === SkeletonGroupDirection.ROW ? 'row' : 'column')};
  gap: ${({ gap }) => gap}px;
`;

/**
 * Обертка скелетона (используется в компоненте)
 */
export const SkeletonWrapper = styled(View)`
  /* Стили применяются напрямую в компоненте */
`;
