import { test, expect } from 'vitest';
import { UiColorsComponent } from './colors';
test('colors component is reusable', () => { expect(new UiColorsComponent()).toBeTruthy(); });
