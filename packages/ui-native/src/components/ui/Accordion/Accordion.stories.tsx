import type { Meta, StoryObj } from '@storybook/react-native';
import { Accordion } from './Accordion';
import { Text } from 'react-native';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    docs: {
      description: {
        component: 'Компонент аккордеона с поддержкой множественного открытия',
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Basic: Story = {
  render: () => (
    <Accordion>
      <Accordion.Item value="item1">
        <Accordion.Trigger title="Item 1" />
        <Accordion.Content>
          <Text>Content for Item 1</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item2">
        <Accordion.Trigger title="Item 2" />
        <Accordion.Content>
          <Text>Content for Item 2</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item3">
        <Accordion.Trigger title="Item 3" />
        <Accordion.Content>
          <Text>Content for Item 3</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const AllowMultiple: Story = {
  render: () => (
    <Accordion allowMultiple>
      <Accordion.Item value="item1">
        <Accordion.Trigger title="Item 1" />
        <Accordion.Content>
          <Text>Content for Item 1</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item2">
        <Accordion.Trigger title="Item 2" />
        <Accordion.Content>
          <Text>Content for Item 2</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const WithSubtitle: Story = {
  render: () => (
    <Accordion>
      <Accordion.Item value="item1">
        <Accordion.Trigger title="Item 1" subtitle="Subtitle for Item 1" />
        <Accordion.Content>
          <Text>Content for Item 1</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};
