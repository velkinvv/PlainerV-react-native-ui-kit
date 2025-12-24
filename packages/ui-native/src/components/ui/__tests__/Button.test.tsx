import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';
import { ButtonVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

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

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <Button variant={ButtonVariant.PRIMARY} disabled onPress={onPress}>
        Test Button
      </Button>
    );

    fireEvent.press(getByText('Test Button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('renders with different variants', () => {
    const { rerender } = render(
      <Button variant={ButtonVariant.PRIMARY} onPress={() => {}}>
        Primary
      </Button>
    );

    rerender(
      <Button variant={ButtonVariant.SECONDARY} onPress={() => {}}>
        Secondary
      </Button>
    );

    // Компонент должен рендериться без ошибок
    expect(true).toBe(true);
  });

  it('renders with different sizes', () => {
    const { rerender } = render(
      <Button variant={ButtonVariant.PRIMARY} size={Size.SM} onPress={() => {}}>
        Small
      </Button>
    );

    rerender(
      <Button variant={ButtonVariant.PRIMARY} size={Size.LG} onPress={() => {}}>
        Large
      </Button>
    );

    // Компонент должен рендериться без ошибок
    expect(true).toBe(true);
  });
});
