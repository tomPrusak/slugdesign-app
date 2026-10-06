import { Component, computed, inject, signal } from '@angular/core';
import { SectionBanner } from './section-banner/section-banner';
import { ImagesService } from '../../services/images-service';
import {
  IMAGE_GLOBAL,
  IMAGE_HELLO,
  IMAGE_TOP_BANNER,
  IMAGE_TOGETHER,
  IMAGE_DESIGN,
  IMAGE_TEAM,
} from '../../../shared/enums/images.enums';
import { toSignal } from '@angular/core/rxjs-interop';
import { SectionInfo } from './section-info/section-info';
import { SectionHello } from './section-hello/section-hello';
import { SectionTogether } from './section-together/section-together';
import { Footer } from '../../../shared/footer/footer';
import { SectionDesign } from './section-design/section-design';
import { SectionTeam } from './section-team/section-team';

@Component({
  imports: [
    SectionBanner,
    SectionInfo,
    SectionHello,
    SectionTogether,
    Footer,
    SectionDesign,
    SectionTeam,
  ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly isLoading = signal(true);
  readonly loadError = signal(false);
  private readonly imagesService = inject(ImagesService);

  // get all images
  readonly images = toSignal(this.imagesService.getAllImages('images/home-page/'), {
    initialValue: [],
  });

  readonly topBannerImages = this.getSectionImages(IMAGE_TOP_BANNER);
  readonly GLImages = this.getSectionImages(IMAGE_GLOBAL);
  readonly helloImages = this.getSectionImages(IMAGE_HELLO);
  readonly teamImages = this.getSectionImages(IMAGE_TEAM);

  readonly designImages = this.getSectionImages(IMAGE_DESIGN);
  readonly togetherImages = this.getSectionImages(IMAGE_TOGETHER);

  // get images for specific section
  getSectionImages<T extends Record<string, string>>(enumType: T) {
    return computed(() => {
      const images = this.images();

      return Object.fromEntries(
        Object.entries(enumType)
          .map(([key, name]) => {
            const imageUrl = images.find((url) => url.includes(name));

            return imageUrl ? [key, imageUrl] : null;
          })
          .filter((entry): entry is [string, string] => entry !== null),
      );
    });
  }
}
