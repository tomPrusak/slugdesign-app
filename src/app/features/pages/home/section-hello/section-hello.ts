import { Component, input } from '@angular/core';
import { IMAGE_HELLO } from '../../../../shared/enums/images.enums';

import { ContentText } from '../../../../shared/content-text/content-text';

@Component({
  imports: [ContentText],
  selector: 'app-section-hello',
  templateUrl: './section-hello.html',
  styleUrl: './section-hello.css',
})
export class SectionHello {
  IMG = IMAGE_HELLO;
  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});
}
