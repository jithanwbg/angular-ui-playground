import type { Meta, StoryObj } from '@storybook/angular';
import { UiColorsComponent } from './colors';
const meta: Meta<UiColorsComponent> = { title:'UI/Colors', component:UiColorsComponent, tags:['autodocs'], parameters:{docs:{description:{component:'Central semantic and neutral design-system color tokens.'}}} };
export default meta;
export const Default: StoryObj<UiColorsComponent> = {};
