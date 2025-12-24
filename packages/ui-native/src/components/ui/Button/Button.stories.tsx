import type { Meta, StoryObj } from '@storybook/react-native';
import { Button } from './Button';
import { ButtonVariant } from '@plainerV/ui-core';
import { Size } from '@plainerV/ui-core';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'Компонент кнопки с различными вариантами и состояниями',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: Object.values(ButtonVariant),
      description: 'Вариант кнопки',
    },
    size: {
      control: 'select',
      options: Object.values(Size),
      description: 'Размер кнопки',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключена ли кнопка',
    },
    loading: {
      control: 'boolean',
      description: 'Состояние загрузки',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Полная ширина',
    },
    rounded: {
      control: 'boolean',
      description: 'Скругленные углы',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: ButtonVariant.PRIMARY,
    children: 'Primary Button',
    onPress: () => console.log('Pressed'),
  },
};

export const Secondary: Story = {
  args: {
    variant: ButtonVariant.SECONDARY,
    children: 'Secondary Button',
    onPress: () => console.log('Pressed'),
  },
};

export const Outline: Story = {
  args: {
    variant: ButtonVariant.OUTLINE,
    children: 'Outline Button',
    onPress: () => console.log('Pressed'),
  },
};

export const Sizes: Story = {
  render: () => (
    <>
      <Button variant={ButtonVariant.PRIMARY} size={Size.XS} onPress={() => {}}>
        XS Button
      </Button>
      <Button variant={ButtonVariant.PRIMARY} size={Size.SM} onPress={() => {}}>
        SM Button
      </Button>
      <Button variant={ButtonVariant.PRIMARY} size={Size.MD} onPress={() => {}}>
        MD Button
      </Button>
      <Button variant={ButtonVariant.PRIMARY} size={Size.LG} onPress={() => {}}>
        LG Button
      </Button>
      <Button variant={ButtonVariant.PRIMARY} size={Size.XL} onPress={() => {}}>
        XL Button
      </Button>
    </>
  ),
};

export const States: Story = {
  render: () => (
    <>
      <Button variant={ButtonVariant.PRIMARY} onPress={() => {}}>
        Normal
      </Button>
      <Button variant={ButtonVariant.PRIMARY} disabled onPress={() => {}}>
        Disabled
      </Button>
      <Button variant={ButtonVariant.PRIMARY} loading onPress={() => {}}>
        Loading
      </Button>
    </>
  ),
};
