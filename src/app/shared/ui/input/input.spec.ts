import { test, expect } from 'vitest';
import { UiInputComponent } from './input';
test('input emits value', () => { const c=new UiInputComponent(); let value=''; c.valueChange.subscribe(v=>value=v); const input=document.createElement('input'); input.value='test'; c.onInput({target:input} as unknown as Event); expect(value).toBe('test'); });
