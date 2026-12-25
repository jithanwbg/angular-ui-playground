import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector:'ui-input',
  standalone:true,
  templateUrl:'./input.html',
  styleUrl:'./input.scss',
})
export class UiInputComponent {
  @Input() label=''; @Input() helper=''; @Input() placeholder='';
  @Input() type:'text'|'email'|'password'='text';
  @Input() value=''; @Input() disabled=false; @Input() error=false;
  @Output() readonly valueChange = new EventEmitter<string>();
  onInput(event: Event): void {
    const value=(event.target as HTMLInputElement).value;
    this.value=value;
    this.valueChange.emit(value);
  }
}
