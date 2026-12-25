import { test, expect } from 'vitest';
import { UiCardComponent } from './card';
test('card defaults', () => { const c = new UiCardComponent(); expect(c.shadow).toBe('low'); expect(c.bordered).toBe(true); });
