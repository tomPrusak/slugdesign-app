import { Component, input } from '@angular/core';
import { ContentText } from '../../../../shared/content-text/content-text';
import { IMAGE_GLOBAL, IMAGE_TEAM } from '../../../../shared/enums/images.enums';

@Component({
  imports: [ContentText],
  selector: 'app-section-team',
  templateUrl: './section-team.html',
  styleUrl: './section-team.css',
})
export class SectionTeam {
  IMG = IMAGE_TEAM;
  GLIMG = IMAGE_GLOBAL;
  readonly GLbgImages = input<Partial<Record<keyof typeof this.GLIMG, string>>>({});
  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});
}
