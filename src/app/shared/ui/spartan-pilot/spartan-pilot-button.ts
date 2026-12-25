import { Component, Input } from '@angular/core';
import { BrnButton } from '@spartan-ng/brain/button';

@Component({
  selector: 'spartan-pilot-button',
  standalone: true,
  imports: [BrnButton],
  template: `
    <button
      brnButton
      type="button"
      [disabled]="disabled"
      [class]="variantClasses">
      <ng-content />
    </button>
  `,
})
export class SpartanPilotButtonComponent {
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() disabled = false;

  get variantClasses(): string {
    const base = 'inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
    return this.variant === 'primary'
      ? `${base} bg-slate-900 text-white hover:bg-slate-800`
      : `${base} border border-slate-300 bg-white text-slate-900 hover:bg-slate-100`;
  }
}
