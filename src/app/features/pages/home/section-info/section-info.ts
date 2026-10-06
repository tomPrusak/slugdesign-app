import { Component, input } from '@angular/core';
import { IMAGE_GLOBAL } from '../../../../shared/enums/images.enums';
import { ContentText } from '../../../../shared/content-text/content-text';

@Component({
  imports: [ContentText],
  selector: 'app-section-info',
  templateUrl: './section-info.html',
  styleUrl: './section-info.css',
})
export class SectionInfo {
  GLIMG = IMAGE_GLOBAL;
  readonly GLbgImages = input<Partial<Record<keyof typeof this.GLIMG, string>>>({});
}
