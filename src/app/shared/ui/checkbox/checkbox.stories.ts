import type { Meta, StoryObj } from '@storybook/angular';
import { UiCheckboxComponent } from './checkbox';
const meta:Meta<UiCheckboxComponent>={title:'UI/Checkbox',component:UiCheckboxComponent,tags:['autodocs'],parameters:{docs:{description:{component:'Accessible checkbox with label and disabled state.'}}}};
export default meta; type Story=StoryObj<UiCheckboxComponent>;
export const Default:Story={args:{label:'Accept terms',checked:false}};
export const Checked:Story={args:{label:'Subscribed',checked:true}};
export const Disabled:Story={args:{label:'Unavailable',checked:true,disabled:true}};
