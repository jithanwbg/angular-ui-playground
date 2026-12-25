import { test, expect } from 'vitest';
import { UiTypographyComponent } from './typography';
test('typography defaults to h1', () => { const c = new UiTypographyComponent(); expect(c.kind).toBe(1); expect(c.align).toBe('left'); });
