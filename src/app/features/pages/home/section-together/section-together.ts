import { Component, input } from '@angular/core';
import { IMAGE_GLOBAL, IMAGE_TOGETHER } from '../../../../shared/enums/images.enums';
import { ContentText } from '../../../../shared/content-text/content-text';

@Component({
  imports: [ContentText],
  selector: 'app-section-together',
  templateUrl: './section-together.html',
  styleUrl: './section-together.css',
})
export class SectionTogether {
  IMG = IMAGE_TOGETHER;
  GLIMG = IMAGE_GLOBAL;
  readonly GLbgImages = input<Partial<Record<keyof typeof this.GLIMG, string>>>({});
  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});
}
