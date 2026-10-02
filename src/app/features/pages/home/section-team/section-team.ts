import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-team',
  templateUrl: './section-team.html',
  styleUrl: './section-team.css',
})
export class SectionTeam {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
