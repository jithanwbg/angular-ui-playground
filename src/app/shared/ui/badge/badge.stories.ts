import type { Meta, StoryObj } from '@storybook/angular';
import { UiBadgeComponent } from './badge';
const meta:Meta<UiBadgeComponent>={title:'UI/Badge',component:UiBadgeComponent,tags:['autodocs'],argTypes:{variant:{control:'radio',options:['primary','success','warning','error','info']},size:{control:'radio',options:['small','medium','large']}},parameters:{docs:{description:{component:'Compact status badge with semantic variants.'}}}};
export default meta; type Story=StoryObj<UiBadgeComponent>;
export const Default:Story={args:{label:'Badge',variant:'primary',size:'medium'}};
export const Success:Story={args:{label:'Success',variant:'success'}};
export const Warning:Story={args:{label:'Warning',variant:'warning'}};
export const Error:Story={args:{label:'Error',variant:'error'}};
export const Info:Story={args:{label:'Info',variant:'info'}};
