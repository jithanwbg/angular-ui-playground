import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

export interface AccordionItem {
  title: string;
  content: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-accordion',
  standalone: true,
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
})
export class UiAccordionComponent implements OnChanges {
  @Input() items: AccordionItem[] = [];
  @Input() multiple = false;
  @Input() defaultOpen: number[] = [];

  openItems = new Set<number>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['defaultOpen'] && this.defaultOpen) {
      this.openItems = new Set(this.defaultOpen);
    }
  }

  isOpen(index: number): boolean {
    return this.openItems.has(index);
  }

  toggle(index: number): void {
    const item = this.items[index];
    if (!item || item.disabled) return;

    if (this.isOpen(index)) {
      this.openItems.delete(index);
      return;
    }

    if (!this.multiple) this.openItems.clear();
    this.openItems.add(index);
  }
}
