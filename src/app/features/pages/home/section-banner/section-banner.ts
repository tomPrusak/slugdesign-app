import { Component, input } from '@angular/core';
import { IMAGE_TOP_BANNER } from '../../../../shared/enums/images.enums';
import { ContentText } from '../../../../shared/content-text/content-text';

@Component({
  imports: [ContentText],
  selector: 'app-section-banner',
  styleUrl: './section-banner.css',
  templateUrl: './section-banner.html',
})
export class SectionBanner {
  IMG = IMAGE_TOP_BANNER;
  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});
}
