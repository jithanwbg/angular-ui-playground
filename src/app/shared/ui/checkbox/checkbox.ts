import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({selector:'ui-checkbox',standalone:true,templateUrl:'./checkbox.html',styleUrl:'./checkbox.scss'})
export class UiCheckboxComponent {
  @Input() checked=false; @Input() disabled=false; @Input() label='';
  @Output() readonly checkedChange=new EventEmitter<boolean>();
  onChange(event:Event):void { if(this.disabled)return; const checked=(event.target as HTMLInputElement).checked; this.checked=checked; this.checkedChange.emit(checked); }
}
