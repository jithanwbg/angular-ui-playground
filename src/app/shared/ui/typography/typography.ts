import { Component, Input } from '@angular/core';

export type TypographyKind = 1 | 2 | 3 | 4 | 5 | 6 | 'paragraph' | 'caption';

@Component({
  selector: 'ui-typography',
  standalone: true,
  templateUrl: './typography.html',
  styleUrl: './typography.scss',
})
export class UiTypographyComponent {
  @Input() kind: TypographyKind = 1;
  @Input() weight: 300 | 400 | 500 | 600 | 700 = 400;
  @Input() align: 'left' | 'center' | 'right' | 'justify' = 'left';
}
