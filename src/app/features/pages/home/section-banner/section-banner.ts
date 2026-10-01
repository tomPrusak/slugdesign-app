import { Component, input } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { IMAGE_TOP_BANNER } from '../../../../shared/enums/images.enums';
import { TranslatePipe } from '../../../../core/i18n/i18n.pipe';

@Component({
  imports: [JsonPipe, TranslatePipe],
  selector: 'app-section-banner',
  styleUrl: './section-banner.css',
  templateUrl: './section-banner.html',
})
export class SectionBanner {
  IMG = IMAGE_TOP_BANNER;
  readonly bgImages = input<Partial<Record<keyof typeof this.IMG, string>>>({});

  ngOnInit(): void {}
}
