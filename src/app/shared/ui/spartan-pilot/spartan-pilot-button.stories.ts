import type { Meta, StoryObj } from '@storybook/angular';
import { SpartanPilotButtonComponent } from './spartan-pilot-button';

const meta: Meta<SpartanPilotButtonComponent> = {
  title: 'Pilot/Spartan Button',
  component: SpartanPilotButtonComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Storybook-only pilot using Spartan brain behavior and Tailwind/Helm-style ownership. This is not migrated into application runtime.' } },
  },
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<SpartanPilotButtonComponent>;

export const Primary: Story = {
  args: { variant: 'primary', disabled: false },
  render: (args) => ({ props: args, template: '<div class="spartan-pilot-root"><spartan-pilot-button [variant]="variant" [disabled]="disabled">Continue</spartan-pilot-button></div>' }),
};

export const Secondary: Story = {
  args: { variant: 'secondary', disabled: false },
  render: (args) => ({ props: args, template: '<div class="spartan-pilot-root"><spartan-pilot-button [variant]="variant" [disabled]="disabled">Cancel</spartan-pilot-button></div>' }),
};

export const Disabled: Story = {
  args: { variant: 'primary', disabled: true },
  render: (args) => ({ props: args, template: '<div class="spartan-pilot-root"><spartan-pilot-button [variant]="variant" [disabled]="disabled">Disabled</spartan-pilot-button></div>' }),
};
