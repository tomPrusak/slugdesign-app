import { Component, input } from '@angular/core';
import { IMAGE_GLOBAL } from '../../../../shared/enums/images.enums';
import { TranslatePipe } from '../../../../core/i18n/i18n.pipe';

@Component({
  imports: [TranslatePipe],

  selector: 'app-section-info',
  templateUrl: './section-info.html',
  styleUrl: './section-info.css',
})
export class SectionInfo {
  GLIMG = IMAGE_GLOBAL;
  readonly GLbgImages = input<Partial<Record<keyof typeof this.GLIMG, string>>>({});
}
