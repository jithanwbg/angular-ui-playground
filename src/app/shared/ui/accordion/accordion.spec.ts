import { expect, test } from 'vitest';
import { UiAccordionComponent } from './accordion';

test('accordion toggles a single open item', () => {
  const component = new UiAccordionComponent();
  component.items = [
    { title: 'First', content: 'First content' },
    { title: 'Second', content: 'Second content' },
  ];

  component.toggle(0);
  component.toggle(1);

  expect(component.isOpen(0)).toBe(false);
  expect(component.isOpen(1)).toBe(true);
});

test('accordion supports multiple open items', () => {
  const component = new UiAccordionComponent();
  component.multiple = true;
  component.items = [
    { title: 'First', content: 'First content' },
    { title: 'Second', content: 'Second content' },
  ];

  component.toggle(0);
  component.toggle(1);

  expect(component.isOpen(0)).toBe(true);
  expect(component.isOpen(1)).toBe(true);
});

test('disabled accordion items cannot be toggled', () => {
  const component = new UiAccordionComponent();
  component.items = [{ title: 'Disabled', content: 'Content', disabled: true }];

  component.toggle(0);

  expect(component.isOpen(0)).toBe(false);
});
