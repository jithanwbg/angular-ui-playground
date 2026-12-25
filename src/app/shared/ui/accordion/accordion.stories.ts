import type { Meta, StoryObj } from '@storybook/angular';
import { UiAccordionComponent } from './accordion';

const meta: Meta<UiAccordionComponent> = {
  title: 'UI/Accordion',
  component: UiAccordionComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'A vertically stacked set of collapsible content sections.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<UiAccordionComponent>;

const items = [
  { title: 'Is it accessible?', content: 'Yes. It follows accessible disclosure patterns and supports keyboard focus.' },
  { title: 'Is it styled?', content: 'Yes. It uses the shared design-system tokens and can be extended.' },
  { title: 'Can it be disabled?', content: 'Disabled items cannot be expanded.', disabled: true },
];

export const Default: Story = {
  args: { items, defaultOpen: [0] },
};

export const Multiple: Story = {
  args: { items, multiple: true, defaultOpen: [0, 1] },
};
