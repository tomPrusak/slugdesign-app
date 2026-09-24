import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { TopMenu } from './shared/top-menu/top-menu';
import { ImagesService } from './features/services/images-service';

@Component({
  imports: [RouterOutlet, TopMenu],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('slugdesign-app');
  readonly allImages = signal<string[]>([]);
  private readonly imagesService = inject(ImagesService);

  async ngOnInit(): Promise<void> {
    try {
      this.allImages.set(await this.imagesService.getAllImages('images/home-page'));
    } catch (error: unknown) {
      console.error('Nie udało się załadować logo z Firebase Storage.', error);
    }
  }
}
