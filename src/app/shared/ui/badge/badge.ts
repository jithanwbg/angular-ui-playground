import { Component, Input } from '@angular/core';

export type BadgeVariant='primary'|'success'|'warning'|'error'|'info';
export type BadgeSize='small'|'medium'|'large';

@Component({selector:'ui-badge',standalone:true,templateUrl:'./badge.html',styleUrl:'./badge.scss'})
export class UiBadgeComponent {
  @Input() label='Badge'; @Input() variant:BadgeVariant='primary'; @Input() size:BadgeSize='medium';
}
