import { test, expect } from 'vitest';
import { UiBadgeComponent } from './badge';
test('badge defaults',()=>{const c=new UiBadgeComponent();expect(c.variant).toBe('primary');expect(c.size).toBe('medium');});
