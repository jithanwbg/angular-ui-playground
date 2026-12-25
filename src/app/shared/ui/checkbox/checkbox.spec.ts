import { test, expect } from 'vitest';
import { UiCheckboxComponent } from './checkbox';
test('checkbox emits checked state',()=>{const c=new UiCheckboxComponent();let checked=false;c.checkedChange.subscribe(v=>checked=v);const input=document.createElement('input');input.checked=true;c.onChange({target:input} as unknown as Event);expect(checked).toBe(true);});
