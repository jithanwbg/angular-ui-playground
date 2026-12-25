import type { Meta, StoryObj } from '@storybook/angular';
import { UiButtonComponent } from './button';

const meta: Meta<UiButtonComponent> = {
  title: 'UI/Button',
  component: UiButtonComponent,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Reusable action button with variants, sizes and loading/disabled states.' } } },
  argTypes: { variant: { control: 'radio', options: ['primary', 'secondary', 'tertiary'] }, size: { control: 'radio', options: ['small', 'medium', 'large'] } },
};
export default meta;
type Story = StoryObj<UiButtonComponent>;

export const Default: Story = { args: { label: 'Button', variant: 'primary', size: 'medium' } };
export const Secondary: Story = { args: { ...Default.args, label: 'Secondary', variant: 'secondary' } };
export const Tertiary: Story = { args: { ...Default.args, label: 'Tertiary', variant: 'tertiary' } };
export const Loading: Story = { args: { ...Default.args, loading: true } };
export const Disabled: Story = { args: { ...Default.args, disabled: true } };
