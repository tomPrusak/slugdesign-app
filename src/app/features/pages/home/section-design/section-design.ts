import { Component, input } from '@angular/core';
import { IMAGE_DESIGN } from '../../../../shared/enums/images.enums';
import { ContentText } from '../../../../shared/content-text/content-text';

@Component({
  imports: [ContentText],
  selector: 'app-section-design',
  templateUrl: './section-design.html',
  styleUrl: './section-design.css',
})
export class SectionDesign {
  IMG = IMAGE_DESIGN;

  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});
}
