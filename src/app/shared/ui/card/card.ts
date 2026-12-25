import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class UiCardComponent {
  @Input() shadow: 'none' | 'low' | 'medium' = 'low';
  @Input() bordered = true;
}
