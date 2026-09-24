import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ImagesService } from '../../features/services/images-service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-top-menu',
  styleUrl: './top-menu.css',
  templateUrl: './top-menu.html',
})
export class TopMenu implements OnInit {
  readonly imageUrl = signal('');
  private readonly imagesService = inject(ImagesService);

  async ngOnInit(): Promise<void> {
    try {
      this.imageUrl.set(await this.imagesService.getImageUrl('images/logos/sluglogo.png'));
    } catch (error: unknown) {
      console.error('Nie udało się załadować logo z Firebase Storage.', error);
    }
  }
}
