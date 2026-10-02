import { Component, input } from '@angular/core';
import { IMAGE_HELLO } from '../../../../shared/enums/images.enums';
import { TranslatePipe } from '../../../../core/i18n/i18n.pipe';
import { Button } from '../../../../shared/button/button';

@Component({
  imports: [TranslatePipe, Button],
  selector: 'app-section-hello',
  templateUrl: './section-hello.html',
  styleUrl: './section-hello.css',
})
export class SectionHello {
  IMG = IMAGE_HELLO;
  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});
}
