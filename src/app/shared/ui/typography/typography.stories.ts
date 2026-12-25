import type { Meta, StoryObj } from '@storybook/angular';
import { UiTypographyComponent } from './typography';

const meta: Meta<UiTypographyComponent> = {
  title: 'UI/Typography', component: UiTypographyComponent, tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Semantic headings, paragraph and caption styles.' } } },
  argTypes: { kind: { control: 'select', options: [1,2,3,4,5,6,'paragraph','caption'] }, weight: { control: 'select', options: [300,400,500,600,700] }, align: { control: 'radio', options: ['left','center','right','justify'] } },
};
export default meta;
type Story = StoryObj<UiTypographyComponent>;
export const Heading: Story = { args: { kind: 1, weight: 700 }, render: (args) => ({ props: args, template: '<ui-typography [kind]="kind" [weight]="weight" [align]="align">Page heading</ui-typography>' }) };
export const Paragraph: Story = { args: { kind: 'paragraph' }, render: (args) => ({ props: args, template: '<ui-typography [kind]="kind" [weight]="weight" [align]="align">A reusable paragraph of text.</ui-typography>' }) };
export const Caption: Story = { args: { kind: 'caption' }, render: (args) => ({ props: args, template: '<ui-typography [kind]="kind" [weight]="weight" [align]="align">Supporting caption</ui-typography>' }) };
