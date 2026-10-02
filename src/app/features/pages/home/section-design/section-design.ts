import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-design',
  templateUrl: './section-design.html',
  styleUrl: './section-design.css',
})
export class SectionDesign {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
