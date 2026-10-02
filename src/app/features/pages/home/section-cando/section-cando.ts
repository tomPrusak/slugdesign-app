import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-cando',
  templateUrl: './section-cando.html',
  styleUrl: './section-cando.css',
})
export class SectionCando {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
