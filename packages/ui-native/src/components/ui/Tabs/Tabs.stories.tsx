import type { Meta, StoryObj } from '@storybook/react-native';
import { Tabs } from './Tabs';
import { TabsDirection } from '@plainerV/ui-core';
import { Text, View } from 'react-native';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component: 'Компонент вкладок с поддержкой горизонтального и вертикального режимов',
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Horizontal: Story = {
  render: () => (
    <Tabs defaultActiveTab="tab1">
      <Tabs.List>
        <Tabs.Trigger value="tab1" label="Tab 1" />
        <Tabs.Trigger value="tab2" label="Tab 2" />
        <Tabs.Trigger value="tab3" label="Tab 3" />
      </Tabs.List>
      <Tabs.Content value="tab1">
        <Text>Content for Tab 1</Text>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <Text>Content for Tab 2</Text>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <Text>Content for Tab 3</Text>
      </Tabs.Content>
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultActiveTab="tab1" direction={TabsDirection.VERTICAL}>
      <Tabs.List>
        <Tabs.Trigger value="tab1" label="Tab 1" />
        <Tabs.Trigger value="tab2" label="Tab 2" />
        <Tabs.Trigger value="tab3" label="Tab 3" />
      </Tabs.List>
      <Tabs.Content value="tab1">
        <Text>Content for Tab 1</Text>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <Text>Content for Tab 2</Text>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <Text>Content for Tab 3</Text>
      </Tabs.Content>
    </Tabs>
  ),
};
