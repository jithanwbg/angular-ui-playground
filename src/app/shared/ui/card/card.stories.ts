import type { Meta, StoryObj } from '@storybook/angular';
import { UiCardComponent } from './card';
const meta: Meta<UiCardComponent> = { title:'UI/Card', component:UiCardComponent, tags:['autodocs'], argTypes:{shadow:{control:'radio',options:['none','low','medium']}}, parameters:{docs:{description:{component:'Card with projected header, body and footer sections.'}}} };
export default meta;
export const Default: StoryObj<UiCardComponent> = { args:{shadow:'low',bordered:true}, render:(args)=>({props:args,template:'<ui-card [shadow]="shadow" [bordered]="bordered"><strong card-header>Card header</strong><div>Card body content.</div><span card-footer>Card footer</span></ui-card>'}) };
