import { Component, Input } from '@angular/core';
import { LiftCardComponent } from '@lift/ui';

@Component({
  selector: 'app-feature-placeholder',
  imports: [LiftCardComponent],
  template: `
    <section class="placeholder-page" aria-labelledby="page-title">
      <p class="eyebrow">OPERATIONS WORKSPACE</p>
      <h1 id="page-title">{{ title }}</h1>
      <lift-card class="placeholder-card">
        <span class="material-symbols-outlined" aria-hidden="true">construction</span>
        <div>
          <h2>This workspace is being prepared</h2>
          <p>This module will be implemented in its project lifecycle stage.</p>
        </div>
      </lift-card>
    </section>
  `,
  styles: `
    .placeholder-page {
      width: min(100%, 1200px);
      margin: 0 auto;
      padding: 38px 34px;
    }
    .eyebrow {
      margin: 0 0 7px;
      color: #1d5e91;
      font-size: 10px;
      font-weight: 750;
      letter-spacing: 0.1em;
    }
    h1 {
      margin: 0;
      color: #18334d;
      font-size: 28px;
      font-weight: 650;
    }
    .placeholder-card {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      margin-top: 24px;
    }
    .placeholder-card > .material-symbols-outlined {
      color: #4a7ea5;
      font-size: 23px;
    }
    h2 {
      margin: 1px 0 6px;
      color: #243d52;
      font-size: 14px;
      font-weight: 650;
    }
    .placeholder-card p {
      margin: 0;
      color: #637386;
      font-size: 12px;
      line-height: 1.5;
    }
    @media (max-width: 680px) {
      .placeholder-page {
        padding: 28px 16px;
      }
    }
  `,
})
export class FeaturePlaceholderComponent {
  @Input() title = 'Workspace';
}
