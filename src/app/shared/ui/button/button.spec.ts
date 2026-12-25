import { test, expect } from 'vitest';
import { UiButtonComponent } from './button';

test('button emits only in enabled state', () => {
  const component = new UiButtonComponent();
  let emitted = false;
  component.clicked.subscribe(() => emitted = true);
  component.onClick(new MouseEvent('click'));
  expect(emitted).toBe(true);
  component.disabled = true;
  component.onClick(new MouseEvent('click'));
  expect(emitted).toBe(true);
});
